import { ROUTES } from "./routes";
import { buildServiceDetailPath } from "./services";

export const SERVICES_OVERVIEW_INQUIRY_ANCHOR = "services-overview-inquiry" as const;
export const SERVICES_OVERVIEW_PRODUCTS_ANCHOR = "services-overview-products" as const;
export const SERVICES_OVERVIEW_OFFERINGS_ANCHOR = "flagship-solutions" as const;

export const SERVICES_OVERVIEW_SEO = {
  title: "Websites, software, and AI for your business",
  description:
    "We build the website, the software, and the AI your team uses. The plan is agreed first. People only see what they are allowed to see.",
  keywords:
    "enterprise AI products, cloud-native web systems, AI operational audit, governed AI, spec-driven platforms, MCP, OpsFlow AI, Prooflyn, Synapse, Terminal, Commiters services",
  path: ROUTES.services,
} as const;

export const SERVICES_OVERVIEW_HERO = {
  kicker: "WEBSITES, SOFTWARE, AND AI",
  title: "Websites, software, and AI for your business",
  subtitle:
    "We build the website, the software, and the AI your team uses. The plan is agreed first. People only see what they are allowed to see.",
  productsCtaLabel: "Explore AI Products",
  productsCtaTo: `${ROUTES.services}#${SERVICES_OVERVIEW_OFFERINGS_ANCHOR}`,
  auditCtaLabel: "Book Operational Audit",
  auditCtaTo: ROUTES.audit,
} as const;

export type ServicesOverviewOffering = {
  id: string;
  title: string;
  description: string;
  tag: string;
  ctaLabel: string;
  to: string;
  featured?: boolean;
};

export const SERVICES_OVERVIEW_OFFERINGS_TITLE = "Flagship Operational Solutions" as const;

export const SERVICES_OVERVIEW_OFFERINGS: readonly ServicesOverviewOffering[] = [
  {
    id: "ai-operational-audits",
    title: "AI Operational Audits",
    description:
      "In 48 hours we look at where the team loses time, and leave you with a practical plan for what to automate.",
    tag: "48-HOUR ENGAGEMENT",
    ctaLabel: "View Audit Details",
    to: ROUTES.audit,
    featured: true,
  },
  {
    id: "governed-ai-workflow-systems",
    title: "AI & Workflow Systems",
    description:
      "We read invoices and business documents, including GST bills, and turn repeated work into steps a person can still approve. You are not locked to one AI vendor.",
    tag: "CUSTOM BUILD",
    ctaLabel: "View System Services",
    to: ROUTES.aiSolutionsShort,
  },
  {
    id: "spec-driven-full-stack-platforms",
    title: "Custom Business Platforms",
    description:
      "Portals, online products, and web apps your team uses every day, built with Vite, React, and a database your records can live in.",
    tag: "ENGINEERING PILLAR",
    ctaLabel: "View Platform Services",
    to: ROUTES.webApplicationsShort,
  },
] as const;

export type ServicesOverviewStandard = {
  id: string;
  title: string;
  body: string;
};

export const SERVICES_OVERVIEW_STANDARDS_TITLE =
  "How we keep the work safe" as const;
export const SERVICES_OVERVIEW_STANDARDS_SUBTITLE =
  "Every system we deliver checks an important action before it is allowed to go through." as const;

export const SERVICES_OVERVIEW_STANDARDS_BANNER = {
  id: "human-in-the-loop-vibe-diff",
  title: "A person still approves the important step",
  body: "When the action matters, someone on your team confirms it before it is saved.",
} as const;

export const SERVICES_OVERVIEW_STANDARDS: readonly ServicesOverviewStandard[] = [
  {
    id: "governed-mcp-integration",
    title: "A checked link between AI and your data",
    body: "The AI reaches your records through a controlled connection. It does not open the database on its own.",
  },
  {
    id: "two-tier-policy-gateways",
    title: "Two checks before anything important runs",
    body: "We check who is asking, and whether the request makes sense, before it is allowed.",
  },
  {
    id: "zero-ambient-authority-rls",
    title: "People only see their own records",
    body: "The AI can only do what that signed-in person is already allowed to do.",
  },
  SERVICES_OVERVIEW_STANDARDS_BANNER,
] as const;

export type ServicesOverviewCapabilityIcon = "cart" | "web" | "mobile" | "mvp" | "shield" | "chart" | "database";

export type ServicesOverviewCapability = {
  id: string;
  title: string;
  badge: string;
  subtext: string;
  bullets: readonly string[];
  icon: ServicesOverviewCapabilityIcon;
  to: string;
  aliasIds?: readonly string[];
};

