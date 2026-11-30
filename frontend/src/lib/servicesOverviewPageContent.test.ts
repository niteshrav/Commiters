import { describe, expect, it } from "vitest";
import { ROUTES } from "./routes";
import {
  SERVICES_OVERVIEW_CAPABILITIES,
  SERVICES_OVERVIEW_CAPABILITIES_SUBTEXT,
  SERVICES_OVERVIEW_CAPABILITIES_TITLE,
  SERVICES_OVERVIEW_HERO,
  SERVICES_OVERVIEW_INDUSTRIES,
  SERVICES_OVERVIEW_INDUSTRIES_TITLE,
  SERVICES_OVERVIEW_INQUIRY,
  SERVICES_OVERVIEW_OFFERINGS_ANCHOR,
  SERVICES_OVERVIEW_INQUIRY_INTERESTS,
  SERVICES_OVERVIEW_LEGACY_TITLES,
  SERVICES_OVERVIEW_OFFERINGS,
  SERVICES_OVERVIEW_OFFERINGS_TITLE,
  SERVICES_OVERVIEW_PRODUCTS,
  SERVICES_OVERVIEW_PRODUCTS_TITLE,
  SERVICES_OVERVIEW_SEO,
  SERVICES_OVERVIEW_STANDARDS,
  SERVICES_OVERVIEW_STANDARDS_BANNER,
  SERVICES_OVERVIEW_STANDARDS_SUBTITLE,
  SERVICES_OVERVIEW_STANDARDS_TITLE,
} from "./servicesOverviewPageContent";

