import { FormEvent, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { sendChatMessage } from "../lib/chatApi";
import type { ChatHistoryItem } from "../lib/chatFallback";
import { ROUTES } from "../lib/routes";
import {
  CHAT_ASSISTANT_NAME,
  SITE_CHAT_COPY,
  SITE_CHAT_LAUNCHER_CLASS,
  SITE_CHAT_PANEL_CLASS,
  SITE_CHAT_PROMPTS,
  SITE_CHAT_TEST_ID,
} from "../lib/siteChatCopy";

type ChatMessage = ChatHistoryItem & { id: string };

function createMessage(role: ChatHistoryItem["role"], content: string): ChatMessage {
  return { id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, role, content };
}

function inlineRich(text: string, keyPrefix: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={`${keyPrefix}-${index}`}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={`${keyPrefix}-${index}`}>{part.slice(1, -1)}</code>;
    }
    return <span key={`${keyPrefix}-${index}`}>{part}</span>;
  });
}

function ChatRichText({ text }: { text: string }) {
  if (!text.includes("\n") && !/[*`|]/.test(text)) return <>{text}</>;
  const blocks = text.split(/\n{2,}/);
  return (
    <>
      {blocks.map((block, blockIndex) => {
        const lines = block.split("\n");
        const table = lines.length > 1 && lines.every((line) => line.trim().startsWith("|"));
        if (table) {
          const rows = lines.map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim())).filter((row) => !row.every((cell) => /^:?-+:?$/.test(cell)));
          return (
            <table key={blockIndex}>
              <tbody>
                {rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex}>{inlineRich(cell, `${blockIndex}-${rowIndex}-${cellIndex}`)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          );
        }
        if (block.startsWith("```")) {
          return <pre key={blockIndex}><code>{block.replace(/```[a-z]*\n?|```/g, "")}</code></pre>;
        }
        return <p key={blockIndex}>{lines.map((line, lineIndex) => <span key={lineIndex}>{inlineRich(line, `${blockIndex}-${lineIndex}`)}{lineIndex < lines.length - 1 ? <br /> : null}</span>)}</p>;
      })}
    </>
  );
}

export default function SiteChatWidget() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState("");
  const [suggestions, setSuggestions] = useState<{ id: string; label: string; message: string }[]>(() =>
    SITE_CHAT_PROMPTS.map((prompt) => ({ ...prompt })),
  );
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createMessage("assistant", SITE_CHAT_COPY.greeting)]);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;
    panel.scrollTop = panel.scrollHeight;
  }, [messages, open, loading]);

  async function ask(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed || loading) return;

    const userMessage = createMessage("user", trimmed);
    const history = [...messages, userMessage].map(({ role, content }) => ({ role, content }));
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const answer = await sendChatMessage(trimmed, history);
      if (answer.suggestions?.length) {
        setSuggestions(answer.suggestions.slice(0, 4).map((message, index) => ({ id: `s-${index}`, label: message, message })));
      }
      setMessages((current) => [...current, createMessage("assistant", answer.reply)]);
    } catch {
      setMessages((current) => [...current, createMessage("assistant", SITE_CHAT_COPY.errorLabel)]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = input.trim();
    setInput("");
    void ask(trimmed);
  }

  return (
    <div className="site-chat-widget" data-testid={SITE_CHAT_TEST_ID}>
      {open ? (
        <section
          className={`${SITE_CHAT_PANEL_CLASS}${expanded ? " site-chat-panel--expanded" : ""}`}
          role="dialog"
          aria-label={SITE_CHAT_COPY.panelTitle}
        >
          <header className="site-chat-panel-header">
            <div className="site-chat-presenter">
              <span className="site-chat-avatar" aria-hidden="true">
                {CHAT_ASSISTANT_NAME.slice(0, 1)}
              </span>
              <div>
                <p className="site-chat-presenter-label">{SITE_CHAT_COPY.presenterLabel}</p>
                <h2 className="site-chat-panel-title">{SITE_CHAT_COPY.panelTitle}</h2>
                <p className="site-chat-panel-subtitle">{SITE_CHAT_COPY.panelSubtitle}</p>
              </div>
            </div>
            <div className="site-chat-header-actions">
              <button type="button" onClick={() => setExpanded((current) => !current)} aria-label={expanded ? SITE_CHAT_COPY.collapseLabel : SITE_CHAT_COPY.expandLabel}>
                {expanded ? "–" : "⛶"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMessages([createMessage("assistant", SITE_CHAT_COPY.greeting)]);
                  setSuggestions(SITE_CHAT_PROMPTS.map((prompt) => ({ ...prompt })));
                }}
                aria-label={SITE_CHAT_COPY.clearLabel}
              >
                ⌫
              </button>
              <button type="button" className="site-chat-close" onClick={() => setOpen(false)} aria-label={SITE_CHAT_COPY.closeLabel}>
                ×
              </button>
            </div>
          </header>

          <div className="site-chat-panel-body" ref={panelRef}>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`site-chat-message site-chat-message--${message.role}`}
                data-testid={`site-chat-message-${message.role}`}
              >
                {message.role === "assistant" ? <ChatRichText text={message.content} /> : <p>{message.content}</p>}
                {message.role === "assistant" && message.content !== SITE_CHAT_COPY.greeting ? (
                  <button
                    type="button"
                    className="site-chat-copy"
                    onClick={() => {
                      void navigator.clipboard?.writeText(message.content).then(() => {
                        setCopiedId(message.id);
                      });
                    }}
                  >
                    {copiedId === message.id ? SITE_CHAT_COPY.copiedLabel : SITE_CHAT_COPY.copyLabel}
                  </button>
                ) : null}
              </div>
            ))}
            {loading ? <p className="site-chat-status">{SITE_CHAT_COPY.thinkingLabel}</p> : null}
          </div>

          <div className="site-chat-prompts" role="group" aria-label="Suggested questions">
            {suggestions.map((prompt) => (
              <button key={prompt.id} type="button" disabled={loading} onClick={() => void ask(prompt.message)}>
                {prompt.label}
              </button>
            ))}
            <button
              type="button"
              disabled={loading || messages.filter((message) => message.role === "user").length === 0}
              onClick={() => {
                const last = [...messages].reverse().find((message) => message.role === "user");
                if (last) void ask(last.content);
              }}
            >
              {SITE_CHAT_COPY.regenerateLabel}
            </button>
          </div>

          <footer className="site-chat-panel-footer">
            <p className="site-chat-hint">
              {SITE_CHAT_COPY.contactHint}{" "}
              <Link to={ROUTES.contact} onClick={() => setOpen(false)}>
                Contact
              </Link>
            </p>
            <form className="site-chat-form" onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                className="site-chat-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={SITE_CHAT_COPY.inputPlaceholder}
                aria-label={SITE_CHAT_COPY.inputPlaceholder}
                maxLength={1000}
                disabled={loading}
              />
              <button type="submit" className="site-chat-send" disabled={loading || !input.trim()}>
                {SITE_CHAT_COPY.sendLabel}
              </button>
            </form>
          </footer>
        </section>
      ) : null}

      <button
        type="button"
        className={SITE_CHAT_LAUNCHER_CLASS}
        aria-label={SITE_CHAT_COPY.launcherLabel}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 5.5C4 4.12 5.12 3 6.5 3h11C18.88 3 20 4.12 20 5.5v7c0 1.38-1.12 2.5-2.5 2.5H9.5L5 19v-4H6.5C5.12 15 4 13.88 4 12.5v-7Z"
            fill="currentColor"
          />
        </svg>
      </button>
    </div>
  );
}
