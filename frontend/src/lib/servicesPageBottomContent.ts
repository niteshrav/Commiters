import { AI_OPERATIONAL_AUDIT_BOOKING_HREF, ROUTES } from "./routes";

export type ServicesProcessStepTone = "blue" | "green" | "gold" | "purple";

export type ServicesProcessStep = {
  index: string;
  title: string;
  body: string;
  tone: ServicesProcessStepTone;
  href?: string;
};

export const SERVICES_HOW_WE_WORK = {
  kicker: "OUR PROCESS",
  titleLead: "How We ",
  titleAccent: "Work",
  subtext: "A simple, structured process from audit to deployment, built for real-world impact.",
  steps: [
    {
      index: "01",
      title: "AI Operational Audit",
      body: "Look at how the team works and write the plan before we build.",
      tone: "blue",
      href: ROUTES.aiOperationalAudit,
    },
    {
      index: "02",
      title: "Plan the rules and the data",
      body: "Agree what each record looks like, who can ask for it, and how the AI is allowed to connect.",
      tone: "green",
    },
    {
      index: "03",
      title: "Build in short cycles",
      body: "Build and test as we go, instead of waiting until the end.",
      tone: "gold",
    },
    {
      index: "04",
      title: "Launch and hand it over",
      body: "Updates are checked, access is checked, and the team gets a clear handover.",
      tone: "purple",
    },
  ] as const satisfies readonly ServicesProcessStep[],
} as const;

export const SERVICES_BOTTOM_CTA = {
  title: "Ready to start building?",
  subtext:
    "Book a 48-hour AI Operational Audit to map spreadsheet bottlenecks and leave with a working automation prototype.",
  primaryLabel: "Book Operational Audit",
  primaryHref: AI_OPERATIONAL_AUDIT_BOOKING_HREF,
  secondaryLabel: "View Our Stack",
  secondaryHref: ROUTES.about,
} as const;

export const SERVICES_REJECTED_BOTTOM_CTA_SUBTEXT =
  "Connect with us to discuss your project requirements and receive a technical proposal." as const;
