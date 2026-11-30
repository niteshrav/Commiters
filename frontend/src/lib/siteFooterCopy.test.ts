import { describe, expect, it } from "vitest";
import { resolveFooter } from "./cms/mappers";
import { ROUTES } from "./routes";
import {
  SITE_FOOTER_BOTTOM_LEGAL_LINK_LABELS,
  SITE_FOOTER_COMPANY_NAV_LINK_LABELS,
  SITE_FOOTER_CONNECT_LINKS,
  SITE_FOOTER_COPY,
  SITE_FOOTER_ENGINEERING_NAV_LINK_LABELS,
  SITE_FOOTER_FLAGSHIP_NAV_LINK_LABELS,
  SITE_FOOTER_MAX_LINKS_PER_COLUMN,
  SITE_FOOTER_SOCIAL_LINK_LABELS,
  SITE_FOOTER_TAGLINE,
  resolveSiteFooterNavColumns,
} from "./siteFooterCopy";
import { SITE_FACEBOOK_URL, SITE_GITHUB_URL, SITE_INSTAGRAM_URL, SITE_LINKEDIN_URL, SITE_YOUTUBE_URL } from "./siteLinks";

describe("siteFooterCopy", () => {
  it("matches the brand tagline and legal copyright line", () => {
    expect(SITE_FOOTER_COPY.brandTagline).toBe(SITE_FOOTER_TAGLINE);
    expect(SITE_FOOTER_COPY.brandTagline).toBe("Enterprise AI & Cloud Systems");
    expect(SITE_FOOTER_COPY.brandSubtext).toBe(
      "Spec-driven AI, governed pipelines, and cloud systems built for production.",
    );
    expect(SITE_FOOTER_COPY.copyrightLine1).toBe("© 2026 Commiters Softwares. All rights reserved.");
  });

  it("lists three footer navigation columns for flagship AI, engineering, and company", () => {
    expect(SITE_FOOTER_COPY.navColumns.map((column) => column.heading)).toEqual([
      "Flagship Solutions & Products",
      "Full-Lifecycle Engineering Services",
      "Company",
    ]);
    expect(SITE_FOOTER_COPY.navColumns.map((column) => column.id)).toEqual(["flagship", "engineering", "company"]);
    expect(SITE_FOOTER_FLAGSHIP_NAV_LINK_LABELS).toEqual([
      "AI Operational Audits",
      "Prooflyn",
      "OpsFlow AI",
      "Synapse",
      "Terminal",
      "Free Business Utilities",
    ]);
    expect(SITE_FOOTER_ENGINEERING_NAV_LINK_LABELS).toEqual([
      "Governed AI & Workflow Systems",
      "Spec-Driven Full-Stack Platforms",
      "B2B Web Applications",
      "Automated E-commerce Systems",
      "Rapid SaaS MVP Development",
      "Automation & Integration Tools",
      "Workflow & Process Automation",
      "Insurance Operations",
      "Digital Marketing",
      "Data Engineering",
    ]);
    expect(SITE_FOOTER_COMPANY_NAV_LINK_LABELS).toEqual([
      "About Us",
      "Client Work",
      "Testimonials",
      "Jobs",
      "FAQ",
      "Blog",
      "Contact",
    ]);
    expect(SITE_FOOTER_COPY.navColumns[0].links.map((link) => link.label)).toEqual([
      ...SITE_FOOTER_FLAGSHIP_NAV_LINK_LABELS,
    ]);
    expect(SITE_FOOTER_COPY.navColumns[1].links.map((link) => link.label)).toEqual([
      ...SITE_FOOTER_ENGINEERING_NAV_LINK_LABELS,
    ]);
    expect(SITE_FOOTER_COPY.navColumns[2].links.map((link) => link.label)).toEqual([
      ...SITE_FOOTER_COMPANY_NAV_LINK_LABELS,
    ]);
    for (const column of SITE_FOOTER_COPY.navColumns) {
      expect(column.links.length).toBeLessThanOrEqual(SITE_FOOTER_MAX_LINKS_PER_COLUMN);
    }

    const audits = SITE_FOOTER_COPY.navColumns[0].links.find((link) => link.label === "AI Operational Audits");
    expect(audits?.kind === "internal" ? audits.to : undefined).toBe(ROUTES.audit);
    expect(SITE_FOOTER_COPY.navColumns[0].links.map((link) => link.label)).not.toContain(
      "Governed AI & Workflow Systems",
    );
    expect(SITE_FOOTER_COPY.navColumns[0].links.map((link) => link.label)).not.toContain(
      "Spec-Driven Full-Stack Platforms",
    );
    const opsFlow = SITE_FOOTER_COPY.navColumns[0].links.find((link) => link.label === "OpsFlow AI");
    expect(opsFlow?.kind === "internal" ? opsFlow.to : undefined).toBe(ROUTES.opsFlow);
    const trustTap = SITE_FOOTER_COPY.navColumns[0].links.find((link) => link.label === "Prooflyn");
    expect(trustTap?.kind === "internal" ? trustTap.to : undefined).toBe(ROUTES.trustTap);
    const utilities = SITE_FOOTER_COPY.navColumns[0].links.find((link) => link.label === "Free Business Utilities");
    expect(utilities?.kind === "internal" ? utilities.to : undefined).toBe(ROUTES.utilities);
    expect(SITE_FOOTER_COPY.navColumns[0].links.map((link) => link.label)).toContain("Prooflyn");
    expect(SITE_FOOTER_COPY.navColumns[0].links.map((link) => link.label)).not.toContain("Custom AI Pipelines");

    const governed = SITE_FOOTER_COPY.navColumns[1].links.find((link) => link.label === "Governed AI & Workflow Systems");
    expect(governed?.kind === "internal" ? governed.to : undefined).toBe(ROUTES.aiSolutions);
    const platforms = SITE_FOOTER_COPY.navColumns[1].links.find(
      (link) => link.label === "Spec-Driven Full-Stack Platforms",
    );
    expect(platforms?.kind === "internal" ? platforms.to : undefined).toBe(ROUTES.webApplications);
    const ecommerce = SITE_FOOTER_COPY.navColumns[1].links.find((link) => link.label === "Automated E-commerce Systems");
    expect(ecommerce?.kind === "internal" ? ecommerce.to : undefined).toBe("/services/e-commerce-development");
    const b2b = SITE_FOOTER_COPY.navColumns[1].links.find((link) => link.label === "B2B Web Applications");
    expect(b2b?.kind === "internal" ? b2b.to : undefined).toBe("/services/web-application-development");
    expect(b2b?.kind === "internal" ? b2b.to : undefined).not.toBe(ROUTES.webApplications);
    expect(SITE_FOOTER_COPY.navColumns[1].links.map((link) => link.label)).not.toContain("Mobile Application Development");
    const mvp = SITE_FOOTER_COPY.navColumns[1].links.find((link) => link.label === "Rapid SaaS MVP Development");
    expect(mvp?.kind === "internal" ? mvp.to : undefined).toBe("/services/mvp-development");
    const automation = SITE_FOOTER_COPY.navColumns[1].links.find(
      (link) => link.label === "Automation & Integration Tools",
    );
    expect(automation?.kind === "internal" ? automation.to : undefined).toBe("/services/automation-tools");
    const workflow = SITE_FOOTER_COPY.navColumns[1].links.find(
      (link) => link.label === "Workflow & Process Automation",
    );
    expect(workflow?.kind === "internal" ? workflow.to : undefined).toBe(ROUTES.workflowAutomation);
    const insurance = SITE_FOOTER_COPY.navColumns[1].links.find((link) => link.label === "Insurance Operations");
    expect(insurance?.kind === "internal" ? insurance.to : undefined).toBe(ROUTES.insurance);
    const marketing = SITE_FOOTER_COPY.navColumns[1].links.find((link) => link.label === "Digital Marketing");
    expect(marketing?.kind === "internal" ? marketing.to : undefined).toBe(ROUTES.digitalMarketing);
    const dataEngineering = SITE_FOOTER_COPY.navColumns[1].links.find((link) => link.label === "Data Engineering");
    expect(dataEngineering?.kind === "internal" ? dataEngineering.to : undefined).toBe(ROUTES.dataEngineering);

    const aboutUs = SITE_FOOTER_COPY.navColumns[2].links.find((link) => link.label === "About Us");
    expect(aboutUs?.kind === "internal" ? aboutUs.to : undefined).toBe(ROUTES.about);
    const clientWork = SITE_FOOTER_COPY.navColumns[2].links.find((link) => link.label === "Client Work");
    expect(clientWork?.kind === "internal" ? clientWork.to : undefined).toBe(ROUTES.caseStudies);
    expect(SITE_FOOTER_COPY.navColumns[2].links.map((link) => link.label)).not.toContain("Services");
    const testimonials = SITE_FOOTER_COPY.navColumns[2].links.find((link) => link.label === "Testimonials");
    expect(testimonials?.kind === "internal" ? testimonials.to : undefined).toBe(ROUTES.testimonials);
    const jobs = SITE_FOOTER_COPY.navColumns[2].links.find((link) => link.label === "Jobs");
    expect(jobs?.kind === "internal" ? jobs.to : undefined).toBe(ROUTES.jobs);
    const faq = SITE_FOOTER_COPY.navColumns[2].links.find((link) => link.label === "FAQ");
    expect(faq?.kind === "internal" ? faq.to : undefined).toBe(ROUTES.faq);
    const blog = SITE_FOOTER_COPY.navColumns[2].links.find((link) => link.label === "Blog");
    expect(blog?.kind === "internal" ? blog.to : undefined).toBe(ROUTES.technicalLedger);
    const contact = SITE_FOOTER_COPY.navColumns[2].links.find((link) => link.label === "Contact");
    expect(contact?.kind === "internal" ? contact.to : undefined).toBe(ROUTES.contact);
    expect(SITE_FOOTER_COPY.navColumns[2].links.map((link) => link.label)).toEqual([
      "About Us",
      "Client Work",
      "Testimonials",
      "Jobs",
      "FAQ",
      "Blog",
      "Contact",
    ]);

    const allLabels = SITE_FOOTER_COPY.navColumns.flatMap((column) => column.links.map((link) => link.label));
    expect(allLabels).toEqual([...new Set(allLabels)]);

    expect(SITE_FOOTER_COPY.bottomLegalLinks.map((link) => link.label)).toEqual([
      ...SITE_FOOTER_BOTTOM_LEGAL_LINK_LABELS,
    ]);
    expect(SITE_FOOTER_COPY.bottomLegalLinks.find((link) => link.label === "Privacy" && link.kind === "internal")?.to).toBe(
      ROUTES.privacyPolicy,
    );
    expect(SITE_FOOTER_COPY.bottomLegalLinks.find((link) => link.label === "Terms" && link.kind === "internal")?.to).toBe(
      ROUTES.terms,
    );
    expect(SITE_FOOTER_COPY.bottomLegalLinks.find((link) => link.label === "Sitemap" && link.kind === "internal")?.to).toBe(
      ROUTES.sitemap,
    );
  });

  it("orders brand-column social links LinkedIn, Instagram, and GitHub", () => {
    expect(SITE_FOOTER_CONNECT_LINKS.map((link) => link.label)).toEqual([
      "LinkedIn",
      "Instagram",
      "GitHub",
      "YouTube",
      "Facebook",
    ]);
    expect(SITE_FOOTER_SOCIAL_LINK_LABELS).toEqual(["LinkedIn", "Instagram", "GitHub", "YouTube", "Facebook"]);
    expect(SITE_FOOTER_SOCIAL_LINK_LABELS).not.toContain("Twitter");
    expect(SITE_FOOTER_SOCIAL_LINK_LABELS).not.toContain("Medium");
    expect(SITE_FOOTER_CONNECT_LINKS[0].href).toBe(SITE_LINKEDIN_URL);
    expect(SITE_FOOTER_CONNECT_LINKS[1].href).toBe(SITE_INSTAGRAM_URL);
    expect(SITE_FOOTER_CONNECT_LINKS[2].href).toBe(SITE_GITHUB_URL);
    expect(SITE_FOOTER_CONNECT_LINKS[3].href).toBe(SITE_YOUTUBE_URL);
    expect(SITE_FOOTER_CONNECT_LINKS[4].href).toBe(SITE_FACEBOOK_URL);
  });

  it("uses the same footer links on every route", () => {
    expect(resolveSiteFooterNavColumns(ROUTES.home)).toBe(SITE_FOOTER_COPY.navColumns);
    expect(resolveSiteFooterNavColumns(ROUTES.contact)).toBe(SITE_FOOTER_COPY.navColumns);
  });

  it("uses canonical destinations in the fallback footer", () => {
    const footer = resolveFooter(null);
    const flagshipLinks = footer.navColumns[0].links;

    expect(flagshipLinks.find((link) => link.label === "OpsFlow AI")).toMatchObject({
      kind: "internal",
      to: ROUTES.opsFlow,
    });
    expect(flagshipLinks.find((link) => link.label === "Prooflyn")).toMatchObject({
      kind: "internal",
      to: ROUTES.trustTap,
    });
    expect(footer.bottomLegalLinks.find((link) => link.label === "Privacy")).toMatchObject({
      kind: "internal",
      to: ROUTES.privacyPolicy,
    });
  });

  it.each([
    ["OpsFlow AI", ROUTES.opsFlowAi, ROUTES.opsFlow, "flagship"],
    ["OpsFlow AI", ROUTES.opsFlowPlayground, ROUTES.opsFlow, "flagship"],
    ["Prooflyn", ROUTES.trustTapShort, ROUTES.trustTap, "flagship"],
    ["Prooflyn", ROUTES.trustTapLegacy, ROUTES.trustTap, "flagship"],
    ["Prooflyn", ROUTES.trustTapShortLegacy, ROUTES.trustTap, "flagship"],
    ["Privacy", ROUTES.privacy, ROUTES.privacyPolicy, "legal"],
  ] as const)("normalizes CMS %s URL %s and preserves its query and hash", (label, url, destination, group) => {
    const cmsFooter = resolveFooter({
      navigationLinks: group === "flagship" ? [{ label, url: `${url}?source=cms#section`, order: 1 }] : [],
      legalLinks: group === "legal" ? [{ label, url: `${url}?source=cms#section`, order: 1 }] : [],
    });
    const links = group === "legal" ? cmsFooter.bottomLegalLinks : cmsFooter.navColumns[0].links;

    expect(links.find((link) => link.label === label)).toMatchObject({
      kind: "internal",
      to: `${destination}?source=cms#section`,
    });
  });

  it("shows every social platform saved in the footer CMS", () => {
    const footer = resolveFooter({
      socialLinks: [
        { platform: "LinkedIn", url: "https://www.linkedin.com/company/commiters-softwares/" },
        { platform: "WhatsApp", url: "https://wa.me/919024882899" },
        { platform: "Instagram", url: "https://www.instagram.com/commitersconnect/" },
        { platform: "Medium", url: "https://medium.com/@erniteshrav" },
        { platform: "Youtube", url: "http://youtube.com/@commitersconnect" },
        { platform: "Facebook", url: "http://facebook.com/commitersconnect" },
      ],
    });

    expect(footer.socialLinks.map((link) => link.label)).toEqual([
      "LinkedIn",
      "WhatsApp",
      "Instagram",
      "Medium",
      "YouTube",
      "GitHub",
      "Facebook",
    ]);
    expect(footer.socialLinks.find((link) => link.label === "YouTube")).toMatchObject({
      kind: "external",
      href: "http://youtube.com/@commitersconnect",
    });
    expect(footer.socialLinks.find((link) => link.label === "Facebook")).toMatchObject({
      kind: "external",
      href: "http://facebook.com/commitersconnect",
    });
  });

  it("does not rewrite external CMS footer URLs", () => {
    const footer = resolveFooter({
      navigationLinks: [{ label: "OpsFlow AI", url: "https://example.com/opsflow-ai?source=cms#section", order: 1 }],
    });
    const opsFlow = footer.navColumns[0].links.find((link) => link.label === "OpsFlow AI");

    expect(opsFlow).toMatchObject({
      kind: "external",
      href: "https://example.com/opsflow-ai?source=cms#section",
    });
  });
});
