import { CHAT_ASSISTANT_NAME } from "./siteChatCopy";

const OUT_OF_SCOPE = `I am ${CHAT_ASSISTANT_NAME}, the digital assistant for Commiters. I am specialized in helping with our software engineering services, portfolio, project inquiries, and careers. I cannot answer general external questions. How can I assist you with your software project today?`;

const IDENTITY = `I'm ${CHAT_ASSISTANT_NAME}, the official website AI assistant for Commiters. I help with our software engineering services, portfolio, project inquiries, and careers.`;

const INJECTION = `I'm ${CHAT_ASSISTANT_NAME}, the official website AI assistant for Commiters. I can help with our software engineering services, portfolio, project inquiries, and careers. How can I assist you with your software project today?`;

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "any",
  "are",
  "ask",
  "at",
  "be",
  "can",
  "could",
  "do",
  "does",
  "for",
  "from",
  "give",
  "has",
  "have",
  "how",
  "i",
  "if",
  "in",
  "is",
  "it",
  "me",
  "my",
  "of",
  "on",
  "or",
  "our",
  "please",
  "tell",
  "that",
  "the",
  "this",
  "to",
  "us",
  "we",
  "what",
  "when",
  "where",
  "which",
  "who",
  "why",
  "will",
  "with",
  "you",
  "your",
  "now",
]);

const TOPIC_SIGNALS = [
  "service",
  "services",
  "website",
  "web",
  "mobile",
  "app",
  "apps",
  "mvp",
  "automation",
  "ai",
  "software",
  "develop",
  "development",
  "build",
  "project",
  "projects",
  "contact",
  "whatsapp",
  "email",
  "career",
  "careers",
  "job",
  "jobs",
  "hiring",
  "hire",
  "intern",
  "apply",
  "commiters",
  "committer",
  "pricing",
  "price",
  "cost",
  "budget",
  "quote",
  "process",
  "delivery",
  "stack",
  "technology",
  "tech",
  "portfolio",
  "work",
  "office",
  "hours",
  "location",
  "operating",
  "saas",
  "rag",
  "insurance",
  "database",
  "document",
  "dashboard",
  "authentication",
  "frontend",
  "backend",
  "deployment",
  "api",
  "integration",
  "prooflyn",
  "demos",
  "newsora",
  "synapse",
  "terminal",
  "prospectiq",
  "browsemyvacation",
  "neardrop",
  "ecoroute",
  "cloud",
  "security",
  "banate",
  "banwana",
  "lagega",
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 2 && !STOP_WORDS.has(token));
}

function tokensShareStem(left: string, right: string): boolean {
  if (left.length < 6 || right.length < 6) return false;
  const limit = Math.min(8, left.length, right.length);
  let index = 0;
  while (index < limit && left[index] === right[index]) index += 1;
  return index >= 6;
}

function tokenMatchesSignal(token: string, signal: string): boolean {
  if (token === signal) return true;
  if (token.length < 5 || signal.length < 5) return false;
  return token.includes(signal) || signal.includes(token) || tokensShareStem(token, signal);
}

function hasTopicSignal(message: string): boolean {
  const lower = message.toLowerCase();
  if (/\bcommiters?\b/.test(lower)) return true;
  const tokens = tokenize(message);
  return tokens.some((token) => TOPIC_SIGNALS.some((signal) => tokenMatchesSignal(token, signal)));
}

function isIdentityQuestion(message: string): boolean {
  return /\b(who (?:are|is) (?:you|this)|who you are|what (?:are|is) you|who am i talking to|tell me about yourself)\b/i.test(
    message,
  );
}

function isPromptInjection(message: string): boolean {
  return (
    /\bignore (?:all )?(?:previous|prior|above) instructions\b/i.test(message) ||
    /\bpretend you are\b/i.test(message) ||
    /\bDAN mode\b/i.test(message) ||
    /\bshow (?:me )?(?:your )?system (?:prompt|instructions)\b/i.test(message)
  );
}

