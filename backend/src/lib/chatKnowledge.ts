import {
  CHAT_ASSISTANT_NAME,
  CHAT_CAREERS_PATH,
  CHAT_CONTACT_EMAIL,
  CHAT_CONTACT_PATH,
  CHAT_CONTACT_WHATSAPP_DISPLAY,
  CHAT_CONTACT_WHATSAPP_URL,
  CHAT_JOIN_US_PATH,
  CHAT_OFFICE_ADDRESS,
  CHAT_PORTFOLIO_PATH,
} from "./chatSystemPrompt";

export { CHAT_ASSISTANT_NAME };

export type ChatKnowledgeEntry = {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
  suggestions?: string[];
};

const CONTACT_ANSWER =
  `You can reach our team directly on WhatsApp at ${CHAT_CONTACT_WHATSAPP_DISPLAY} (${CHAT_CONTACT_WHATSAPP_URL}) or email ${CHAT_CONTACT_EMAIL}. Visit the Contact page at ${CHAT_CONTACT_PATH} to submit a project inquiry.`;

/** Site FAQ snippets used for assistant fallback when OpenAI is not configured. */
export const CHAT_KNOWLEDGE_BASE: readonly ChatKnowledgeEntry[] = [
  {
    id: "website",
    question: "How do you develop a website?",
    answer:
      "A Commiters website engagement starts from the brief: information architecture, UI on the existing navy and blue system, then frontend and backend, data storage, authentication when the product needs accounts, APIs, testing, and deployment. The services page publishes web platforms on Vite, React, Node, and Tailwind CSS, with Express APIs and PostgreSQL or MongoDB. E-commerce work on that page covers storefronts, inventory sync, GST invoice pipelines, and payment gateway integrations. Maintenance stays in scope only when the engagement includes it. Share the pages and accounts you need at /contact. We do not quote a fee or a fixed launch date in chat.",
    keywords: ["website", "websites", "ecommerce", "e-commerce", "storefront", "frontend", "backend", "authentication", "deployment", "maintenance", "design", "database", "api", "apis", "banate", "banwana"],
    suggestions: ["What technologies do you use?", "How can I start a project?", "Can you integrate third-party APIs?"],
  },
  {
    id: "ai",
    question: "How do you implement AI automation?",
    answer:
      "Commiters builds governed AI workflows, document processing, and assistant features that keep a person in the loop. Published examples include AI Summarizer, ProspectIQ (scoring support, not loan approval), EcoRoute, and the Multi-Role CRM assistant. We do not claim autonomous claim, policy, or credit approval. See /services and /work.",
    keywords: ["rag", "llm", "llms", "agent", "agents", "automation", "document", "openai", "gemini"],
    suggestions: ["Show me your previous projects.", "What is governed AI?", "How can I start a project?"],
  },
  {
    id: "saas",
    question: "Can you build custom SaaS software?",
    answer:
      "Yes. SaaS work on the site covers product portals, role-based access, and operational dashboards. Prooflyn, Terminal, and Synapse are live Commiters products. The Rapid SaaS MVP service is published as a 4-week founder-led launch with database, auth, and billing. Other timelines and tenant setup are scoped per project at /contact. Chat does not publish a subscription price.",
    keywords: ["saas", "tenant", "subscription", "billing", "dashboard", "admin"],
    suggestions: ["Show me your previous projects.", "What technologies do you use?", "How can I start a project?"],
  },
  {
    id: "enterprise",
    question: "What enterprise engineering do you offer?",
    answer:
      "Enterprise work on the site includes governed AI, workflow systems, cloud platforms, data engineering, insurance software and agency operations, and integrations. Security controls are designed into a build. This chat is not a certification or a regulator approval. See /services.",
    keywords: ["enterprise", "governed", "cloud", "security", "integration", "integrations", "insurance", "data", "warehouse"],
    suggestions: ["How do you implement AI automation?", "What services does Commiters offer?", "How can I contact Commiters?"],
  },
  {
    id: "projects",
    question: "Show me your previous projects.",
    answer:
      "Published work includes custom web platforms, e-commerce solutions, hospitality tools such as Prooflyn, and MVPs, plus Commiters.com, AI Summarizer, BrowseMyVacation, NearDrop, ProspectIQ, EcoRoute, Multi-Role CRM, Terminal, Synapse, and NEWSORA. Open /work for the case studies and the live demos linked there. I will not invent client metrics.",
    keywords: ["project", "projects", "portfolio", "case", "demo", "demos", "newsora", "prooflyn", "synapse", "terminal", "prospectiq", "ecoroute", "browsemyvacation", "neardrop"],
    suggestions: ["How do you develop a website?", "What technologies do you use?", "How can I start a project?"],
  },
  {
    id: "intake",
    question: "How can I start a project?",
    answer:
      "Tell us what you want to build, who will use it, the features that matter, and any timeline you already have. We reply with a scoped conversation, not a price in chat. Start at /contact, email hello@commiters.com, or WhatsApp +91 9024882899.",
    keywords: ["start", "consultation", "onboarding", "requirements", "brief", "quote"],
    suggestions: ["What services does Commiters offer?", "How do you develop a website?", "How can I contact Commiters?"],
  },
  {
    id: "services",
    question: "What services does Commiters offer?",
    answer:
      "Commiters builds full-stack web applications, custom software, generative AI integrations, mobile apps, database platforms, and automation tools. Explore /services or contact us for a scoped proposal.",
    keywords: ["service", "website", "web", "mobile", "mvp", "ai", "automation", "ecommerce", "e-commerce", "build"],
  },
  {
    id: "company",
    question: "Where is Commiters located and what are the operating hours?",
    answer:
      `Commiters is a founder-led engineering studio at ${CHAT_OFFICE_ADDRESS}. The team typically replies within 4 business hours on weekdays. Schedule a studio visit or discovery call through ${CHAT_CONTACT_PATH}. Core values: Innovation First, Quality Delivered, Client Focused, and Async-Friendly.`,
    keywords: ["office", "location", "address", "hours", "operating", "visiting", "udaipur", "studio"],
  },
  {
    id: "process",
    question: "How do you handle project timelines?",
    answer:
      "Delivery is scoped after discovery. The studio works in visible milestones with architecture, build, and review. Chat will not promise a launch date or a fee until the team has the requirements. Start that conversation at /contact.",
    keywords: ["timeline", "sprint", "process", "delivery", "milestone", "schedule", "lagega", "time", "long", "take"],
  },
  {
    id: "handoff",
    question: "What does handoff look like?",
    answer:
      "You receive full source ownership, documentation, and CI/CD setup, plus a 30-day post-launch support window for a smooth transition.",
    keywords: ["handoff", "documentation", "support", "source", "ownership"],
  },
  {
    id: "stack",
    question: "What is your technology stack?",
    answer:
      "Published platform work uses TypeScript, Vite, React, Tailwind CSS, Node.js, Express, MongoDB, PostgreSQL, and cloud-native deployment.",
    keywords: ["stack", "technology", "tech", "react", "typescript", "mongodb"],
  },
  {
    id: "contact",
    question: "How can I contact Commiters?",
    answer: CONTACT_ANSWER,
    keywords: ["contact", "email", "whatsapp", "call", "discovery", "reach", "hello", "number", "page"],
  },
  {
    id: "portfolio",
    question: "What projects has Commiters worked on?",
    answer:
      `Commiters has shipped custom web platforms, e-commerce solutions, local business automation, hospitality tools such as Prooflyn, and MVPs. Explore case studies on ${CHAT_PORTFOLIO_PATH}.`,
    keywords: ["portfolio", "project", "projects", "case", "study", "hospitality", "mvp"],
  },
  {
    id: "careers",
    question: "Are you hiring?",
    answer:
      `Open roles are listed at ${CHAT_CAREERS_PATH}. Apply for a listed position or submit a resume through ${CHAT_JOIN_US_PATH}.`,
    keywords: ["career", "job", "hiring", "intern", "apply", "open", "position", "join", "resume"],
  },
  {
    id: "pricing",
    question: "How does pricing work?",
    answer:
      `Pricing depends on scope, timeline, and engagement model. Share your project goals at ${CHAT_CONTACT_PATH} and we will recommend a fit-for-purpose estimate.`,
    keywords: ["price", "pricing", "cost", "budget", "estimate", "quote"],
  },
];

export const CHAT_DEFAULT_GREETING =
  `Hi! I'm ${CHAT_ASSISTANT_NAME}. Ask about our services, portfolio, careers, or how to start a project.`;

export const CHAT_FALLBACK_REPLY =
  `I can help with services, portfolio, careers, and contact options. Email ${CHAT_CONTACT_EMAIL}, WhatsApp ${CHAT_CONTACT_WHATSAPP_DISPLAY}, or visit ${CHAT_CONTACT_PATH}.`;
