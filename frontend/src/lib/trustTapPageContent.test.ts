import { describe, expect, it } from "vitest";
import { BRAND_HERO_EYEBROW_TEXT } from "./siteBrandChrome";
import { ROUTES } from "./routes";
import {
  TRUSTTAP_BOTTOM_CTA,
  TRUSTTAP_FEATURES,
  TRUSTTAP_HERO,
  TRUSTTAP_HERO_SHOWCASE,
  TRUSTTAP_HOW_IT_WORKS,
  TRUSTTAP_LIVE_URL,
  TRUSTTAP_PORTAL_BANNER,
  TRUSTTAP_SEO,
} from "./trustTapPageContent";

describe("trustTapPageContent", () => {
  it("defines SEO metadata and product route without logistics copy", () => {
    expect(TRUSTTAP_SEO.path).toBe(ROUTES.trustTap);
    expect(TRUSTTAP_SEO.title).toBe("Prooflyn");
    expect(TRUSTTAP_SEO.description).toBe(TRUSTTAP_HERO.tagline);
    expect(TRUSTTAP_SEO.description).not.toMatch(/ground verification|field inspection|logistics/i);
    expect(TRUSTTAP_LIVE_URL).toBe("https://prooflyn.commiters.com/");
  });

  it("references the live-site hero showcase image", () => {
    expect(TRUSTTAP_HERO_SHOWCASE.image.src).toBe("/assets/trusttap/live/prooflyn-hero.jpg");
    expect(TRUSTTAP_HERO_SHOWCASE.image.alt).toMatch(/QR stand, mobile feedback form, and live dashboard/);
  });

  it("uses punchy hero copy and a live portal secondary CTA", () => {
    expect(TRUSTTAP_HERO.kicker).toBe(BRAND_HERO_EYEBROW_TEXT);
    expect(TRUSTTAP_HERO.title).toBe("Every Customer Visit Is an Opportunity to Improve.");
    expect(TRUSTTAP_HERO.tagline).toBe(
      "Collect customer feedback, understand their experience and build a stronger online reputation with one simple QR-powered platform.",
    );
    expect(TRUSTTAP_HERO.primaryLabel).toBe("Get Started With Prooflyn");
    expect(TRUSTTAP_HERO.primaryHref).toBe("https://prooflyn.commiters.com/get-started");
    expect(TRUSTTAP_HERO.secondaryLabel).toBe("Open admin dashboard");
    expect(TRUSTTAP_HERO.secondaryHref).toBe("https://prooflyn.commiters.com/admin");
    expect(TRUSTTAP_HERO.secondaryLabel).not.toMatch(/commiters\.com/i);
    expect(TRUSTTAP_HERO.chips.map((chip) => chip.label)).toEqual([
      "QR code at the counter",
      "Private feedback for the owner",
      "The same Google review option for every customer",
    ]);
  });

  it("lists three merchant pillars and a three-step flow", () => {
    expect(TRUSTTAP_FEATURES.title).toBe("How Prooflyn Helps");
    expect(TRUSTTAP_FEATURES.items.map((item) => item.title)).toEqual([
      "Collect customer feedback easily.",
      "Understand what customers think.",
      "Improve the customer experience.",
    ]);
    expect(TRUSTTAP_FEATURES.items.map((item) => item.body).join(" ")).not.toMatch(/positive taps|5-star/i);

    expect(TRUSTTAP_HOW_IT_WORKS.title).toBe("How It Works");
    expect(TRUSTTAP_HOW_IT_WORKS.steps.map((step) => step.title)).toEqual([
      "Create a business",
      "Print the QR",
      "Collect and improve",
    ]);
  });

  it("defines the portal banner and bottom CTA to the live platform", () => {
    expect(TRUSTTAP_PORTAL_BANNER.title).toBe("The live product is ready to set up.");
    expect(TRUSTTAP_PORTAL_BANNER.subtext).toMatch(/admin dashboard/);
    expect(TRUSTTAP_PORTAL_BANNER.ctaLabel).toBe("Open the Prooflyn site");
    expect(TRUSTTAP_PORTAL_BANNER.href).toBe(TRUSTTAP_LIVE_URL);
    expect(TRUSTTAP_PORTAL_BANNER.ctaLabel).not.toMatch(/commiters\.com/i);

    expect(TRUSTTAP_BOTTOM_CTA.title).toBe("Turn Every Visit Into an Opportunity to Improve.");
    expect(TRUSTTAP_BOTTOM_CTA.subtext).toMatch(/download your QR/);
    expect(TRUSTTAP_BOTTOM_CTA.primaryLabel).toBe("Get Started With Prooflyn");
    expect(TRUSTTAP_BOTTOM_CTA.primaryHref).toBe("https://prooflyn.commiters.com/get-started");
    expect(TRUSTTAP_BOTTOM_CTA.secondaryLabel).toBe("Open admin dashboard");
    expect(TRUSTTAP_BOTTOM_CTA.secondaryHref).toBe("https://prooflyn.commiters.com/admin");
    expect(TRUSTTAP_BOTTOM_CTA.secondaryLabel).not.toMatch(/commiters\.com/i);
  });
});
