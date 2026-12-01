import { ROUTES } from "./routes";

export const AI_SOLUTIONS_DOCUMENT_TITLE = "AI & Workflow Systems | Commiters" as const;

export const AI_SOLUTIONS_SEO = {
  title: AI_SOLUTIONS_DOCUMENT_TITLE,
  description:
    "We read invoices and office documents and turn repeated back-office work into steps a person can still approve. You are not locked to one AI vendor.",
  keywords:
    "governed AI, workflow systems, MCP sockets, document parsing, GST PAN, field verification, zero vendor lock-in, Commiters",
  path: ROUTES.aiSolutions,
} as const;

export const AI_SOLUTIONS_HERO = {
  eyebrow: "AI FOR EVERYDAY WORK",
  headline: "AI & Workflow Systems",
  subheadline:
    "We read invoices and office documents and turn repeated back-office work into steps a person can still approve. You are not locked to one AI vendor.",
} as const;

export const AI_SOLUTIONS_CTA_LABEL = "Talk through the workflow" as const;

export const AI_SOLUTIONS_OFFERINGS = [
  {
    id: "enterprise-document-ingestion",
    title: "Documents in, records out",
    body: "GST bills, PAN documents, invoices, and PDFs become records your other systems can use.",
  },
  {
    id: "field-back-office-automation",
    title: "Field and office, on one path",
    body: "Checks in the field and the handoff back to the office follow the same watched steps, and the rules still apply.",
  },
  {
    id: "zero-vendor-lock-in",
    title: "You are not locked to one vendor",
    body: "The steps stay yours. The AI model can be swapped, and the connection to your data is not a private lock.",
  },
] as const;

export const AI_SOLUTIONS_ARCHITECTURE_TITLE = "How the AI is kept in bounds" as const;

export const AI_SOLUTIONS_ARCHITECTURE = [
  {
    id: "mcp-tool-sockets",
    title: "A checked link to your data",
    body: "The AI reaches records through a controlled connection. It does not open the database on its own.",
  },
  {
    id: "two-tier-policy-gateways",
    title: "Two checks before it runs",
    body: "We check who is asking, and whether the request makes sense, before it is allowed.",
  },
  {
    id: "row-level-security-rls",
    title: "Only that person's records",
    body: "The AI can only touch the records that signed-in person is already allowed to see.",
  },
  {
    id: "vibe-diff-approval",
    title: "A person confirms the important change",
    body: "When the change matters, someone on the team approves it before it is saved.",
  },
] as const;

export const AI_SOLUTIONS_STACK = [
  { id: "gemini", label: "Gemini", slug: "googlegemini" },
  { id: "claude", label: "Claude", slug: "anthropic" },
  { id: "nodejs", label: "Node.js", slug: "nodedotjs" },
  { id: "python", label: "Python", slug: "python" },
  { id: "cloud-run", label: "Google Cloud Run", slug: "googlecloud" },
] as const;

export const AI_SOLUTIONS_FORM = {
  title: "Tell us which work to take off the team",
  nameLabel: "Name",
  namePlaceholder: "Your name",
  emailLabel: "Work Email",
  emailPlaceholder: "name@company.com",
  companyLabel: "Company Name",
  companyPlaceholder: "Company name",
  scopeLabel: "What should we scope?",
  projectLabel: "Documents & workflows to automate",
  projectPlaceholder: "Which GST, PAN, or everyday documents should this handle?",
  submitLabel: AI_SOLUTIONS_CTA_LABEL,
  serviceNeeded: "AI & Workflow Systems",
  timeline: "To be scoped",
} as const;
