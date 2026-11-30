import type { TechLogoDef } from "./homeTechStack";

export type WorkCaseStudyImage = {
  src: string;
  srcSet?: string;
  alt: string;
  caption?: string;
  title?: string;
  body?: string;
};

export type WorkCaseStudyCard = {
  id: string;
  title: string;
  body: string;
};

export type WorkCaseStudyFact = {
  label: string;
  value: string;
};

export type WorkCaseStudyStackItem = {
  id: string;
  group: string;
  title: string;
  body?: string;
  logo?: TechLogoDef;
};

export type WorkCaseStudyCta =
  | { kind: "internal"; label: string; to: string }
  | { kind: "external"; label: string; href: string };

export type WorkCaseStudyBlock<T> = {
  kicker: string;
  title: string;
  lead: string;
  items: T;
};

export type WorkCaseStudy = {
  id: string;
  route: string;
  pageTestId: string;
  pageClass: string;
  extraPageClass?: string;
  name: string;
  kicker: string;
  headline: string;
  lead: string;
  heroImage?: WorkCaseStudyImage;
  finalCta?: {
    title: string;
    body: string;
    primaryLabel: string;
    primaryTo: string;
  };
  exploreCta: WorkCaseStudyCta;
  discussCta: WorkCaseStudyCta;
  liveDemo?: WorkCaseStudyCta;
  heroFacts: readonly WorkCaseStudyFact[];
  overview: WorkCaseStudyBlock<readonly WorkCaseStudyFact[]>;
  problem: WorkCaseStudyBlock<readonly WorkCaseStudyCard[]>;
  solution: WorkCaseStudyBlock<readonly WorkCaseStudyCard[]>;
  usp: WorkCaseStudyBlock<readonly WorkCaseStudyCard[]>;
  journey: WorkCaseStudyBlock<readonly WorkCaseStudyImage[]>;
  details: WorkCaseStudyBlock<readonly WorkCaseStudyCard[]>;
  flow: WorkCaseStudyBlock<readonly WorkCaseStudyCard[]>;
  stack: WorkCaseStudyBlock<readonly WorkCaseStudyStackItem[]> & { note?: string };
  outcome: WorkCaseStudyBlock<readonly WorkCaseStudyCard[]>;
  relatedIds: readonly string[];
};

export const WORK_CASE_STUDY_SECTIONS = {
  overview: { kicker: "01 / Overview", title: "Project overview" },
  problem: { kicker: "02 / Challenge", title: "The problem worth solving" },
  solution: { kicker: "03 / Solution", title: "Solution" },
  usp: { kicker: "04 / USP", title: "USP of the project" },
  journey: { kicker: "05 / Product", title: "Product in view" },
  details: { kicker: "06 / Capabilities", title: "What we built" },
  flow: { kicker: "07 / Journey", title: "How it works" },
  stack: { kicker: "08 / Engineering", title: "Engineering behind the experience" },
  outcome: { kicker: "09 / Impact", title: "The impact we created" },
  live: { kicker: "Live demo", title: "Live demo" },
} as const;

export const WORK_CASE_STUDY_FINAL_CTA = {
  title: "Ready to build what's next?",
  body: "Let's turn your next big idea into a meaningful digital experience.",
  primaryLabel: "Start a project",
  secondaryLabel: "View the portfolio",
} as const;