describe("servicesOverviewPageContent", () => {
  it("positions the services hero around enterprise AI products and cloud-native systems", () => {
    expect(SERVICES_OVERVIEW_HERO.kicker).toBe("ENTERPRISE AI & CLOUD SYSTEMS");
    expect(SERVICES_OVERVIEW_HERO.title).toBe("Enterprise AI Products & Cloud-Native Web Systems");
    expect(SERVICES_OVERVIEW_HERO.subtitle).toBe(
      "Enterprise AI products and cloud platforms—governed MCP integrations, zero ambient authority, and spec-driven software development.",
    );
    expect(SERVICES_OVERVIEW_HERO.productsCtaLabel).toBe("Explore AI Products");
    expect(SERVICES_OVERVIEW_HERO.productsCtaTo).toBe(`${ROUTES.services}#${SERVICES_OVERVIEW_OFFERINGS_ANCHOR}`);
    expect(SERVICES_OVERVIEW_HERO.auditCtaLabel).toBe("Book Operational Audit");
    expect(SERVICES_OVERVIEW_HERO.auditCtaTo).toBe(ROUTES.audit);
    expect(SERVICES_OVERVIEW_SEO.path).toBe(ROUTES.services);
    expect(SERVICES_OVERVIEW_SEO.description).toMatch(/enterprise AI products/i);
  });

  it("lists the three flagship operational solutions with canonical routes", () => {
    expect(SERVICES_OVERVIEW_OFFERINGS_TITLE).toBe("Flagship Operational Solutions");
    expect(SERVICES_OVERVIEW_OFFERINGS).toHaveLength(3);
    expect(SERVICES_OVERVIEW_OFFERINGS.map((card) => ({ title: card.title, description: card.description, ctaLabel: card.ctaLabel }))).toEqual([
      {
        title: "AI Operational Audits",
        description:
          "48-hour workflow diagnostics, spreadsheet bottleneck elimination, and live working cloud automation blueprints.",
        ctaLabel: "View Audit Details",
      },
      {
        title: "Governed AI & Workflow Systems",
        description:
          "Enterprise-grade document parsing, GST/PAN bills, LLM integrations, and zero-vendor-lockin automated workflows.",
        ctaLabel: "View System Services",
      },
      {
        title: "Spec-Driven Full-Stack Platforms",
        description:
          "Scalable operational portals, SaaS systems, and custom web apps built on Vite, Express, React, and PostgreSQL/MongoDB.",
        ctaLabel: "View Platform Services",
      },
    ]);
    expect(SERVICES_OVERVIEW_OFFERINGS[0]?.featured).toBe(true);
    expect(SERVICES_OVERVIEW_OFFERINGS[0]?.tag).toBe("48-HOUR ENGAGEMENT");
    expect(SERVICES_OVERVIEW_OFFERINGS.map((card) => card.to)).toEqual([
      ROUTES.audit,
      ROUTES.aiSolutionsShort,
      ROUTES.webApplicationsShort,
    ]);
  });

  it("defines the Commiters Way engineering and governance standards grid", () => {
    expect(SERVICES_OVERVIEW_STANDARDS_TITLE).toBe("THE COMMITERS WAY: ENGINEERING & GOVERNANCE STANDARDS");
    expect(SERVICES_OVERVIEW_STANDARDS_SUBTITLE).toBe(
      "Every application and AI pipeline we deliver is built on a secure, policy-gated architecture.",
    );
    expect(SERVICES_OVERVIEW_STANDARDS).toEqual([
      {
        id: "governed-mcp-integration",
        title: "Governed MCP Integration",
        body: "Models connect to data via Model Context Protocol (MCP) sockets rather than direct DB access.",
      },
      {
        id: "two-tier-policy-gateways",
        title: "Two-Tier Policy Gateways",
        body: "API calls pass deterministic RBAC checks and semantic input validation before execution.",
      },
      {
        id: "zero-ambient-authority-rls",
        title: "Zero Ambient Authority & RLS",
        body: "AI actions inherit user session permissions, enforcing Row-Level Security (RLS) at the DB level.",
      },
      {
        id: "human-in-the-loop-vibe-diff",
        title: "Human-in-the-Loop ('Vibe Diff')",
        body: "High-stakes operations require explicit user confirmation before database commit.",
      },
    ]);
    expect(SERVICES_OVERVIEW_STANDARDS).toHaveLength(4);
    expect(SERVICES_OVERVIEW_STANDARDS_BANNER).toEqual(SERVICES_OVERVIEW_STANDARDS[3]);
  });

  it("adds core engineering capability cards with badges, subtext, and live routes", () => {
    expect(SERVICES_OVERVIEW_CAPABILITIES_TITLE).toBe("Full-Lifecycle Software Engineering Capabilities");
    expect(SERVICES_OVERVIEW_CAPABILITIES_SUBTEXT).toBe(
      "Comprehensive software development backed by automated workflows and cloud-native architecture.",
    );
    expect(SERVICES_OVERVIEW_CAPABILITIES.map((card) => ({ title: card.title, badge: card.badge, to: card.to, id: card.id }))).toEqual([
      {
        title: "High-Performance Web Platforms",
        badge: "Web Engineering",
        to: "/services/website-development",
        id: "web-engineering",
      },
      {
        title: "Automated E-commerce Systems",
        badge: "E-Commerce & Portals",
        to: "/services/e-commerce-development",
        id: "ecommerce",
      },
      {
        title: "Rapid SaaS MVP Development",
        badge: "SaaS & MVPs",
        to: "/services/mvp-development",
        id: "saas-mvp",
      },
      {
        title: "Cross-Platform Mobile Applications",
        badge: "Mobile Engineering",
        to: "/services/mobile-app-development",
        id: "mobile",
      },
      {
        title: "WordPress Development",
        badge: "Publishing & Business Sites",
        to: "/services/wordpress-development",
        id: "wordpress",
      },
      {
        title: "Insurance",
        badge: "Platforms & Operations",
        to: "/services/insurance",
        id: "insurance",
      },
      {
        title: "Digital Marketing",
        badge: "Pipeline Growth",
        to: "/services/digital-marketing",
        id: "digital-marketing",
      },
      {
        title: "Data Engineering",
        badge: "Pipelines & Warehouses",
        to: "/services/data-engineering",
        id: "data-engineering",
      },
    ]);
    expect(SERVICES_OVERVIEW_CAPABILITIES[0]?.subtext).toMatch(/Tailwind CSS/);
    expect(SERVICES_OVERVIEW_CAPABILITIES[1]?.subtext).toMatch(/GST invoice pipelines/);
    expect(SERVICES_OVERVIEW_CAPABILITIES.some((card) => /trusttap|opsflow/i.test(card.title))).toBe(false);
  });

  it("showcases OpsFlow AI and Prooflyn as live products", () => {
    expect(SERVICES_OVERVIEW_PRODUCTS_TITLE).toBe("Live Product Showcases");
    expect(SERVICES_OVERVIEW_PRODUCTS.map((product) => product.id)).toEqual([
      "opsflow-ai",
      "trusttap",
      "synapse",
      "terminal",
    ]);
    expect(SERVICES_OVERVIEW_PRODUCTS[0]).toEqual({
      id: "opsflow-ai",
      title: "OpsFlow AI",
      description: "PDF-to-Excel document extraction for invoices, receipts, and operational PDFs.",
      to: ROUTES.opsFlow,
      ctaLabel: "Open OpsFlow AI",
    });
    expect(SERVICES_OVERVIEW_PRODUCTS[1]).toEqual({
      id: "trusttap",
      title: "Prooflyn",
      description:
        "NFC & QR-enabled reputation protection platform that converts satisfied customers into public Google reviews while routing grievances privately.",
      to: ROUTES.trustTap,
      ctaLabel: "Open Prooflyn",
    });
    expect(SERVICES_OVERVIEW_PRODUCTS[2]?.title).toBe("Synapse");
    expect(SERVICES_OVERVIEW_PRODUCTS[3]?.title).toBe("Terminal");
  });

  it("offers a four-track inquiry defaulting to the 48-hour AI operational audit", () => {
    expect(SERVICES_OVERVIEW_INQUIRY.title).toMatch(/scoping/i);
    expect(SERVICES_OVERVIEW_INQUIRY.subtext).toMatch(/48-hour AI Operational Audit/);
    expect(SERVICES_OVERVIEW_INQUIRY.interestLabel).toBe("What should we scope?");
    expect([...SERVICES_OVERVIEW_INQUIRY_INTERESTS]).toEqual([
      "AI Operational Audit (48-Hour Blueprint)",
      "Governed AI & Workflow Systems",
      "Spec-Driven Full-Stack Platforms",
      "Custom Cloud Enterprise Software / Utilities",
    ]);
  });

  it("groups the same services by industry without inventing unpublished studies", () => {
    expect(SERVICES_OVERVIEW_INDUSTRIES_TITLE).toBe("Industry-Based Solutions");
    expect(SERVICES_OVERVIEW_INDUSTRIES.map((industry) => industry.title)).toEqual([
      "Education",
      "Healthcare",
      "Retail",
      "Hospitality",
      "Travel",
      "Other industries",
    ]);
    expect(SERVICES_OVERVIEW_INDUSTRIES.find((industry) => industry.id === "education")?.summary).toMatch(
      /education case study is not published/i,
    );
    expect(SERVICES_OVERVIEW_INDUSTRIES.find((industry) => industry.id === "healthcare")?.summary).toMatch(
      /clinical product study is not published/i,
    );
    expect(SERVICES_OVERVIEW_INDUSTRIES.find((industry) => industry.id === "travel")?.links[0]).toEqual({
      label: "BrowseMyVacation",
      to: ROUTES.browseMyVacationCaseStudy,
    });
    expect(SERVICES_OVERVIEW_INDUSTRIES.find((industry) => industry.id === "hospitality")?.links[0]?.to).toBe(ROUTES.trustTap);
  });

  it("does not restore the retired seven-card catalog titles", () => {
    const titles = [
      ...SERVICES_OVERVIEW_OFFERINGS.map((card) => card.title),
      ...SERVICES_OVERVIEW_CAPABILITIES.map((card) => card.title),
    ];
    for (const legacy of SERVICES_OVERVIEW_LEGACY_TITLES) {
      expect(titles).not.toContain(legacy);
    }
  });
});
