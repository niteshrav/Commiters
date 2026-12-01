import type { TechLogoDef } from "./homeTechStack";
import { ROUTES } from "./routes";

export const MULTI_ROLE_CRM_LIVE_URL = "https://customer-service-agent-peach.vercel.app/" as const;

export type MultiRoleCrmCaseStudyStackItem = TechLogoDef & {
  role: string;
  icon: "code" | "database" | "cloud" | "ai";
  layout: "wide" | "compact";
  highlight?: boolean;
};

export type MultiRoleCrmCaseStudyFeature = {
  id: string;
  title: string;
  body: string;
  icon: "rbac" | "rag" | "sync" | "analytics";
  iconTone: "blue" | "gold" | "purple" | "green";
};

export type MultiRoleCrmImpactItem = {
  id: string;
  label: string;
  icon: "lock" | "clock" | "spark" | "users";
};

export type MultiRoleCrmArchitectureIndicator = {
  id: string;
  label: string;
  icon: "shield" | "gauge";
};

export const MULTI_ROLE_CRM_CASE_STUDY_COPY = {
  documentTitle: "Multi-Role CRM Case Study",
  kicker: "CASE STUDY: ENTERPRISE AI",
  titleLead: "AI-Powered",
  titleAccent: "Multi-Role CRM",
  subheadline: "Intelligent Operations with RAG & LLMs.",
  breadcrumb: {
    parent: "CASE STUDIES",
    parentTo: ROUTES.caseStudies,
    current: "MULTI-ROLE CRM",
  },
  heroImage: {
    src: "/assets/case-studies/multi-role-crm-hero.png",
    srcSet: "/assets/case-studies/multi-role-crm-hero@2x.png 2x",
    alt: "Professional 3D render of a CRM dashboard interface on a tablet device",
  },
  vision: {
    heading: "The Vision",
    body: "A CRM where each role sees only their own records, and the AI answers from those records.",
    challenge: {
      label: "Challenge",
      text: "Fragmented data and slow support queries.",
    },
    solution: {
      label: "Solution",
      text: "Answers drawn from your own records, and only the records that person is allowed to see.",
    },
  },
  techStack: {
    heading: "TECH STACK",
    caption: "FRONTEND + BACKEND + AI",
    items: [
      { slug: "react", alt: "React", role: "Frontend", icon: "code", layout: "wide" },
      { slug: "postgresql", alt: "PostgreSQL", role: "Storage", icon: "database", layout: "compact" },
      { slug: "nodedotjs", alt: "Node.js", role: "Runtime", icon: "cloud", layout: "compact" },
      {
        slug: "openai",
        alt: "Checked AI connection",
        role: "Generative AI",
        icon: "ai",
        layout: "wide",
        highlight: true,
      },
    ] satisfies MultiRoleCrmCaseStudyStackItem[],
  },
  architecture: {
    heading: "Architectural Excellence",
    description: "Built in parts that can grow, and secure. Each person and the AI only reach what they are allowed to reach.",
    indicators: [
      { id: "security", label: "Enterprise Security", icon: "shield" },
      { id: "scale", label: "Cloud-Native Scale", icon: "gauge" },
    ] satisfies MultiRoleCrmArchitectureIndicator[],
    features: [
      {
        id: "rbac",
        title: "Each role sees only their records",
        body: "Admins, managers, and field agents each only open the records their role allows.",
        icon: "rbac",
        iconTone: "blue",
      },
      {
        id: "rag",
        title: "Answers from your own records",
        body: "The AI answers from the records that person is already allowed to see, after two checks.",
        icon: "rag",
        iconTone: "gold",
      },
      {
        id: "sync",
        title: "Updates show up as they happen",
        body: "Admin, manager, and field screens stay in step, and each person only sees their own update.",
        icon: "sync",
        iconTone: "purple",
      },
      {
        id: "analytics",
        title: "Smart Analytics",
        body: "Reports on how people feel and which questions come up most, without opening records outside that person's access.",
        icon: "analytics",
        iconTone: "green",
      },
    ] satisfies MultiRoleCrmCaseStudyFeature[],
  },
  impact: {
    heading: "Delivered Impact",
    body: "Each role only sees their own records, updates show up as they happen, and the AI answers from those records.",
    items: [
      { id: "access", label: "Secure Access", icon: "lock" },
      { id: "realtime", label: "Real-Time", icon: "clock" },
      { id: "ai", label: "AI-Powered", icon: "spark" },
      { id: "roles", label: "Role-Based", icon: "users" },
    ] satisfies MultiRoleCrmImpactItem[],
  },
  bottomCta: {
    kicker: "MULTI-ROLE CRM",
    title: "Smarter Support. Stronger Security.",
    subtext: "Teams get answers from their own records, and only the access they were given.",
    primaryLabel: "View Full Case Study",
    primaryTo: ROUTES.webApplications,
  },
} as const;
