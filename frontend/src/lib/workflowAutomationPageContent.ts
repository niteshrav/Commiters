import { ROUTES } from "./routes";
import { AI_OPERATIONAL_AUDIT_FORM } from "./aiOperationalAuditPageContent";

export const WORKFLOW_AUTOMATION_DOCUMENT_TITLE = "Workflow & Process Automation | Commiters" as const;

export const WORKFLOW_AUTOMATION_SEO = {
  title: WORKFLOW_AUTOMATION_DOCUMENT_TITLE,
  description:
    "We connect the CRM, WhatsApp, email, and accounting tools so the same record does not have to be typed twice.",
  keywords:
    "workflow automation, invoice syncing, WhatsApp automation, data reconciliation, Tally, QuickBooks, Zoho, Commiters",
  path: ROUTES.workflowAutomation,
} as const;

export const WORKFLOW_AUTOMATION_HERO = {
  eyebrow: "EVERYDAY OPERATIONS",
  headline: "Stop Typing the Same Information Twice.",
  subheadline:
    "We connect your customer records, WhatsApp, email, and accounts so a detail entered once can move to the next step.",
} as const;

export const WORKFLOW_AUTOMATION_CTA_LABEL = "Explore Your Workflow" as const;

export const WORKFLOW_AUTOMATION_SOLUTIONS = [
  {
    id: "invoice-sync",
    title: "Invoices into the accounts",
    body: "Read an invoice and send the entry to Tally, QuickBooks, or Zoho.",
  },
  {
    id: "customer-comms",
    title: "Customer updates that send themselves",
    body: "WhatsApp or email can go out when an order is signed, a quote is ready, or an approval is needed.",
  },
  {
    id: "reconciliation",
    title: "Records that match",
    body: "Clean duplicates and keep the same record in step across the systems that share it.",
  },
] as const;

export const WORKFLOW_AUTOMATION_PIPELINE = [
  { id: "source", title: "An email or a loose document" },
  { id: "ai-pipeline", title: "A checked step in between" },
  { id: "destination", title: "Your accounts, CRM, or spreadsheet" },
] as const;

export const WORKFLOW_AUTOMATION_FORM = {
  title: "Book an AI Operational Audit",
  intro: "Start with a 48-hour look at the work that is still being copied from one tool to another.",
  nameLabel: AI_OPERATIONAL_AUDIT_FORM.nameLabel,
  namePlaceholder: AI_OPERATIONAL_AUDIT_FORM.namePlaceholder,
  emailLabel: AI_OPERATIONAL_AUDIT_FORM.emailLabel,
  emailPlaceholder: AI_OPERATIONAL_AUDIT_FORM.emailPlaceholder,
  companyLabel: AI_OPERATIONAL_AUDIT_FORM.companyLabel,
  companyPlaceholder: AI_OPERATIONAL_AUDIT_FORM.companyPlaceholder,
  bottleneckLabel: AI_OPERATIONAL_AUDIT_FORM.bottleneckLabel,
  bottleneckPlaceholder: AI_OPERATIONAL_AUDIT_FORM.bottleneckPlaceholder,
  submitLabel: "Book an AI Operational Audit",
  auditLinkLabel: "View the 48-hour diagnostic",
  auditTo: ROUTES.aiOperationalAudit,
  serviceNeeded: AI_OPERATIONAL_AUDIT_FORM.serviceNeeded,
  budgetRange: AI_OPERATIONAL_AUDIT_FORM.budgetRange,
  timeline: AI_OPERATIONAL_AUDIT_FORM.timeline,
} as const;
