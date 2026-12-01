import { getApiBaseUrl } from "./siteRuntime";
import { answerFromLocalKnowledge, type ChatHistoryItem } from "./chatFallback";

export type ChatAnswer = {
  reply: string;
  source: "openai" | "faq" | "static";
  suggestions?: string[];
};

export const CHAT_REQUEST_TIMEOUT_MS = 20000;

export type ChatRequestFailure = "timeout" | "network" | "http" | "aborted";

export class ChatRequestError extends Error {
  readonly kind: ChatRequestFailure;

  constructor(kind: ChatRequestFailure) {
    super(
      kind === "timeout"
        ? "The assistant took too long to respond."
        : kind === "aborted"
          ? "The request was cancelled."
          : "The assistant could not answer just now.",
    );
    this.name = "ChatRequestError";
    this.kind = kind;
  }
}

export type SendChatMessageOptions = {
  signal?: AbortSignal;
  timeoutMs?: number;
};

export async function sendChatMessage(
  message: string,
  history: ChatHistoryItem[] = [],
  options: SendChatMessageOptions = {},
): Promise<ChatAnswer> {
  const apiBase = getApiBaseUrl();
  if (!apiBase) {
    return answerFromLocalKnowledge(message, history);
  }

  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? CHAT_REQUEST_TIMEOUT_MS;
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const abortFromCaller = () => controller.abort();
  options.signal?.addEventListener("abort", abortFromCaller);

  try {
    if (options.signal?.aborted) throw new ChatRequestError("aborted");

    const res = await fetch(`${apiBase}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ message, history }),
      signal: controller.signal,
    });

    if (!res.ok) throw new ChatRequestError("http");
    return (await res.json()) as ChatAnswer;
  } catch (error) {
    if (options.signal?.aborted) throw new ChatRequestError("aborted");
    if (error instanceof ChatRequestError) throw error;
    if (error instanceof DOMException && error.name === "AbortError") throw new ChatRequestError("timeout");
    throw new ChatRequestError("network");
  } finally {
    clearTimeout(timer);
    options.signal?.removeEventListener("abort", abortFromCaller);
  }
}
