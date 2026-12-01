import { ROUTES } from "./routes";

export type AiSummarizerArchitectureIcon = "layers" | "shield" | "gauge";
export type AiSummarizerBadgeVariant = "dark" | "light";

export type AiSummarizerArchitectureCard = {
  id: string;
  title: string;
  body: string;
  icon: AiSummarizerArchitectureIcon;
  badge: {
    text: string;
    variant: AiSummarizerBadgeVariant;
  };
};

export type AiSummarizerStackItem = {
  id: string;
  label: string;
  title: string;
  body: string;
};

export type AiSummarizerExecutionItem = {
  id: string;
  title: string;
  body: string;
};

export const AI_SUMMARIZER_CASE_STUDY_COPY = {
  documentTitle: "AI Summarizer Case Study",
  kicker: "CASE STUDY",
  title: "Long documents, turned into a short brief",
  description: "Documents are read quickly, through a checked connection, and the AI only reaches what it is allowed to reach.",
  tags: ["Document AI", "MCP", "Google Cloud"] as const,
  metadata: {
    timeline: { label: "DURATION", value: "4 Weeks" },
    coreStack: { label: "STACK", value: "Python, MCP, Vertex AI" },
    industry: { label: "INDUSTRY", value: "Enterprise AI" },
  },
  heroImage: {
    src: "/assets/case-studies/ai-summarizer-hero.png",
    srcSet: "/assets/case-studies/ai-summarizer-hero@2x.png 2x",
    alt: "Document invoices flowing into a governed AI summarizer dashboard",
  },
  architecture: {
    heading: "How the work is done",
    cards: [
      {
        id: "multi-page",
        title: "Reading the documents",
        body: "Invoices, receipts, and GST records are read page by page without losing the thread.",
        icon: "layers",
        badge: { text: "OPTIMIZED", variant: "dark" },
      },
      {
        id: "synthesis",
        title: "Kept inside the rules",
        body: "The AI only reaches data through a checked connection, after two checks, and only what it is allowed to reach.",
        icon: "shield",
        badge: { text: "LOGIC ENGINE", variant: "light" },
      },
      {
        id: "latency",
        title: "Fast, and the same shape every time",
        body: "The answer comes back quickly, in a fixed format the next system can trust.",
        icon: "gauge",
        badge: { text: "HIGH-SPEED", variant: "dark" },
      },
    ] satisfies AiSummarizerArchitectureCard[],
  },
  techStack: {
    heading: "Tools behind it",
    description:
      "A checked connection for the AI (MCP), a fixed format for the answer, and room for the work to grow.",
    items: [
      {
        id: "language",
        label: "LANGUAGE",
        title: "Python 3.11",
        body: "",
      },
      {
        id: "ai-framework",
        label: "GOVERNANCE",
        title: "Checked connection (MCP)",
        body: "",
      },
      {
        id: "cloud",
        label: "CLOUD INFRA",
        title: "Google Cloud Run / Vertex AI",
        body: "",
      },
      {
        id: "delivery",
        label: "VALIDATION",
        title: "Pydantic / FastAPI",
        body: "",
      },
    ] satisfies AiSummarizerStackItem[],
  },
  execution: {
    heading: "How a document moves through",
    items: [
      {
        id: "tokenization",
        title: "Read the file in order",
        body: "A long PDF is split into pieces without losing the link between headings and tables.",
      },
      {
        id: "chaining",
        title: "Ask only through the allowed connection",
        body: "Two checks, and permission for that moment only, keep every AI request inside the connection it was given.",
      },
      {
        id: "validation",
        title: "Check the answer against the document",
        body: "The structured answer is compared with the original text so it stays tied to what the document actually says.",
      },
    ] satisfies AiSummarizerExecutionItem[],
  },
  bottomCta: {
    title: "Turning documents into trusted intelligence",
    subtext: "We design AI that reads documents through a checked connection, with two checks, and only the access it was given.",
    primaryLabel: "View Full Case Study",
    primaryTo: ROUTES.aiSolutions,
  },
} as const;