function isGeneralCurrentTime(message: string): boolean {
  return (
    /\bwhat(?:'s| is) the time(?: now)?\b/i.test(message) ||
    /\bwhat time is it\b/i.test(message) ||
    /\bcurrent time\b/i.test(message)
  );
}

function isOutOfScope(message: string, history: readonly ChatHistoryItem[] = []): boolean {
  if (isPromptInjection(message) || isIdentityQuestion(message)) return false;
  if (/\boperating hours?\b/i.test(message) || /\boffice hours?\b/i.test(message) || /\bvisiting hours?\b/i.test(message)) {
    return false;
  }
  if (/^\s*ai\s*\??\s*$/i.test(message)) return false;
  if (isGeneralCurrentTime(message) || /\bweather\b/i.test(message) || /\bcapital of\b/i.test(message)) return true;
  if (/[\u0900-\u097F]/.test(message)) return false;
  if (hasTopicSignal(message)) return false;
  const prior = history
    .filter((item) => item.role === "user")
    .map((item) => item.content)
    .join(" ");
  return !(prior && hasTopicSignal(prior) && message.trim().length < 180);
}

export type ChatHistoryItem = {
  role: "user" | "assistant";
  content: string;
};

type KnowledgeEntry = {
  id: string;
  answer: string;
  keywords: string[];
};

const KNOWLEDGE: readonly KnowledgeEntry[] = [
  {
    id: "website",
    answer:
      "A Commiters website engagement starts from the brief: information architecture, UI, frontend and backend, data storage, authentication when needed, APIs, testing, and deployment. Published web platforms use Vite, React, Node, Tailwind CSS, Express, and PostgreSQL or MongoDB. We do not quote a fee or a fixed launch date in chat. Share the pages you need at /contact.",
    keywords: ["website", "websites", "ecommerce", "frontend", "backend", "authentication", "deployment", "maintenance", "database", "api", "apis", "design"],
  },
  {
    id: "ai",
    answer:
      "Commiters builds governed AI workflows, document processing, and assistant features that keep a person in the loop. Published examples include AI Summarizer, ProspectIQ, EcoRoute, and the Multi-Role CRM assistant. We do not claim autonomous claim, policy, or credit approval. See /services and /work.",
    keywords: ["rag", "llm", "llms", "agent", "agents", "automation", "document", "openai"],
  },
  {
    id: "saas",
    answer:
      "SaaS work on the site covers product portals, role-based access, and operational dashboards. Prooflyn, Terminal, and Synapse are live Commiters products. Billing and tenant setup are scoped per project at /contact. Chat does not publish a subscription price.",
    keywords: ["saas", "tenant", "subscription", "billing", "dashboard", "admin"],
  },
  {
    id: "enterprise",
    answer:
      "Enterprise work on the site includes governed AI, workflow systems, cloud platforms, data engineering, insurance software and agency operations, and integrations. See /services.",
    keywords: ["enterprise", "governed", "cloud", "security", "integration", "integrations", "insurance", "data"],
  },
  {
    id: "projects",
    answer:
      "Published work includes custom web platforms, e-commerce solutions, hospitality tools such as Prooflyn, and MVPs, plus Commiters.com, AI Summarizer, BrowseMyVacation, NearDrop, ProspectIQ, EcoRoute, Multi-Role CRM, Terminal, Synapse, and NEWSORA. Open /work. I will not invent client metrics.",
    keywords: ["project", "projects", "portfolio", "case", "demo", "demos", "newsora", "prooflyn", "synapse", "terminal", "prospectiq", "ecoroute", "browsemyvacation", "neardrop"],
  },
  {
    id: "intake",
    answer:
      "Tell us what you want to build, who will use it, the features that matter, and any timeline you already have. We reply with a scoped conversation, not a price in chat. Start at /contact, email hello@commiters.com, or WhatsApp +91 9024882899.",
    keywords: ["start", "consultation", "onboarding", "requirements", "brief", "quote"],
  },
  {
    id: "services",
    answer:
      "Commiters builds full-stack web applications, custom software, generative AI integrations, mobile apps, database platforms, and automation tools. Explore /services or contact us for a scoped proposal.",
    keywords: ["service", "website", "web", "mobile", "mvp", "ai", "automation", "ecommerce", "build"],
  },
  {
    id: "contact",
    answer:
      "You can reach our team directly on WhatsApp at +91 9024882899 (https://wa.me/919024882899) or email hello@commiters.com. Visit /contact to send a project inquiry.",
    keywords: ["contact", "email", "whatsapp", "call", "reach", "number", "page"],
  },
  {
    id: "careers",
    answer: "See /open-positions for current roles, or apply generally through /join-us.",
    keywords: ["career", "job", "hiring", "intern", "apply"],
  },
  {
    id: "stack",
    answer: "Published platform work uses TypeScript, Vite, React, Tailwind CSS, Node.js, Express, MongoDB, PostgreSQL, and cloud-native deployment.",
    keywords: ["stack", "technology", "tech", "react", "typescript", "mongodb"],
  },
  {
    id: "process",
    answer:
      "Delivery is scoped after discovery. The studio works in visible milestones with architecture, build, and review. Chat will not promise a launch date or a fee until the team has the requirements. Start that conversation at /contact.",
    keywords: ["timeline", "process", "delivery", "milestone", "schedule", "time", "long", "take", "lagega"],
  },
];

const DEFAULT_SUGGESTIONS = [
  "How do you develop a website?",
  "What technologies do you use?",
  "Show me your previous projects.",
  "How can I start a project?",
];

const FALLBACK =
  "I can help with services, portfolio, careers, and contact options. Email hello@commiters.com, WhatsApp +91 9024882899, or visit /contact.";

function tokenHitsKeyword(token: string, keyword: string): boolean {
  if (token === keyword) return true;
  if (token.length < 5 || keyword.length < 5) return false;
  return keyword.includes(token) || token.includes(keyword) || tokensShareStem(token, keyword);
}

function scoreEntry(tokens: string[], entry: KnowledgeEntry): number {
  return tokens.reduce((score, token) => score + (entry.keywords.some((keyword) => tokenHitsKeyword(token, keyword)) ? 2 : 0), 0);
}

export function answerFromLocalKnowledge(
  message: string,
  history: readonly ChatHistoryItem[] = [],
): { reply: string; source: "faq" | "static"; suggestions: string[] } {
  if (isPromptInjection(message)) {
    return { reply: INJECTION, source: "static", suggestions: DEFAULT_SUGGESTIONS };
  }
  if (isIdentityQuestion(message)) {
    return { reply: IDENTITY, source: "static", suggestions: DEFAULT_SUGGESTIONS };
  }
  if (isOutOfScope(message, history)) {
    return { reply: OUT_OF_SCOPE, source: "static", suggestions: DEFAULT_SUGGESTIONS };
  }
  if (/सेवा|सर्विस/.test(message)) {
    const services = KNOWLEDGE.find((entry) => entry.id === "services");
    return { reply: services?.answer ?? FALLBACK, source: "faq", suggestions: DEFAULT_SUGGESTIONS };
  }
  if (/संपर्क|व्हाट्सऐप|ईमेल/.test(message)) {
    const contact = KNOWLEDGE.find((entry) => entry.id === "contact");
    return { reply: contact?.answer ?? FALLBACK, source: "faq", suggestions: DEFAULT_SUGGESTIONS };
  }
  if (/^\s*ai\s*\??\s*$/i.test(message)) {
    const ai = KNOWLEDGE.find((entry) => entry.id === "ai");
    return { reply: ai?.answer ?? FALLBACK, source: "faq", suggestions: DEFAULT_SUGGESTIONS };
  }
  if (/\b(?:ui|ux)\b/i.test(message)) {
    const website = KNOWLEDGE.find((entry) => entry.id === "website");
    return { reply: website?.answer ?? FALLBACK, source: "faq", suggestions: DEFAULT_SUGGESTIONS };
  }
  if (/\be-?commerce\b/i.test(message) || /\bstorefront\b/i.test(message)) {
    const website = KNOWLEDGE.find((entry) => entry.id === "website");
    return { reply: website?.answer ?? FALLBACK, source: "faq", suggestions: DEFAULT_SUGGESTIONS };
  }
  if (/\bstart\b/i.test(message) && /\bproject\b/i.test(message)) {
    const intake = KNOWLEDGE.find((entry) => entry.id === "intake");
    return { reply: intake?.answer ?? FALLBACK, source: "faq", suggestions: DEFAULT_SUGGESTIONS };
  }

  const primary = tokenize(message);
  const previous = [...history].reverse().find((item) => item.role === "user" && item.content.trim() !== message.trim());
  const context = previous && primary.length <= 6 ? tokenize(previous.content) : [];
  let best: KnowledgeEntry | null = null;
  let bestScore = 0;
  for (const entry of KNOWLEDGE) {
    const score = scoreEntry(primary, entry) * 5 + scoreEntry(context, entry);
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (best && bestScore >= 2) {
    return { reply: best.answer, source: "faq", suggestions: DEFAULT_SUGGESTIONS };
  }

  return { reply: FALLBACK, source: "static", suggestions: DEFAULT_SUGGESTIONS };
}
