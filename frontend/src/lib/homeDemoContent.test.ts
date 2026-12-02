import { describe, expect, it } from "vitest";
import { HOME_LEAD_MAGNET_FORM_ID } from "./homeLeadMagnetContent";
import { HOME_DEMO_COPY } from "./homeDemoContent";
import { ROUTES } from "./routes";
import { buildServiceDetailPath } from "./services";
import { EMPTY_PLANNER_STATE, answerLabels, focusText, resetForType, stepValid } from "./homePlanner";

describe("homeDemoContent", () => {
  it("keeps demo hero CTAs on in-page sections and production service routes", () => {
    expect(HOME_DEMO_COPY.hero.title).toBe("Software for the work you run.");
    expect(HOME_DEMO_COPY.hero.primaryCta).toBe("Start a Project");
    expect(HOME_DEMO_COPY.hero.primaryHref).toBe(ROUTES.projectReadiness);
    expect(HOME_DEMO_COPY.hero.secondaryHref).toBe("#work");
    expect(HOME_DEMO_COPY.servicesCarousel.items).toHaveLength(10);
    expect(HOME_DEMO_COPY.servicesCarousel.items[0].to).toBe(buildServiceDetailPath("website-development"));
    expect(HOME_DEMO_COPY.servicesCarousel.items.map((item) => item.title)).toEqual([
      "Websites & E-commerce",
      "Custom Software & SaaS",
      "AI & Automation",
      "Cloud & DevOps",
      "Mobile Applications",
      "Enterprise & Business Solutions",
      "WordPress Development",
      "Insurance",
      "Digital Marketing",
      "Data Engineering",
    ]);
    expect(HOME_DEMO_COPY.cta.to).toBe(ROUTES.contact);
    expect(HOME_DEMO_COPY.finder.legacyId).toBe(HOME_LEAD_MAGNET_FORM_ID);
  });

  it("shows BrowseMyVacation, OpsFlow AI, and Prooflyn from the Work portfolio", () => {
    expect(HOME_DEMO_COPY.work.items.map((item) => item.title)).toEqual([
      "BrowseMyVacation",
      "OpsFlow AI",
      "Prooflyn",
    ]);
    expect(HOME_DEMO_COPY.work.items.map((item) => item.to)).toEqual([
      ROUTES.browseMyVacationCaseStudy,
      ROUTES.opsFlow,
      ROUTES.prooflynCaseStudy,
    ]);
    expect(HOME_DEMO_COPY.work.allWorkTo).toBe(ROUTES.caseStudies);
    expect(HOME_DEMO_COPY.products.items.map((item) => item.title)).toEqual(["Synapse", "Terminal"]);
    expect(HOME_DEMO_COPY.products.items.map((item) => item.to)).toEqual([ROUTES.synapse, ROUTES.terminal]);
  });
});

describe("homePlanner", () => {
  it("requires a project type before continuing from step 0", () => {
    expect(stepValid(EMPTY_PLANNER_STATE, 0)).toBe(false);
    const withType = resetForType(EMPTY_PLANNER_STATE, "software");
    expect(stepValid(withType, 0)).toBe(true);
    expect(focusText(withType)).toContain("custom application");
  });

  it("lets project details stay blank and keeps a custom answer", () => {
    const details = resetForType({ ...EMPTY_PLANNER_STATE, step: 1 }, "ai");
    expect(stepValid(details, 1)).toBe(true);
    expect(stepValid({ ...details, step: 3 }, 3)).toBe(true);
    expect(answerLabels(details)).toEqual([]);
    expect(answerLabels({ ...details, answers: { a1: "custom:Inbox reviews" } })).toEqual([
      { question: "Where is the repetitive work?", answer: "Inbox reviews" },
    ]);
  });
});
