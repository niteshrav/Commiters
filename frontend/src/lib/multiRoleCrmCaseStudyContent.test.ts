import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { MULTI_ROLE_CRM_CASE_STUDY_COPY, MULTI_ROLE_CRM_LIVE_URL } from "./multiRoleCrmCaseStudyContent";
import {
  MULTI_ROLE_CRM_CASE_STUDY_HERO_IMAGE_HEIGHT,
  MULTI_ROLE_CRM_CASE_STUDY_HERO_IMAGE_WIDTH,
} from "./multiRoleCrmCaseStudyHeroImage";
import { ROUTES } from "./routes";

const publicRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "public");

describe("multiRoleCrmCaseStudyContent", () => {
  it("matches the governed B2B portal intro copy and hero asset", () => {
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.kicker).toBe("CASE STUDY: ENTERPRISE AI");
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.titleLead).toBe("AI-Powered");
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.titleAccent).toBe("Multi-Role CRM");
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.subheadline).toBe("Intelligent Operations with RAG & LLMs.");
    expect(MULTI_ROLE_CRM_LIVE_URL).toBe("https://customer-service-agent-peach.vercel.app/");
    expect("title" in MULTI_ROLE_CRM_CASE_STUDY_COPY).toBe(false);
    expect("heroActions" in MULTI_ROLE_CRM_CASE_STUDY_COPY).toBe(false);
    expect(MULTI_ROLE_CRM_CASE_STUDY_HERO_IMAGE_WIDTH).toBe(512);
    expect(MULTI_ROLE_CRM_CASE_STUDY_HERO_IMAGE_HEIGHT).toBe(503);

    for (const assetPath of [
      MULTI_ROLE_CRM_CASE_STUDY_COPY.heroImage.src,
      MULTI_ROLE_CRM_CASE_STUDY_COPY.heroImage.srcSet.split(" ")[0],
    ]) {
      const relativePath = assetPath.replace(/^\//, "");
      expect(existsSync(join(publicRoot, relativePath))).toBe(true);
    }
  });

  it("matches the vision and tech stack mosaic copy", () => {
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.vision.heading).toBe("The Vision");
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.vision.body).toMatch(/only their own records/i);
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.vision.body).toMatch(/answers from those records/i);
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.techStack.heading).toBe("TECH STACK");
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.techStack.items).toHaveLength(4);
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.techStack.items.map((item) => item.alt)).toEqual([
      "React",
      "PostgreSQL",
      "Node.js",
      "Checked AI connection",
    ]);
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.techStack.items.map((item) => item.role)).toEqual([
      "Frontend",
      "Storage",
      "Runtime",
      "Generative AI",
    ]);
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.techStack.items.filter((item) => item.layout === "wide")).toHaveLength(2);
  });

  it("matches the architectural excellence feature grid copy", () => {
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.architecture.heading).toBe("Architectural Excellence");
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.architecture.description).toMatch(/allowed to reach/i);
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.architecture.indicators.map((item) => item.icon)).toEqual([
      "shield",
      "gauge",
    ]);
    expect("features" in MULTI_ROLE_CRM_CASE_STUDY_COPY).toBe(false);
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.architecture.features).toHaveLength(4);
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.architecture.features.map((item) => item.title)).toEqual([
      "Each role sees only their records",
      "Answers from your own records",
      "Updates show up as they happen",
      "Smart Analytics",
    ]);
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.bottomCta.primaryLabel).toBe("View Full Case Study");
    expect("socialProof" in MULTI_ROLE_CRM_CASE_STUDY_COPY.bottomCta).toBe(false);
  });

  it("wires the bottom CTA to spec-driven platforms", () => {
    expect(MULTI_ROLE_CRM_CASE_STUDY_COPY.bottomCta.primaryTo).toBe(ROUTES.webApplications);
  });
});
