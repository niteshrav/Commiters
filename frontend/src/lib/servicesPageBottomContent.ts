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
  subtext: "A short path from a look at the work, to a plan, to something the team can run.",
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
  title: "Ready to look at the work?",
  subtext:
    "Book a 48-hour look at the repeated work and the spreadsheets, and leave with a written plan.",
  primaryLabel: "Book Operational Audit",
  primaryHref: AI_OPERATIONAL_AUDIT_BOOKING_HREF,
  secondaryLabel: "See How We Work",
  secondaryHref: ROUTES.about,
} as const;

export const SERVICES_REJECTED_BOTTOM_CTA_SUBTEXT =
  "Connect with us to discuss your project requirements and receive a technical proposal." as const;