export const SERVICES_OVERVIEW_CAPABILITIES_ANCHOR = "engineering-capabilities" as const;
export const SERVICES_OVERVIEW_CAPABILITIES_TITLE = "What we can build with you" as const;
export const SERVICES_OVERVIEW_CAPABILITIES_SUBTEXT =
  "Websites, software, and AI, from the first plan through to something the team can run." as const;

export const SERVICES_OVERVIEW_CAPABILITIES: readonly ServicesOverviewCapability[] = [
  {
    id: "web-engineering",
    title: "Business websites and portals",
    badge: "Websites",
    subtext:
      "Websites, portals, and dashboards your team and your customers use, built with Vite, React, Node, and Tailwind CSS.",
    bullets: ["Modern web portals", "Custom dashboards", "High-converting marketing sites on Vite, React, Node, and Tailwind CSS"],
    icon: "web",
    to: buildServiceDetailPath("website-development"),
    aliasIds: ["high-performance-web-platforms"],
  },
  {
    id: "ecommerce",
    title: "Online stores",
    badge: "Stores",
    subtext: "Online stores, stock that stays in step, GST invoices, and a safe way to take payment.",
    bullets: [
      "Custom storefronts",
      "Automated inventory sync",
      "GST invoice pipelines",
      "Secure payment gateway integrations",
    ],
    icon: "cart",
    to: buildServiceDetailPath("e-commerce-development"),
    aliasIds: ["automated-ecommerce-systems"],
  },
  {
    id: "saas-mvp",
    title: "A first version of your product",
    badge: "First version",
    subtext: "A first working version in about four weeks, with sign-in, billing, and a database ready for real use.",
    bullets: [
      "4-week founder-led MVP launches",
      "Production-ready database architecture",
      "Authentication and automated billing",
    ],
    icon: "mvp",
    to: buildServiceDetailPath("mvp-development"),
    aliasIds: ["rapid-saas-mvp-development"],
  },
  {
    id: "mobile",
    title: "Mobile apps",
    badge: "Mobile",
    subtext: "iPhone and Android apps for field teams and customers, including ones that still work when the connection drops.",
    bullets: ["Field workforce tracking apps", "Customer loyalty portals", "Offline-first mobile tools for iOS and Android"],
    icon: "mobile",
    to: buildServiceDetailPath("mobile-app-development"),
    aliasIds: ["cross-platform-mobile-applications"],
  },
  {
    id: "wordpress",
    title: "WordPress Development",
    badge: "Publishing & Business Sites",
    subtext:
      "Professional, scalable, and visually engaging WordPress websites for business, corporate, and news publishing.",
    bullets: [
      "Custom WordPress website development",
      "News and magazine portals",
      "Theme customization, plugins, and maintenance",
    ],
    icon: "web",
    to: buildServiceDetailPath("wordpress-development"),
    aliasIds: ["wordpress-development"],
  },
  {
    id: "insurance",
    title: "Insurance",
    badge: "Platforms & Operations",
    subtext:
      "Insurance software for policies, claims, and portals, plus back-office administration for agencies that need the desk run.",
    bullets: [
      "Policy, claims, and customer portals",
      "Endorsements, renewals, and COI issuance",
      "Payments, automation, and reporting",
    ],
    icon: "shield",
    to: buildServiceDetailPath("insurance"),
    aliasIds: ["insurance", "insurance-operations"],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    badge: "Growth",
    subtext:
      "Search, ads, and follow-up that bring people who are ready to enquire.",
    bullets: [
      "SEO and local visibility systems",
      "Conversion funnels and paid acquisition",
      "Marketing and CRM follow-up automation",
    ],
    icon: "chart",
    to: buildServiceDetailPath("digital-marketing"),
    aliasIds: ["digital-marketing"],
  },
  {
    id: "data-engineering",
    title: "Data Engineering",
    badge: "Reports",
    subtext:
      "Bring scattered records into one place the team can report on.",
    bullets: [
      "ETL and ELT pipeline development",
      "Cloud warehousing and integration",
      "Quality, governance, and BI-ready models",
    ],
    icon: "database",
    to: buildServiceDetailPath("data-engineering"),
    aliasIds: ["data-engineering"],
  },
] as const;

export type ServicesOverviewProduct = {
  id: string;
  title: string;
  description: string;
  to: string;
  ctaLabel: string;
};

export const SERVICES_OVERVIEW_PRODUCTS_TITLE = "Live Product Showcases" as const;

