import { describe, expect, it } from "vitest";
import { ROUTES } from "./routes";
import {
  WORKFLOW_AUTOMATION_CTA_LABEL,
  WORKFLOW_AUTOMATION_FORM,
  WORKFLOW_AUTOMATION_HERO,
  WORKFLOW_AUTOMATION_PIPELINE,
  WORKFLOW_AUTOMATION_SEO,
  WORKFLOW_AUTOMATION_SOLUTIONS,
} from "./workflowAutomationPageContent";

describe("workflowAutomationPageContent", () => {
  it("defines SEO metadata for the workflow automation page", () => {
    expect(WORKFLOW_AUTOMATION_SEO.path).toBe(ROUTES.workflowAutomation);
    expect(WORKFLOW_AUTOMATION_SEO.path).toBe("/services/workflow-automation");
    expect(WORKFLOW_AUTOMATION_SEO.title).toMatch(/Workflow/i);
    expect(WORKFLOW_AUTOMATION_SEO.description).toMatch(/CRM/i);
  });

  it("uses the business process automation hero copy", () => {
    expect(WORKFLOW_AUTOMATION_HERO.eyebrow).toBe("EVERYDAY OPERATIONS");
    expect(WORKFLOW_AUTOMATION_HERO.headline).toBe("Stop Typing the Same Information Twice.");
    expect(WORKFLOW_AUTOMATION_HERO.subheadline).toBe(
      "We connect your customer records, WhatsApp, email, and accounts so a detail entered once can move to the next step.",
    );
    expect(WORKFLOW_AUTOMATION_CTA_LABEL).toBe("Explore Your Workflow");
  });

  it("lists three solutions, a three-step pipeline, and an audit booking form", () => {
    expect(WORKFLOW_AUTOMATION_SOLUTIONS.map((card) => card.title)).toEqual([
      "Invoices into the accounts",
      "Customer updates that send themselves",
      "Records that match",
    ]);
    expect(WORKFLOW_AUTOMATION_SOLUTIONS[0]?.body).toMatch(/Tally, QuickBooks, or Zoho/i);
    expect(WORKFLOW_AUTOMATION_SOLUTIONS[1]?.body).toMatch(/WhatsApp or email/i);
    expect(WORKFLOW_AUTOMATION_SOLUTIONS[2]?.body).toMatch(/duplicates/i);
    expect(WORKFLOW_AUTOMATION_PIPELINE.map((step) => step.title)).toEqual([
      "An email or a loose document",
      "A checked step in between",
      "Your accounts, CRM, or spreadsheet",
    ]);
    expect(WORKFLOW_AUTOMATION_FORM.title).toMatch(/AI Operational Audit/i);
    expect(WORKFLOW_AUTOMATION_FORM.auditTo).toBe(ROUTES.aiOperationalAudit);
    expect(WORKFLOW_AUTOMATION_FORM.serviceNeeded).toBe("AI & Workflow Diagnostic (₹4,999 / $499)");
  });
});
