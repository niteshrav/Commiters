import { describe, expect, it } from "vitest";
import { ROUTES } from "./routes";
import {
  WEB_APPLICATIONS_CTA_LABEL,
  WEB_APPLICATIONS_CAPABILITIES,
  WEB_APPLICATIONS_FORM,
  WEB_APPLICATIONS_HERO,
  WEB_APPLICATIONS_SEO,
  WEB_APPLICATIONS_STACK,
} from "./webApplicationsPageContent";

describe("webApplicationsPageContent", () => {
  it("defines SEO metadata for the spec-driven platform page", () => {
    expect(WEB_APPLICATIONS_SEO.path).toBe(ROUTES.webApplications);
    expect(WEB_APPLICATIONS_SEO.path).toBe("/services/spec-driven-full-stack-platforms");
    expect(WEB_APPLICATIONS_SEO.title).toMatch(/Custom Business Platforms/i);
    expect(WEB_APPLICATIONS_SEO.description).toMatch(/Vite, React, Express, and MongoDB/i);
  });

  it("uses the enterprise web engineering hero copy", () => {
    expect(WEB_APPLICATIONS_HERO.eyebrow).toBe("SOFTWARE YOUR TEAM USES");
    expect(WEB_APPLICATIONS_HERO.headline).toBe("Software That Matches How You Already Work.");
    expect(WEB_APPLICATIONS_HERO.subheadline).toBe(
      "Portals, client areas, and everyday tools, agreed in a written plan before we build. People only see the records they are allowed to see.",
    );
    expect(WEB_APPLICATIONS_CTA_LABEL).toBe("Discuss Your Business Needs");
  });

  it("lists spec-driven capabilities, stack badges, and a pre-selected platform form", () => {
    expect(WEB_APPLICATIONS_CAPABILITIES.map((card) => card.title)).toEqual([
      "Portals for your team and your clients",
      "Screens written down before they are built",
      "Each person sees only their records",
      "Unsafe updates do not go live",
    ]);
    expect(WEB_APPLICATIONS_CAPABILITIES.every((card) => card.body.trim().length > 24)).toBe(true);
    expect(WEB_APPLICATIONS_STACK.map((item) => item.label)).toEqual([
      "React",
      "Vite",
      "Tailwind CSS",
      "Express",
      "Node.js",
      "MongoDB/PostgreSQL",
      "Checked AI connections",
    ]);
    expect(WEB_APPLICATIONS_FORM.scopeLabel).toBe("What should we scope?");
    expect(WEB_APPLICATIONS_FORM.title).toBe("Request a project estimate");
    expect(WEB_APPLICATIONS_FORM.submitLabel).toBe(WEB_APPLICATIONS_CTA_LABEL);
    expect(WEB_APPLICATIONS_FORM.serviceNeeded).toBe("Custom Business Platforms");
    expect(WEB_APPLICATIONS_FORM.timeline).toBe("To be scoped");
  });
});
