import { ROUTES } from "./routes";

export const AI_OPERATIONAL_AUDIT_DOCUMENT_TITLE = "AI Operational Audits & Cloud Diagnostics | Commiters" as const;

export const AI_OPERATIONAL_AUDIT_SEO = {
  title: AI_OPERATIONAL_AUDIT_DOCUMENT_TITLE,
  description:
    "In 48 hours we look at the repeated work and the spreadsheets, and leave a written plan. The diagnostic fee is credited toward the build if you continue with us.",
  keywords:
    "AI operational audit, workflow diagnostics, spec-driven blueprint, spreadsheet automation, workflow security, Commiters diagnostic",
  path: ROUTES.aiOperationalAudit,
} as const;

export const AI_OPERATIONAL_AUDIT_HERO = {
  eyebrow: "A SHORT LOOK AT THE WORK",
  headline: "See Where the Team Loses Time.",
  subheadline:
    "In 48 hours we look at the repeated work, the spreadsheets, and the tools you already use, and leave a written plan. The fee is credited toward the build if you continue with us.",
} as const;

export const AI_OPERATIONAL_AUDIT_CTA_LABEL = "Book an Operational Audit" as const;

export const AI_OPERATIONAL_AUDIT_PRICING = {
  title: "A fixed-price look at the work",
  indiaLabel: "India",
  indiaPrice: "₹4,999",
  internationalLabel: "International",
  internationalPrice: "$499",
  badge: "100% DEDUCTIBLE — Credited directly toward your full build",
  features: [
    "48-hour look at where time and data get stuck",
    "A written plan of how the software should work",
    "Which tools fit, where access is too open, and what is worth doing first",
    "100% Credit Guarantee: ₹4,999 / $499 credited toward implementation when you build with us.",
  ],
} as const;

export const AI_OPERATIONAL_AUDIT_DIAGNOSE_TITLE = "What we look at" as const;

export const AI_OPERATIONAL_AUDIT_DIAGNOSE = [
  {
    id: "spreadsheet-manual-bottlenecks",
    title: "Spreadsheets and re-typing",
    body: "Where the same invoice or record is typed again.",
  },
  {
    id: "workflow-security-policy-gaps",
    title: "Where company data is too open",
    body: "Where sensitive records can reach an AI tool nobody is watching.",
  },
  {
    id: "automation-roi-roadmap",
    title: "What is worth doing first",
    body: "A plain comparison of cost and benefit before any build starts.",
  },
] as const;

/** @deprecated Use AI_OPERATIONAL_AUDIT_DIAGNOSE */
export const AI_OPERATIONAL_AUDIT_DELIVERABLES = AI_OPERATIONAL_AUDIT_DIAGNOSE;

export const AI_OPERATIONAL_AUDIT_PROCESS_TITLE = "What you leave with" as const;

export const AI_OPERATIONAL_AUDIT_PROCESS = [
  {
    id: "days-1-2",
    week: "Days 1–2",
    title: "48 hours with the current work",
    body: "We look at where time is lost, which tools are in use, and where information stops.",
  },
  {
    id: "days-3-5",
    week: "Days 3–5",
    title: "A working sample and a written plan",
    body: "How it should work, which tools fit, and a clear list of what the build includes.",
  },
  {
    id: "days-6-plus",
    week: "Days 6+",
    title: "The build, with the fee credited",
    body: "If you continue with us, the full diagnostic fee is applied to the build.",
  },
] as const;

export const AI_OPERATIONAL_AUDIT_GOVERNANCE = {
  title: "The Commiters Way",
  body: 'Every recommendation follows the Commiters way: people and software only reach what they are allowed to reach, two checks before an important action, and a person confirms the change before it is saved.',
} as const;

export const AI_OPERATIONAL_AUDIT_FORM = {
  title: "Book the 48-hour look",
  nameLabel: "Name",
  namePlaceholder: "Your name",
  emailLabel: "Work Email",
  emailPlaceholder: "name@company.com",
  companyLabel: "Company Name",
  companyPlaceholder: "Company name",
  scopeLabel: "What should we scope?",
  bottleneckLabel: "Where does time go today?",
  bottleneckPlaceholder: "Where do hours disappear each week?",
  submitLabel: "Request AI Diagnostic (₹4,999 / $499)",
  scopeOptions: ["AI & Workflow Diagnostic (₹4,999 / $499)"],
  serviceNeeded: "AI & Workflow Diagnostic (₹4,999 / $499)",
  budgetRange: "₹4,999 / $499",
  timeline: "48-hour diagnostic",
} as const;
