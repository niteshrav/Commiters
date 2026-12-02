#!/usr/bin/env node
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SITE_ORIGIN = "https://www.commiters.com";
const SERVICE_SLUGS = [
  "website-development",
  "web-application-development",
  "mobile-app-development",
  "e-commerce-development",
  "ai-integration",
  "mvp-development",
  "automation-tools",
  "wordpress-development",
  "digital-marketing",
  "data-engineering",
  "insurance",
];

const paths = [
  "/",
  "/about",
  "/services",
  ...SERVICE_SLUGS.map((slug) => `/services/${slug}`),
  "/work",
  "/work/commiters",
  "/work/ai-summarizer",
  "/work/neardrop-mvp",
  "/work/multi-role-crm",
  "/work/browse-my-vacation",
  "/work/prospectiq-ai",
  "/work/ecoroute-intelligence",
  "/work/newsora",
  "/work/prooflyn",
  "/products/prooflyn",
  "/products/opsflow",
  "/products/synapse",
  "/products/terminal",
  "/utilities",
  "/services/ai-operational-audit",
  "/services/governed-ai-workflow-systems",
  "/services/spec-driven-full-stack-platforms",
  "/services/workflow-automation",
  "/blog",
  "/contact",
  "/project-readiness-checker",
  "/faq",
  "/testimonials",
  "/join-us",
  "/open-positions",
  "/website-development-udaipur",
  "/whatsapp-automation-udaipur",
  "/privacy-policy",
  "/cookie-policy",
  "/terms",
  "/sitemap",
];

const urls = paths.map((path) => `  <url>\n    <loc>${SITE_ORIGIN}${path}</loc>\n  </url>`).join("\n");
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
writeFileSync(join(root, "public/sitemap.xml"), xml, "utf8");
console.log(`Wrote ${paths.length} URLs to public/sitemap.xml`);
