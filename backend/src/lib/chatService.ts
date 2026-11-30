import {
  CHAT_DEFAULT_GREETING,
  CHAT_FALLBACK_REPLY,
  CHAT_KNOWLEDGE_BASE,
  type ChatKnowledgeEntry,
} from "./chatKnowledge";
import { resolveChatGuardReply, tokenizeForChat, tokensShareStem } from "./chatScope";
import { buildChatSystemPrompt } from "./chatSystemPrompt";

export type ChatHistoryItem = {
  role: "user" | "assistant";
  content: string;
};

export type ChatAnswer = {
  reply: string;
  source: "openai" | "faq" | "static";
  suggestions: string[];
};

function tokenize(text: string): string[] {
  return tokenizeForChat(text);
}

function tokenHitsKeyword(token: string, keyword: string): boolean {
  if (token === keyword) return true;
  if (token.length < 5 || keyword.length < 5) return false;
  return keyword.includes(token) || token.includes(keyword) || tokensShareStem(token, keyword);
}

function scoreEntry(messageTokens: string[], entry: ChatKnowledgeEntry): number {
  let score = 0;
  for (const token of messageTokens) {
    if (entry.keywords.some((keyword) => tokenHitsKeyword(token, keyword))) score += 2;
  }
  return score;
}

const HINDI_ENTRY: { pattern: RegExp; id: string }[] = [
  { pattern: /संपर्क|व्हाट्सऐप|ईमेल/i, id: "contact" },
  { pattern: /सेवा|सर्विस/i, id: "services" },
  { pattern: /प्रोजेक्ट|परियोजना/i, id: "projects" },
  { pattern: /कीमत|दाम/i, id: "pricing" },
];

export function retrievalText(message: string, history: ChatHistoryItem[] = []): string {
  const previous = [...history].reverse().find((item) => item.role === "user" && item.content.trim() !== message.trim());
  if (previous && tokenize(message).length <= 6) {
    return `${previous.content} ${message}`;
  }
  return message;
}

export function findFaqAnswer(message: string, history: ChatHistoryItem[] = []): ChatKnowledgeEntry | null {
  if (resolveChatGuardReply(message, history)) {
    return null;
  }

  const hindi = HINDI_ENTRY.find((item) => item.pattern.test(message));
  if (hindi) {
    return CHAT_KNOWLEDGE_BASE.find((entry) => entry.id === hindi.id) ?? null;
  }
  if (/\b(?:ui|ux)\b/i.test(message)) {
    return CHAT_KNOWLEDGE_BASE.find((entry) => entry.id === "website") ?? null;
  }
  if (/^\s*ai\s*\??\s*$/i.test(message)) {
    return CHAT_KNOWLEDGE_BASE.find((entry) => entry.id === "ai") ?? null;
  }
  if (/\bstart\b/i.test(message) && /\bproject\b/i.test(message)) {
    return CHAT_KNOWLEDGE_BASE.find((entry) => entry.id === "intake") ?? null;
  }
  if (/\be-?commerce\b/i.test(message) || /\bstorefront\b/i.test(message)) {
    return CHAT_KNOWLEDGE_BASE.find((entry) => entry.id === "website") ?? null;
  }

  const primary = tokenize(message);
  const previous = [...history].reverse().find((item) => item.role === "user" && item.content.trim() !== message.trim());
  const context = previous && primary.length <= 6 ? tokenize(previous.content) : [];
  if (primary.length === 0 && context.length === 0) return null;

  let best: ChatKnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of CHAT_KNOWLEDGE_BASE) {
    const score = scoreEntry(primary, entry) * 5 + scoreEntry(context, entry);
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return bestScore >= 2 ? best : null;
}

const DEFAULT_SUGGESTIONS = [
  "How do you develop a website?",
  "What technologies do you use?",
  "Show me your previous projects.",
  "How can I start a project?",
];

function suggestionsFor(entry: ChatKnowledgeEntry | null): string[] {
  return entry?.suggestions?.length ? [...entry.suggestions] : DEFAULT_SUGGESTIONS;
}

export function answerFromKnowledgeBase(message: string, history: ChatHistoryItem[] = []): ChatAnswer {
  const guard = resolveChatGuardReply(message, history);
  if (guard) {
    return { reply: guard, source: "static", suggestions: DEFAULT_SUGGESTIONS };
  }

  const match = findFaqAnswer(message, history);
  if (match) {
    return { reply: match.answer, source: "faq", suggestions: suggestionsFor(match) };
  }
  return { reply: CHAT_FALLBACK_REPLY, source: "static", suggestions: DEFAULT_SUGGESTIONS };
}

export function isOpenAiChatConfigured(env: NodeJS.ProcessEnv = process.env): boolean {
  return Boolean(env.OPENAI_API_KEY?.trim());
}

function getOpenAiModel(env: NodeJS.ProcessEnv = process.env): string {
  return env.OPENAI_CHAT_MODEL?.trim() || "gpt-4o-mini";
}

export function buildSystemPrompt(retrieved: readonly ChatKnowledgeEntry[] = CHAT_KNOWLEDGE_BASE): string {
  const faqContext = retrieved.map((entry) => `Q: ${entry.question}\nA: ${entry.answer}`).join("\n\n");
  return `${buildChatSystemPrompt()}\n\nRetrieved company knowledge (prefer this over general knowledge; do not add prices or unverified projects):\n${faqContext}`;
}

type OpenAiChatResponse = {
  choices?: Array<{ message?: { content?: string } }>;
};

export async function answerWithOpenAi(message: string, history: ChatHistoryItem[] = []): Promise<ChatAnswer> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    return answerFromKnowledgeBase(message, history);
  }

  const recentHistory = history.slice(-6).map((item) => ({
    role: item.role,
    content: item.content.slice(0, 1200),
  }));
  const retrieved = CHAT_KNOWLEDGE_BASE.filter((entry) => scoreEntry(tokenize(retrievalText(message, history)), entry) >= 2).slice(0, 4);

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: getOpenAiModel(),
      temperature: 0.4,
      max_tokens: 400,
      messages: [{ role: "system", content: buildSystemPrompt(retrieved.length ? retrieved : CHAT_KNOWLEDGE_BASE) }, ...recentHistory, { role: "user", content: message }],
    }),
  });

  if (!response.ok) {
    return answerFromKnowledgeBase(message, history);
  }

  const payload = (await response.json()) as OpenAiChatResponse;
  const reply = payload.choices?.[0]?.message?.content?.trim();
  if (!reply) {
    return answerFromKnowledgeBase(message, history);
  }

  return { reply, source: "openai", suggestions: suggestionsFor(findFaqAnswer(message, history)) };
}

export async function answerChatMessage(message: string, history: ChatHistoryItem[] = []): Promise<ChatAnswer> {
  const trimmed = message.trim();
  if (!trimmed) {
    return { reply: CHAT_DEFAULT_GREETING, source: "static", suggestions: DEFAULT_SUGGESTIONS };
  }

  const guard = resolveChatGuardReply(trimmed, history);
  if (guard) {
    return { reply: guard, source: "static", suggestions: DEFAULT_SUGGESTIONS };
  }

  if (isOpenAiChatConfigured()) {
    try {
      return await answerWithOpenAi(trimmed, history);
    } catch {
      return answerFromKnowledgeBase(trimmed, history);
    }
  }

  return answerFromKnowledgeBase(trimmed, history);
}

export { CHAT_DEFAULT_GREETING, CHAT_FALLBACK_REPLY };
