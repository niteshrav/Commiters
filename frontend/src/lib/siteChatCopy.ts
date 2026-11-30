export const CHAT_ASSISTANT_NAME = "Node" as const;

export const SITE_CHAT_COPY = {
  launcherLabel: `Open ${CHAT_ASSISTANT_NAME} assistant`,
  panelTitle: "Node AI",
  panelSubtitle: "Commiters Intelligent Assistant",
  inputPlaceholder: "Ask about services, projects, or how to start…",
  sendLabel: "Send",
  closeLabel: "Close assistant",
  expandLabel: "Expand chat",
  collapseLabel: "Use compact chat",
  clearLabel: "Clear conversation",
  copyLabel: "Copy response",
  copiedLabel: "Copied",
  regenerateLabel: "Regenerate answer",
  greeting:
    "Hi! I'm Node, your intelligent Commiters assistant. I can help you explore our services, understand how we build technology solutions, discover our projects, and find the right solution for your business.",
  thinkingLabel: "Thinking…",
  errorLabel: "Something went wrong. Please try again or use the Contact page.",
  contactHint: "Need a person on the team? Visit Contact or WhatsApp anytime.",
  presenterLabel: "Commiters assistant",
} as const;

export const SITE_CHAT_PROMPTS = [
  { id: "services", label: "Services", message: "What services does Commiters offer?" },
  { id: "website", label: "Websites", message: "How do you develop a website?" },
  { id: "stack", label: "Technologies", message: "What technologies do you use?" },
  { id: "work", label: "Projects", message: "Show me your previous projects." },
  { id: "ai", label: "AI", message: "How do you implement AI automation?" },
  { id: "start", label: "Start", message: "How can I start a project?" },
] as const;

export const SITE_CHAT_LAUNCHER_CLASS = "site-chat-launcher" as const;
export const SITE_CHAT_PANEL_CLASS = "site-chat-panel" as const;
export const SITE_CHAT_TEST_ID = "site-chat-widget" as const;
