import { ROUTES } from "./routes";

export const WEB_APPLICATIONS_DOCUMENT_TITLE = "Custom Business Platforms | Commiters" as const;

export const WEB_APPLICATIONS_SEO = {
  title: WEB_APPLICATIONS_DOCUMENT_TITLE,
  description:
    "Portals and business software your team uses every day, agreed in a written plan before we build. The build uses Vite, React, Express, and MongoDB.",
  keywords:
    "spec-driven platforms, full-stack web, B2B portals, Vite, React, Express, MongoDB, RLS, A2UI, Commiters",
  path: ROUTES.webApplications,
} as const;

export const WEB_APPLICATIONS_HERO = {
  eyebrow: "SOFTWARE YOUR TEAM USES",
  headline: "Software That Matches How You Already Work.",
  subheadline:
    "Portals, client areas, and everyday tools, agreed in a written plan before we build. People only see the records they are allowed to see.",
} as const;

export const WEB_APPLICATIONS_CTA_LABEL = "Discuss Your Business Needs" as const;

export const WEB_APPLICATIONS_CAPABILITIES = [
  {
    id: "high-performance-b2b-portals",
    title: "Portals for your team and your clients",
    body: "The screens people use every day, built with Vite, React, Express, and MongoDB.",
  },
  {
    id: "declarative-ui-a2ui",
    title: "Screens written down before they are built",
    body: "How a screen should behave is agreed and tested, not invented after it is already live.",
  },
  {
    id: "database-security-rls",
    title: "Each person sees only their records",
    body: "Who can see which records is decided in the database from the start, not added later.",
  },
  {
    id: "cicd-policy-enforcement",
    title: "Unsafe updates do not go live",
    body: "A release is checked against the agreed plan before it reaches the live system.",
  },
] as const;

export const WEB_APPLICATIONS_STACK = [
  { id: "react", label: "React", slug: "react" },
  { id: "vite", label: "Vite", slug: "vite" },
  { id: "tailwind", label: "Tailwind CSS", slug: "tailwindcss" },
  { id: "express", label: "Express", slug: "express" },
  { id: "nodejs", label: "Node.js", slug: "nodedotjs" },
  { id: "mongodb-postgres", label: "MongoDB/PostgreSQL", slug: "mongodb" },
  { id: "mcp", label: "Checked AI connections" },
] as const;

export const WEB_APPLICATIONS_FORM = {
  title: "Request a project estimate",
  nameLabel: "Name",
  namePlaceholder: "Your name",
  emailLabel: "Work Email",
  emailPlaceholder: "name@company.com",
  companyLabel: "Company Name",
  companyPlaceholder: "Company name",
  scopeLabel: "What should we scope?",
  projectLabel: "Project Description",
  projectPlaceholder: "What operational system or support portal should we estimate?",
  submitLabel: WEB_APPLICATIONS_CTA_LABEL,
  serviceNeeded: "Custom Business Platforms",
  timeline: "To be scoped",
} as const;
