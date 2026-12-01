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
    expect(AI_SOLUTIONS_HERO.eyebrow).toBe("AI FOR EVERYDAY WORK");
    expect(AI_SOLUTIONS_HERO.headline).toBe("AI & Workflow Systems");
    expect(AI_SOLUTIONS_HERO.subheadline).toBe(
      "We read invoices and office documents and turn repeated back-office work into steps a person can still approve. You are not locked to one AI vendor.",
    );
    expect(AI_SOLUTIONS_CTA_LABEL).toBe("Talk through the workflow");
  });

  it("lists capabilities, architecture pillars, and a pre-selected governed AI form", () => {
    expect(AI_SOLUTIONS_OFFERINGS.map((card) => card.title)).toEqual([
      "Documents in, records out",
      "Field and office, on one path",
      "You are not locked to one vendor",
    ]);
    expect(AI_SOLUTIONS_ARCHITECTURE.map((card) => card.title)).toEqual([
      "A checked link to your data",
      "Two checks before it runs",
      "Only that person's records",
      "A person confirms the important change",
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
