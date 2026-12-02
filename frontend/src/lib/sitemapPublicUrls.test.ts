import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { buildSitemapPublicPaths } from "./sitemapPublicUrls";
import { SITE_ORIGIN } from "../hooks/usePageSeo";

const publicRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "public");

describe("sitemapPublicUrls", () => {
  it("lists every indexable marketing route", () => {
    const paths = buildSitemapPublicPaths();
    expect(paths).toContain("/products/prooflyn");
    expect(paths).toContain("/work/prooflyn");
    expect(paths).not.toContain("/products/trusttap");
    expect(paths).toContain("/products/opsflow");
    expect(paths).toContain("/privacy-policy");
    for (const alias of [
      "/opsflow-ai",
      "/opsflow",
      "/prooflyn",
      "/privacy",
      "/products/trusttap",
      "/trusttap",
    ]) {
      expect(paths).not.toContain(alias);
    }
    expect(paths).toContain("/products/synapse");
    expect(paths).toContain("/products/terminal");
    expect(paths).toContain("/services/ai-operational-audit");
    expect(paths).toContain("/services/governed-ai-workflow-systems");
    expect(paths).toContain("/services/spec-driven-full-stack-platforms");
    expect(paths).toContain("/work/prospectiq-ai");
    expect(paths).toContain("/work/ecoroute-intelligence");
    expect(paths).toContain("/utilities");
    expect(paths).not.toContain("/services/ai-pipeline-engineering");
    expect(paths).not.toContain("/services/b2b-web-applications");
    expect(paths).not.toContain("/services/ai-solutions");
    expect(paths).not.toContain("/services/web-applications");
    expect(paths).toContain("/services/workflow-automation");
    expect(paths).toContain("/faq");
    expect(paths).toContain("/cookie-policy");
    expect(paths).not.toContain("/thank-you");
    expect(paths).not.toContain("/404");
  });

  it("matches public/sitemap.xml loc entries", () => {
    const paths = buildSitemapPublicPaths();
    const xml = readFileSync(join(publicRoot, "sitemap.xml"), "utf8");
    for (const path of paths) {
      expect(xml).toContain(`<loc>${SITE_ORIGIN}${path}</loc>`);
    }
    for (const alias of [
      "/opsflow-ai",
      "/opsflow",
      "/prooflyn",
      "/privacy",
      "/products/trusttap",
      "/trusttap",
    ]) {
      expect(xml).not.toContain(`<loc>${SITE_ORIGIN}${alias}</loc>`);
    }
  });
});
