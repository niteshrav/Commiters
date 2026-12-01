import { describe, expect, it } from "vitest";
import { COMMITERS_CASE_STUDY_COPY } from "./commitersCaseStudyContent";
import { AI_OPERATIONAL_AUDIT_BOOKING_HREF, OPSFLOW_HERO_PAGE_HREF } from "./routes";

describe("commitersCaseStudyContent", () => {
  it("matches the spec-driven cloud platform case study copy", () => {
    expect(COMMITERS_CASE_STUDY_COPY.kicker).toBe("TECHNICAL CASE STUDY");
    expect(COMMITERS_CASE_STUDY_COPY.title).toBe("Commiters.com — the public website");
    expect(COMMITERS_CASE_STUDY_COPY.subtitle).toMatch(/fast public website/i);
    expect(COMMITERS_CASE_STUDY_COPY.overview.heading).toBe("Project Overview");
    expect(COMMITERS_CASE_STUDY_COPY.coreStack.heading).toBe("CORE STACK");
    expect(COMMITERS_CASE_STUDY_COPY.coreStack.items.map((item) => item.title)).toEqual([
      "React 18",
      "Vite / Next.js",
      "PostgreSQL with RLS",
      "Tailwind CSS",
    ]);
    expect(COMMITERS_CASE_STUDY_COPY.architecture.heading).toBe("Technical Architecture");
    expect(COMMITERS_CASE_STUDY_COPY.architecture.kicker).toBe("TECHNICAL ARCHITECTURE");
    expect(COMMITERS_CASE_STUDY_COPY.architecture.sections).toHaveLength(3);
    expect(COMMITERS_CASE_STUDY_COPY.architecture.sections.map((section) => section.title)).toEqual([
      "Frontend Engineering",
      "Cloud Architecture",
      "Security & Governance",
    ]);
    expect(COMMITERS_CASE_STUDY_COPY.architecture.sections[0].body).toBe(
      "Reusable pieces of the interface, styled with Tailwind CSS and delivered with Vite and Next.js.",
    );
    expect(COMMITERS_CASE_STUDY_COPY.architecture.sections[1].body).toBe(
      "Records are checked as they are saved in PostgreSQL, and each person only sees what they are allowed to see.",
    );
    expect(COMMITERS_CASE_STUDY_COPY.architecture.sections[2].body).toBe(
      "It follows the Commiters standard: people and software only reach what they are allowed to reach.",
    );
    expect("heroImage" in COMMITERS_CASE_STUDY_COPY).toBe(false);
    expect(COMMITERS_CASE_STUDY_COPY.features).toHaveLength(3);
    expect(COMMITERS_CASE_STUDY_COPY.bottomCta.primaryLabel).toBe("Book Operational Audit");
    expect(COMMITERS_CASE_STUDY_COPY.bottomCta.secondaryLabel).toBe("Try OpsFlow AI");
  });

  it("wires CTAs to the operational audit and AI products", () => {
    expect(COMMITERS_CASE_STUDY_COPY.bottomCta.primaryTo).toBe(AI_OPERATIONAL_AUDIT_BOOKING_HREF);
    expect(COMMITERS_CASE_STUDY_COPY.bottomCta.secondaryTo).toBe(OPSFLOW_HERO_PAGE_HREF);
  });
});
