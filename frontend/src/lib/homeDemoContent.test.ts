import { describe, expect, it } from "vitest";
import { HOME_LEAD_MAGNET_FORM_ID } from "./homeLeadMagnetContent";
import { HOME_DEMO_COPY } from "./homeDemoContent";
import { ROUTES } from "./routes";
import { buildServiceDetailPath } from "./services";
import { EMPTY_PLANNER_STATE, answerLabels, focusText, resetForType, stepValid } from "./homePlanner";

describe("homeDemoContent", () => {
  it("leads with a business conversation and six existing service routes", () => {
    expect(HOME_DEMO_COPY.hero.title).toBe(
      "Your Business Has Goals. We Build the Solutions to Move Them Forward.",
    );
    expect(HOME_DEMO_COPY.hero.primaryCta).toBe("Let's Discuss Your Business");
    expect(HOME_DEMO_COPY.hero.primaryHref).toBe(ROUTES.contact);
    expect(HOME_DEMO_COPY.hero.secondaryCta).toBe("Explore What We Do");
    expect(HOME_DEMO_COPY.hero.secondaryHref).toBe("#solutions");
    expect(HOME_DEMO_COPY.solutions.items).toHaveLength(6);
    expect(HOME_DEMO_COPY.solutions.items.map((item) => item.to)).toEqual([
      ROUTES.aiSolutions,
      buildServiceDetailPath("web-application-development"),
      ROUTES.webApplications,
      ROUTES.workflowAutomation,
      buildServiceDetailPath("data-engineering"),
      buildServiceDetailPath("website-development"),
    ]);
    expect(HOME_DEMO_COPY.cta.to).toBe(ROUTES.contact);
    expect(HOME_DEMO_COPY.cta.secondaryTo).toBe(ROUTES.services);
    expect(HOME_DEMO_COPY.cta.legacyId).toBe(HOME_LEAD_MAGNET_FORM_ID);
  });

  it("shows six real projects with their existing pages", () => {
    expect(HOME_DEMO_COPY.work.items.map((item) => item.title)).toEqual([
      "Browse My Vacations",
      "Prooflyn",
      "Synapse",
      "ProspectIQ AI",
      "NEWSORA",
      "NearDrop",
    ]);
    expect(HOME_DEMO_COPY.work.items.map((item) => item.to)).toEqual([
      ROUTES.browseMyVacationCaseStudy,
      ROUTES.prooflynCaseStudy,
      ROUTES.synapse,
      ROUTES.prospectIqCaseStudy,
      ROUTES.newsoraCaseStudy,
      ROUTES.neardropCaseStudy,
    ]);
    expect(HOME_DEMO_COPY.work.allWorkCta).toBe("Explore All Projects");
    expect(HOME_DEMO_COPY.work.allWorkTo).toBe(ROUTES.caseStudies);
    expect(HOME_DEMO_COPY.work.items.every((item) => item.cta === "View Case Study")).toBe(true);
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
