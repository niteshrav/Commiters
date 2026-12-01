import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { AI_SUMMARIZER_CASE_STUDY_COPY } from "./aiSummarizerCaseStudyContent";
import {
  AI_SUMMARIZER_CASE_STUDY_HERO_IMAGE_HEIGHT,
  AI_SUMMARIZER_CASE_STUDY_HERO_IMAGE_WIDTH,
} from "./aiSummarizerCaseStudyHeroImage";
import { AI_SUMMARIZER_CASE_STUDY_DESIGN } from "./aiSummarizerCaseStudyDesign";
import { ROUTES } from "./routes";

const publicRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "public");

describe("aiSummarizerCaseStudyContent", () => {
  it("matches the governed ingestion introduction copy and hero asset", () => {
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.documentTitle).toBe("AI Summarizer Case Study");
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.kicker).toBe("CASE STUDY");
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.title).toBe("Long documents, turned into a short brief");
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.description).toMatch(/checked connection/);
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.tags).toEqual(["Document AI", "MCP", "Google Cloud"]);
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.metadata.timeline.value).toBe("4 Weeks");
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.metadata.industry.value).toBe("Enterprise AI");
    expect(AI_SUMMARIZER_CASE_STUDY_HERO_IMAGE_WIDTH).toBe(1024);
    expect(AI_SUMMARIZER_CASE_STUDY_HERO_IMAGE_HEIGHT).toBe(438);

    for (const assetPath of [
      AI_SUMMARIZER_CASE_STUDY_COPY.heroImage.src,
      AI_SUMMARIZER_CASE_STUDY_COPY.heroImage.srcSet.split(" ")[0],
    ]) {
      const relativePath = assetPath.replace(/^\//, "");
      expect(existsSync(join(publicRoot, relativePath))).toBe(true);
    }
  });

  it("matches the bordered core architecture and tech stack copy", () => {
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.architecture.heading).toBe("How the work is done");
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.architecture.cards.map((card) => card.title)).toEqual([
      "Reading the documents",
      "Kept inside the rules",
      "Fast, and the same shape every time",
    ]);
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.techStack.heading).toBe("Tools behind it");
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.techStack.items).toHaveLength(4);
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.techStack.items.map((item) => item.title)).toEqual([
      "Python 3.11",
      "Checked connection (MCP)",
      "Google Cloud Run / Vertex AI",
      "Pydantic / FastAPI",
    ]);
    expect("documentationLabel" in AI_SUMMARIZER_CASE_STUDY_COPY.techStack).toBe(false);
    expect(AI_SUMMARIZER_CASE_STUDY_DESIGN.colors.sectionHeading).toBe("#111827");
    expect(AI_SUMMARIZER_CASE_STUDY_DESIGN.colors.sectionBody).toBe("#6b7280");
    expect(AI_SUMMARIZER_CASE_STUDY_DESIGN.colors.accentBlue).toBe("#0066ff");
  });

  it("matches the execution strategy copy and pipeline CTA", () => {
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.execution.heading).toBe("How a document moves through");
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.execution.items).toHaveLength(3);
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.execution.items.map((item) => item.title)).toEqual([
      "Read the file in order",
      "Ask only through the allowed connection",
      "Check the answer against the document",
    ]);
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.bottomCta.primaryLabel).toBe("View Full Case Study");
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.bottomCta.title).toBe("Turning documents into trusted intelligence");
    expect(AI_SUMMARIZER_CASE_STUDY_COPY.bottomCta.primaryTo).toBe(ROUTES.aiSolutions);
  });
});