export const SERVICES_OVERVIEW_PRODUCTS: readonly ServicesOverviewProduct[] = [
  {
    id: "opsflow-ai",
    title: "OpsFlow AI",
    description: "PDF-to-Excel document extraction for invoices, receipts, and operational PDFs.",
    to: ROUTES.opsFlow,
    ctaLabel: "Open OpsFlow AI",
  },
  {
    id: "trusttap",
    title: "Prooflyn",
    description:
      "NFC & QR-enabled reputation protection platform that converts satisfied customers into public Google reviews while routing grievances privately.",
    to: ROUTES.trustTap,
    ctaLabel: "Open Prooflyn",
  },
  {
    id: "synapse",
    title: "Synapse",
    description: "The company's single source of truth: people, work, money, and named policy on one Person record.",
    to: ROUTES.synapse,
    ctaLabel: "Open Synapse",
  },
  {
    id: "terminal",
    title: "Terminal",
    description: "Candidate screens, hiring scorecards, engineer onboarding, and the curriculum used in delivery.",
    to: ROUTES.terminal,
    ctaLabel: "Open Terminal",
  },
] as const;

export const SERVICES_OVERVIEW_INQUIRY_INTERESTS = [
  "AI Operational Audit (48-Hour Blueprint)",
  "AI & Workflow Systems",
  "Custom Business Platforms",
  "Custom Cloud Enterprise Software / Utilities",
] as const;

export type ServicesOverviewInquiryInterest = (typeof SERVICES_OVERVIEW_INQUIRY_INTERESTS)[number];

export const SERVICES_OVERVIEW_INQUIRY = {
  title: "Request a scoping conversation",
  subtext: "Tell us whether you need a 48-hour look at the work, AI for a repeated task, or a custom platform.",
  nameLabel: "Name",
  namePlaceholder: "Your name",
  emailLabel: "Work Email",
  emailPlaceholder: "name@company.com",
  companyLabel: "Company Name",
  companyPlaceholder: "Company name",
  interestLabel: "What should we scope?",
  detailsLabel: "Project details",
  detailsPlaceholder: "Share the workflow, storefront, or product you want scoped.",
  submitLabel: "Request scoping",
} as const;

export const SERVICES_OVERVIEW_INDUSTRIES_ANCHOR = "industry-solutions" as const;
export const SERVICES_OVERVIEW_INDUSTRIES_TITLE = "Industry-Based Solutions" as const;
export const SERVICES_OVERVIEW_INDUSTRIES_SUBTEXT =
  "The same services, grouped by the industries we work with." as const;

export type ServicesIndustryLink = {
  label: string;
  to: string;
};

export type ServicesIndustry = {
  id: string;
  title: string;
  summary: string;
  links: readonly ServicesIndustryLink[];
};

export const SERVICES_OVERVIEW_INDUSTRIES: readonly ServicesIndustry[] = [
  {
    id: "education",
    title: "Education",
    summary:
      "Campus sites, learner portals, and the workflow tools a school or training team uses every day.",
    links: [
      { label: "Web platforms", to: buildServiceDetailPath("website-development") },
      { label: "Full-stack platforms", to: ROUTES.webApplicationsShort },
    ],
  },
  {
    id: "healthcare",
    title: "Healthcare",
    summary:
      "Service pages, appointment forms, and a clear path from a visit to an enquiry.",
    links: [
      { label: "Digital marketing", to: ROUTES.digitalMarketing },
      { label: "Web platforms", to: buildServiceDetailPath("website-development") },
    ],
  },
  {
    id: "retail",
    title: "Retail",
    summary: "Storefronts, inventory sync, GST invoice pipelines, and campaigns that connect product pages to an enquiry or a purchase.",
    links: [
      { label: "E-commerce", to: buildServiceDetailPath("e-commerce-development") },
      { label: "Digital marketing", to: ROUTES.digitalMarketing },
    ],
  },
  {
    id: "hospitality",
    title: "Hospitality",
    summary: "Guest-review touchpoints such as Prooflyn, plus pages that turn hotel search into a direct booking enquiry.",
    links: [
      { label: "Prooflyn", to: ROUTES.trustTap },
      { label: "Digital marketing", to: ROUTES.digitalMarketing },
    ],
  },
  {
    id: "travel",
    title: "Travel",
    summary: "BrowseMyVacation, a curated platform for travel packages and quote requests.",
    links: [
      { label: "BrowseMyVacation", to: ROUTES.browseMyVacationCaseStudy },
      { label: "Web platforms", to: buildServiceDetailPath("website-development") },
    ],
  },
  {
    id: "other-industries",
    title: "Other industries",
    summary:
      "Insurance operations, reports, WordPress sites, and custom workflow systems.",
    links: [
      { label: "All services", to: `${ROUTES.services}#${SERVICES_OVERVIEW_CAPABILITIES_ANCHOR}` },
      { label: "Contact", to: ROUTES.contact },
    ],
  },
] as const;

export const SERVICES_OVERVIEW_LEGACY_TITLES = [
  "Website Development",
  "Mobile Applications",
  "E-commerce Development",
  "MVP Development",
  "AI Integration",
  "Automation Tools",
] as const;
