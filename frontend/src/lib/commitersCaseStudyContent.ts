import type { TechLogoDef } from "./homeTechStack";
import { HOME_HERO_OPS_FLOW_HREF } from "./homePageContent";
import { AI_OPERATIONAL_AUDIT_BOOKING_HREF } from "./routes";

export type CommitersCaseStudyHighlight = {
  id: string;
  title: string;
  body: string;
  icon: "performance" | "seo" | "minimalist";
};

export type CommitersCaseStudyStackItem = TechLogoDef & {
  title: string;
  subtitle: string;
};

export const COMMITERS_CASE_STUDY_COPY = {
  documentTitle: "Commiters Case Study",
  kicker: "TECHNICAL CASE STUDY",
  title: "Commiters.com — the public website",
  subtitle:
    "A fast public website, built as its own product, with each part kept separate.",
  overview: {
    heading: "Project Overview",
    body: "The public site had to show the same care we expect in client work. We did not use a template. It is a custom React site. Each part stays separate, the data is checked as it is saved, and people only reach what they are allowed to reach.",
    objective: {
      label: "OBJECTIVE",
      body: "A fast site that shows the work clearly, from a written plan the team can stand behind.",
    },
    outcome: {
      label: "OUTCOME",
      body: "A 100/100 Lighthouse score performance engine with <150ms TTFB and a unique \"Void-First\" design philosophy.",
    },
  },
  coreStack: {
    heading: "CORE STACK",
    items: [
      { slug: "react", alt: "React", title: "React 18", subtitle: "Atomic Component Architecture" },
      { slug: "nextdotjs", alt: "Next.js", title: "Vite / Next.js", subtitle: "Edge Delivery & SEO" },
      { slug: "postgresql", alt: "PostgreSQL", title: "PostgreSQL with RLS", subtitle: "Type-Safe Persistence" },
      { slug: "tailwindcss", alt: "Tailwind CSS", title: "Tailwind CSS", subtitle: "Zero-Runtime Design System" },
    ] satisfies CommitersCaseStudyStackItem[],
  },
  architecture: {
    kicker: "TECHNICAL ARCHITECTURE",
    heading: "Technical Architecture",
    sections: [
      {
        id: "frontend",
        title: "Frontend Engineering",
        body: "Reusable pieces of the interface, styled with Tailwind CSS and delivered with Vite and Next.js.",
      },
      {
        id: "infrastructure",
        title: "Cloud Architecture",
        body: "Records are checked as they are saved in PostgreSQL, and each person only sees what they are allowed to see.",
      },
      {
        id: "seo",
        title: "Security & Governance",
        body: "It follows the Commiters standard: people and software only reach what they are allowed to reach.",
      },
    ],
  },
  features: [
    {
      id: "performance",
      title: "High Performance",
      body: "Pages load in under a second, and the first response arrives in under 150ms.",
      icon: "performance",
    },
    {
      id: "seo",
      title: "Easy for search to read",
      body: "Page structure, titles, and descriptions are written so search engines can read the site.",
      icon: "seo",
    },
    {
      id: "minimalist",
      title: "A calm, controlled layout",
      body: "A simple layout, and people only reach what they are allowed to reach.",
      icon: "minimalist",
    },
  ] satisfies CommitersCaseStudyHighlight[],
  bottomCta: {
    title: "Ready to build your next breakthrough?",
    subtext: "Book a 48-hour audit. We map where time is lost and leave you with a written plan.",
    primaryLabel: "Book Operational Audit",
    primaryTo: AI_OPERATIONAL_AUDIT_BOOKING_HREF,
    secondaryLabel: "Try OpsFlow AI",
    secondaryTo: HOME_HERO_OPS_FLOW_HREF,
  },
} as const;
