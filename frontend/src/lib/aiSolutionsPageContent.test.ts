import { describe, expect, it } from "vitest";
import { ROUTES } from "./routes";
import {
  AI_SOLUTIONS_ARCHITECTURE,
  AI_SOLUTIONS_CTA_LABEL,
  AI_SOLUTIONS_FORM,
  AI_SOLUTIONS_HERO,
  AI_SOLUTIONS_OFFERINGS,
  AI_SOLUTIONS_SEO,
  AI_SOLUTIONS_STACK,
} from "./aiSolutionsPageContent";

describe("aiSolutionsPageContent", () => {
  it("defines SEO metadata for the governed AI workflow page", () => {
    expect(AI_SOLUTIONS_SEO.path).toBe(ROUTES.aiSolutions);
    expect(AI_SOLUTIONS_SEO.path).toBe("/services/governed-ai-workflow-systems");
    expect(AI_SOLUTIONS_SEO.title).toMatch(/AI & Workflow Systems/i);
    expect(AI_SOLUTIONS_SEO.description).toMatch(/not locked to one AI vendor/i);
  });

  it("uses the custom AI engineering hero copy", () => {
    expect(AI_SOLUTIONS_HERO.eyebrow).toBe("AI FOR EVERYDAY BUSINESS");
    expect(AI_SOLUTIONS_HERO.headline).toBe("Make Everyday Business Work Simpler.");
    expect(AI_SOLUTIONS_HERO.subheadline).toBe(
      "We help businesses reduce repetitive work, process documents faster and connect everyday tasks using practical AI and automation.",
    );
    expect(AI_SOLUTIONS_CTA_LABEL).toBe("Explore Your Workflow");
  });

  it("lists capabilities, architecture pillars, and a pre-selected governed AI form", () => {
    expect(AI_SOLUTIONS_OFFERINGS.map((card) => card.title)).toEqual([
      "Invoice Processing",
      "Document Management",
      "Approval Workflows",
      "Daily Task Automation",
    ]);
    expect(AI_SOLUTIONS_ARCHITECTURE.map((card) => card.title)).toEqual([
      "Human review requirements",
      "Access controls",
      "AI provider flexibility",
      "Cloud deployment options",
    ]);
    expect(AI_SOLUTIONS_STACK.map((item) => item.label)).toEqual([
      "Gemini",
      "Claude",
      "Node.js",
      "Python",
      "Google Cloud Run",
    ]);
    expect(AI_SOLUTIONS_FORM.scopeLabel).toBe("What should we scope?");
    expect(AI_SOLUTIONS_FORM.submitLabel).toBe(AI_SOLUTIONS_CTA_LABEL);
    expect(AI_SOLUTIONS_FORM.serviceNeeded).toBe("AI & Workflow Systems");
    expect(AI_SOLUTIONS_FORM.timeline).toBe("To be scoped");
  });
});
