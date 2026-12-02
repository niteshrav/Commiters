import { describe, expect, it } from "vitest";
import { buildReadinessPdf } from "./projectReadinessPdf";
import {
  answerSummary,
  buildReadinessLeadMessage,
  scoreAssessment,
  validateReadinessContact,
  validateStep,
  type ReadinessAnswers,
} from "./projectReadiness";

const readyAnswers: ReadinessAnswers = {
  buildType: "web-app",
  projectName: "Northstar",
  idea: "A client portal where operations teams review requests, assign owners, and close work without a spreadsheet.",
  problem: "Requests sit in inboxes and nobody can see which ones are blocked.",
  industry: "logistics",
  featuresDefined: "complete",
  mainFeatures: "Request intake, assignment, status updates, and an admin review queue.",
  users: ["customers", "admin", "employees"],
  auth: "yes",
  integrations: ["payments"],
  workflows: "yes",
  designs: "figma",
  branding: ["logo", "colors"],
  projectState: "new",
  stack: "defined",
  assets: ["domain", "hosting", "database"],
  security: "no",
  budget: "under-50",
  startWhen: "flexible",
  launch: "3-6",
  decisionMaker: "yes",
  testTeam: "yes",
};

describe("project readiness scoring", () => {
  it("gives missing answers no points", () => {
    const report = scoreAssessment({});
    expect(report.score).toBe(0);
    expect(report.band.label).toBe("Idea Stage");
    expect(report.gaps.some((gap) => gap.priority === "critical")).toBe(true);
  });

  it("scores a defined brief as development ready without rewarding a larger budget", () => {
    const low = scoreAssessment(readyAnswers);
    const high = scoreAssessment({ ...readyAnswers, budget: "500-plus" });
    expect(low.score).toBeGreaterThanOrEqual(80);
    expect(low.band.label).toBe("Development Ready");
    expect(high.score).toBe(low.score);
    expect(low.categories.map((category) => category.id)).toEqual(["clarity", "functional", "technical", "business"]);
  });

  it("awards partial credit and excludes unknown stack and inapplicable source code", () => {
    const partial = scoreAssessment({
      ...readyAnswers,
      featuresDefined: "partial",
      mainFeatures: "Intake only",
      stack: "undecided",
      projectState: "new",
      assets: [],
    });
    const functional = partial.categories.find((category) => category.id === "functional");
    const technical = partial.categories.find((category) => category.id === "technical");
    expect(functional?.earned).toBeLessThan(30);
    expect(technical?.applicableMax).toBe(21);
    expect(partial.score).toBeLessThan(scoreAssessment(readyAnswers).score);
    expect(partial.gaps.some((gap) => gap.id === "stack" && gap.timing === "discovery")).toBe(true);
  });

  it("requires the current step and explains a payment gap", () => {
    expect(validateStep({}, 0).buildType).toBe("This answer is required.");
    expect(validateStep({ featuresDefined: "undefined" }, 1).mainFeatures).toBeUndefined();
    const report = scoreAssessment({ ...readyAnswers, integrations: ["unsure"] });
    const gap = report.gaps.find((item) => item.id === "integrations");
    expect(gap?.missing).toMatch(/integration/i);
    expect(gap?.why.length).toBeGreaterThan(20);
    expect(gap?.prepare.length).toBeGreaterThan(20);
  });

  it("keeps the enquiry inside the existing lead message limit", () => {
    const report = scoreAssessment(readyAnswers);
    const message = buildReadinessLeadMessage(readyAnswers, report, {
      business: "Northstar Logistics",
      phone: "+91 9024882899",
      website: "https://example.com",
    });
    expect(message.length).toBeLessThanOrEqual(5900);
    expect(message).toContain("Project Readiness Checker");
    expect(message).toContain(String(report.score));
    expect(validateReadinessContact({ name: "", business: "A", email: "a@b.com", phone: "123", website: "" }).name).toBeTruthy();
    const bytes = buildReadinessPdf(report, answerSummary(readyAnswers));
    expect(new TextDecoder().decode(bytes.slice(0, 8))).toBe("%PDF-1.4");
  });

  it("preserves Western European accents and punctuation in PDF text", () => {
    const report = { ...scoreAssessment(readyAnswers), projectName: "Cafe\u0301 (São Paulo) – QA" };
    const pdf = new TextDecoder().decode(buildReadinessPdf(report, []));

    expect(pdf).toContain("/Encoding /WinAnsiEncoding");
    expect(pdf).toContain(String.raw`Project: Caf\351 \(S\343o Paulo\) \226 QA`);
  });
});
