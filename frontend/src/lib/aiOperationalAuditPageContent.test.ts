import { describe, expect, it } from "vitest";
import { BUDGET_RANGE_OPTIONS } from "./budgetRanges";
import { AI_OPERATIONAL_AUDIT_BOOKING_ANCHOR, AI_OPERATIONAL_AUDIT_BOOKING_HREF, ROUTES } from "./routes";
import {
  AI_OPERATIONAL_AUDIT_CTA_LABEL,
  AI_OPERATIONAL_AUDIT_DIAGNOSE,
  AI_OPERATIONAL_AUDIT_DIAGNOSE_TITLE,
  AI_OPERATIONAL_AUDIT_FORM,
  AI_OPERATIONAL_AUDIT_GOVERNANCE,
  AI_OPERATIONAL_AUDIT_HERO,
  AI_OPERATIONAL_AUDIT_PRICING,
  AI_OPERATIONAL_AUDIT_PROCESS,
  AI_OPERATIONAL_AUDIT_PROCESS_TITLE,
  AI_OPERATIONAL_AUDIT_SEO,
} from "./aiOperationalAuditPageContent";

describe("aiOperationalAuditPageContent", () => {
  it("defines SEO metadata for the diagnostic landing page", () => {
    expect(AI_OPERATIONAL_AUDIT_SEO.path).toBe(ROUTES.aiOperationalAudit);
    expect(AI_OPERATIONAL_AUDIT_SEO.path).toBe("/services/ai-operational-audit");
    expect(AI_OPERATIONAL_AUDIT_SEO.title).toMatch(/AI Operational Audit/i);
    expect(AI_OPERATIONAL_AUDIT_SEO.description).toMatch(/48 hours/i);
    expect(AI_OPERATIONAL_AUDIT_SEO.description).toMatch(/credited/i);
  });

  it("uses the low-risk discovery hero and 48-hour diagnostic value proposition", () => {
    expect(AI_OPERATIONAL_AUDIT_HERO.eyebrow).toBe("A SHORT LOOK AT THE WORK");
    expect(AI_OPERATIONAL_AUDIT_HERO.headline).toBe("See Where the Team Loses Time.");
    expect(AI_OPERATIONAL_AUDIT_HERO.subheadline).toBe(
      "In 48 hours we look at the repeated work, the spreadsheets, and the tools you already use, and leave a written plan. The fee is credited toward the build if you continue with us.",
    );
    expect(AI_OPERATIONAL_AUDIT_CTA_LABEL).toBe("Book an Operational Audit");
  });

  it("publishes a dual-market deductible pricing card", () => {
    expect(AI_OPERATIONAL_AUDIT_PRICING.title).toBe("A fixed-price look at the work");
    expect(AI_OPERATIONAL_AUDIT_PRICING.indiaLabel).toBe("India");
    expect(AI_OPERATIONAL_AUDIT_PRICING.indiaPrice).toBe("₹4,999");
    expect(AI_OPERATIONAL_AUDIT_PRICING.internationalLabel).toBe("International");
    expect(AI_OPERATIONAL_AUDIT_PRICING.internationalPrice).toBe("$499");
    expect(AI_OPERATIONAL_AUDIT_PRICING.badge).toBe(
      "100% DEDUCTIBLE — Credited directly toward your full build",
    );
    expect(AI_OPERATIONAL_AUDIT_PRICING.features).toEqual([
      "48-hour look at where time and data get stuck",
      "A written plan of how the software should work",
      "Which tools fit, where access is too open, and what is worth doing first",
      "100% Credit Guarantee: ₹4,999 / $499 credited toward implementation when you build with us.",
    ]);
  });

  it("lists three diagnose cards and a 48-hour deliverable timeline", () => {
    expect(AI_OPERATIONAL_AUDIT_DIAGNOSE_TITLE).toBe("What we look at");
    expect(AI_OPERATIONAL_AUDIT_DIAGNOSE.map((card) => ({ title: card.title, body: card.body }))).toEqual([
      {
        title: "Spreadsheets and re-typing",
        body: "Where the same invoice or record is typed again.",
      },
      {
        title: "Where company data is too open",
        body: "Where sensitive records can reach an AI tool nobody is watching.",
      },
      {
        title: "What is worth doing first",
        body: "A plain comparison of cost and benefit before any build starts.",
      },
    ]);
    expect(AI_OPERATIONAL_AUDIT_PROCESS_TITLE).toBe("What you leave with");
    expect(AI_OPERATIONAL_AUDIT_PROCESS.map((step) => ({ week: step.week, title: step.title, body: step.body }))).toEqual([
      {
        week: "Days 1–2",
        title: "48 hours with the current work",
        body: "We look at where time is lost, which tools are in use, and where information stops.",
      },
      {
        week: "Days 3–5",
        title: "A working sample and a written plan",
        body: "How it should work, which tools fit, and a clear list of what the build includes.",
      },
      {
        week: "Days 6+",
        title: "The build, with the fee credited",
        body: "If you continue with us, the full diagnostic fee is applied to the build.",
      },
    ]);
  });

  it("pins audit recommendations to The Commiters Way governance banner", () => {
    expect(AI_OPERATIONAL_AUDIT_GOVERNANCE.title).toBe("The Commiters Way");
    expect(AI_OPERATIONAL_AUDIT_GOVERNANCE.body).toBe(
      "Every recommendation follows the Commiters way: people and software only reach what they are allowed to reach, two checks before an important action, and a person confirms the change before it is saved.",
    );
  });

  it("hardcodes the deductible diagnostic scope on the booking form", () => {
    expect(AI_OPERATIONAL_AUDIT_FORM.title).toBe("Book the 48-hour look");
    expect(AI_OPERATIONAL_AUDIT_BOOKING_HREF).toBe(
      `${ROUTES.aiOperationalAudit}#${AI_OPERATIONAL_AUDIT_BOOKING_ANCHOR}`,
    );
    expect(AI_OPERATIONAL_AUDIT_FORM.nameLabel).toBe("Name");
    expect(AI_OPERATIONAL_AUDIT_FORM.emailLabel).toBe("Work Email");
    expect(AI_OPERATIONAL_AUDIT_FORM.companyLabel).toBe("Company Name");
    expect(AI_OPERATIONAL_AUDIT_FORM.bottleneckLabel).toBe("Where does time go today?");
    expect(AI_OPERATIONAL_AUDIT_FORM.scopeLabel).toBe("What should we scope?");
    expect(AI_OPERATIONAL_AUDIT_FORM.scopeOptions).toEqual(["AI & Workflow Diagnostic (₹4,999 / $499)"]);
    expect(AI_OPERATIONAL_AUDIT_FORM.serviceNeeded).toBe("AI & Workflow Diagnostic (₹4,999 / $499)");
    expect(AI_OPERATIONAL_AUDIT_FORM.submitLabel).toBe("Request AI Diagnostic (₹4,999 / $499)");
    expect(AI_OPERATIONAL_AUDIT_FORM.budgetRange).toBe("₹4,999 / $499");
    expect(AI_OPERATIONAL_AUDIT_FORM.timeline).toBe("48-hour diagnostic");
    expect(BUDGET_RANGE_OPTIONS).toContain(AI_OPERATIONAL_AUDIT_FORM.budgetRange);
  });
});
