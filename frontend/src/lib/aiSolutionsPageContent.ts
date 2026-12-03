import { AI_OPERATIONAL_AUDIT_BOOKING_HREF, ROUTES } from "./routes";

export const AI_SOLUTIONS_DOCUMENT_TITLE = "AI & Workflow Systems | Commiters" as const;

export const AI_SOLUTIONS_SEO = {
  title: AI_SOLUTIONS_DOCUMENT_TITLE,
  description:
    "We help businesses reduce repetitive work, process documents faster and connect everyday tasks using practical AI and automation. You are not locked to one AI vendor.",
  keywords:
    "governed AI, workflow systems, document parsing, GST PAN, invoice processing, human review, zero vendor lock-in, Commiters",
  path: ROUTES.aiSolutions,
} as const;

export const AI_SOLUTIONS_HERO = {
  eyebrow: "AI FOR EVERYDAY BUSINESS",
  headline: "Make Everyday Business Work Simpler.",
  subheadline:
    "We help businesses reduce repetitive work, process documents faster and connect everyday tasks using practical AI and automation.",
} as const;

export const AI_SOLUTIONS_CTA_LABEL = "Explore Your Workflow" as const;
export const AI_SOLUTIONS_SECONDARY_CTA = "See What We Automate" as const;
export const AI_SOLUTIONS_AUDIT_CTA = "Book an Operational Audit" as const;
export const AI_SOLUTIONS_AUDIT_HREF = AI_OPERATIONAL_AUDIT_BOOKING_HREF;

export const AI_SOLUTIONS_PROBLEMS = {
  title: "Too Much Time Spent on Work That Could Be Simpler.",
  items: [
    {
      id: "invoices",
      title: "Manually entering invoice information.",
      body: "Supplier, amount, date, and tax lines get typed again from the same bill.",
    },
    {
      id: "repetition",
      title: "Repeating the same tasks every day.",
      body: "Office and field handoffs follow the same checks, and someone still does them by hand.",
    },
    {
      id: "tools",
      title: "Moving information between different tools.",
      body: "A record that already exists in a document has to be copied into the next system.",
    },
    {
      id: "waiting",
      title: "Waiting for documents and approvals.",
      body: "A bill can sit still because nobody can see whether it is waiting, in review, or done.",
    },
  ],
} as const;

export const AI_SOLUTIONS_OFFERINGS = [
  {
    id: "invoice-processing",
    title: "Invoice Processing",
    body: "Read invoice information and organise important records.",
    detail: "GST bills, invoices, and PDFs can become records other systems are able to use.",
    preview: "Supplier, invoice number, date, and amount.",
    demoStep: 1,
  },
  {
    id: "document-management",
    title: "Document Management",
    body: "Extract and organise information from business documents.",
    detail: "The same reading step covers PAN documents and other office PDFs already in scope.",
    preview: "A document in, a tidy record out.",
    demoStep: 1,
  },
  {
    id: "approval-workflows",
    title: "Approval Workflows",
    body: "Move documents and tasks through the required review process.",
    detail: "When a change matters, a person approves it before it is saved.",
    preview: "Waiting, in review, then approved.",
    demoStep: 2,
  },
  {
    id: "daily-tasks",
    title: "Daily Task Automation",
    body: "Connect repetitive business activities into organised workflows.",
    detail: "Field checks and the handoff back to the office can follow the same watched steps.",
    preview: "One path from the field to the office.",
    demoStep: 3,
  },
] as const;

export const AI_SOLUTIONS_DEMO = {
  title: "See How an Automated Workflow Works.",
  lead: "A sample invoice on this page. This demonstration is not connected to a live system.",
  sampleLabel: "Sample invoice",
  supplier: "Harbour Stationery",
  number: "SAMPLE-1042",
  date: "12 March 2026",
  amount: "₹18,400",
  tax: "Sample tax line",
  steps: [
    {
      id: "received",
      title: "Document Received.",
      status: "Received",
      body: "The sample invoice has arrived and is waiting to be read.",
    },
    {
      id: "extracted",
      title: "Information Extracted.",
      status: "Read",
      body: "Supplier, number, date, and amount are lifted from the sample into a short record.",
    },
    {
      id: "review",
      title: "Human Review.",
      status: "In review",
      body: "A person can check the record and approve it, or send it back.",
    },
    {
      id: "completed",
      title: "Workflow Completed.",
      status: "Complete",
      body: "The sample is marked complete in this demonstration.",
    },
  ],
} as const;

export const AI_SOLUTIONS_CONTROL = {
  title: "Let AI Handle the Repetition. Keep People in Control.",
  aiTitle: "AI processing",
  aiBody: "AI assists with the repetitive reading of invoices, GST bills, PAN documents, and other PDFs.",
  humanTitle: "Human approval",
  humanBody: "People review important information. Approval rules follow the business, and the important decision stays with a person.",
} as const;

export const AI_SOLUTIONS_FIT = {
  title: "Your Business Has Its Own Way of Working. Your Automation Should Too.",
  lead: "A before-and-after view of how a workflow can be organised. These are design benefits, not measured results.",
  beforeTitle: "Before",
  before: ["Repeated manual entry.", "Scattered documents.", "Manual task handovers.", "Unclear approval status."],
  afterTitle: "After",
  after: ["Organised information.", "Connected document workflows.", "Clear task stages.", "Visible review status."],
} as const;

export const AI_SOLUTIONS_ARCHITECTURE_TITLE = "Automation That Fits Your Rules." as const;

export const AI_SOLUTIONS_ARCHITECTURE = [
  {
    id: "vibe-diff-approval",
    title: "Human review requirements",
    body: "When the change matters, someone on the team approves it before it is saved.",
  },
  {
    id: "row-level-security-rls",
    title: "Access controls",
    body: "We check who is asking, and the AI only reaches records that signed-in person is already allowed to see.",
  },
  {
    id: "zero-vendor-lock-in",
    title: "AI provider flexibility",
    body: "The steps stay yours. The AI model can be swapped, including between Gemini and Claude.",
  },
  {
    id: "cloud-run",
    title: "Cloud deployment options",
    body: "The work can run on Google Cloud Run, or on your cloud, under your rules.",
  },
] as const;

export const AI_SOLUTIONS_STACK = [
  { id: "gemini", label: "Gemini", slug: "googlegemini" },
  { id: "claude", label: "Claude", slug: "anthropic" },
  { id: "nodejs", label: "Node.js", slug: "nodedotjs" },
  { id: "python", label: "Python", slug: "python" },
  { id: "cloud-run", label: "Google Cloud Run", slug: "googlecloud" },
] as const;

export const AI_SOLUTIONS_PROCESS = {
  title: "How We Work",
  steps: [
    {
      id: "understand",
      title: "Understand Your Process.",
      body: "We learn how invoices, documents, and handoffs move through the team today.",
    },
    {
      id: "identify",
      title: "Identify Repetitive Work.",
      body: "We mark the reading, copying, and checking that happens the same way each time.",
    },
    {
      id: "design",
      title: "Design the Workflow.",
      body: "We place the steps, the review, and the approval in an order that matches the business.",
    },
    {
      id: "improve",
      title: "Build, Test and Improve.",
      body: "We build the path, try it with your documents, and adjust it with the team.",
    },
  ],
} as const;

export const AI_SOLUTIONS_FINAL = {
  title: "Let's Simplify the Way Your Business Works.",
  body: "Tell us about the repetitive tasks slowing your team down. We'll help identify where AI and automation can make a difference.",
} as const;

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
