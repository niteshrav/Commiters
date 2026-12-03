import type { ServicePricingModel, ServiceTimelineEntry } from "./types";

/** Lean delivery steps shown on every service detail page. */
export const SERVICE_PROCESS_STEPS = [
  "Understand the work",
  "Design the screens",
  "Build it",
  "Test it with you",
  "Hand it over",
] as const;

export const SERVICE_DEFAULT_TIMELINE: ServiceTimelineEntry[] = [
  { label: "Basic Website", duration: "1–2 Weeks" },
  { label: "Business Website", duration: "2–4 Weeks" },
  { label: "Custom Web Application", duration: "1–3 Months" },
  { label: "Enterprise Solution", duration: "3–6 Months" },
];

export const SERVICE_DEFAULT_PRICING: ServicePricingModel[] = [
  {
    title: "Fixed cost",
    description: "An agreed price for an agreed piece of work, paid as each stage is finished.",
    bestFor: "A first product version, a company website, or a defined release",
  },
  {
    title: "Hourly",
    description: "Time-based help for a review, a small improvement, or advice.",
    bestFor: "Advice, connecting two tools, and changes that are still being shaped",
  },
  {
    title: "Dedicated team",
    description: "People who stay with the product and share the work with your team.",
    bestFor: "A product that will keep growing after the first release",
  },
];
