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
    expect(SERVICES_OVERVIEW_HERO.kicker).toBe("WEBSITES, SOFTWARE, AND AI");
    expect(SERVICES_OVERVIEW_HERO.title).toBe("Websites, software, and AI for your business");
    expect(SERVICES_OVERVIEW_HERO.subtitle).toBe(
      "We build the website, the software, and the AI your team uses. The plan is agreed first. People only see what they are allowed to see.",
    );
    expect(SERVICES_OVERVIEW_HERO.productsCtaLabel).toBe("Find the Right Solution");
    expect(SERVICES_OVERVIEW_HERO.productsCtaTo).toBe(`${ROUTES.services}#${SERVICES_OVERVIEW_OFFERINGS_ANCHOR}`);
    expect(SERVICES_OVERVIEW_HERO.auditCtaLabel).toBe("Book an Operational Audit");
    expect(SERVICES_OVERVIEW_HERO.auditCtaTo).toBe(ROUTES.audit);
    expect(SERVICES_OVERVIEW_SEO.path).toBe(ROUTES.services);
    expect(SERVICES_OVERVIEW_SEO.description).toMatch(/plan is agreed first/i);
  });

  it("lists the three flagship operational solutions with canonical routes", () => {
    expect(SERVICES_OVERVIEW_OFFERINGS_TITLE).toBe("Where most teams start");
    expect(SERVICES_OVERVIEW_OFFERINGS).toHaveLength(3);
    expect(SERVICES_OVERVIEW_OFFERINGS.map((card) => ({ title: card.title, description: card.description, ctaLabel: card.ctaLabel }))).toEqual([
      {
        title: "AI Operational Audits",
        description:
          "In 48 hours we look at where the team loses time, and leave you with a practical plan for what to automate.",
        ctaLabel: "View Audit Details",
      },
      {
        title: "AI & Workflow Systems",
        description:
          "We read invoices and business documents, including GST bills, and turn repeated work into steps a person can still approve. You are not locked to one AI vendor.",
        ctaLabel: "View System Services",
      },
      {
        title: "Custom Business Platforms",
        description:
          "Portals and everyday software for the team and for customers, agreed in a written plan. The tools behind it stay in a short list for anyone who wants them.",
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
    expect(SERVICES_OVERVIEW_STANDARDS_TITLE).toBe("How we keep the work safe");
    expect(SERVICES_OVERVIEW_STANDARDS_SUBTITLE).toBe(
      "Every system we deliver checks an important action before it is allowed to go through.",
    );
    expect(SERVICES_OVERVIEW_STANDARDS).toEqual([
      {
        id: "governed-mcp-integration",
        title: "A checked link between AI and your data",
        body: "The AI reaches your records through a controlled connection. It does not open the database on its own.",
      },
      {
        id: "two-tier-policy-gateways",
        title: "Two checks before anything important runs",
        body: "We check who is asking, and whether the request makes sense, before it is allowed.",
      },
      {
        id: "zero-ambient-authority-rls",
        title: "People only see their own records",
        body: "The AI can only do what that signed-in person is already allowed to do.",
      },
      {
        id: "human-in-the-loop-vibe-diff",
        title: "A person still approves the important step",
        body: "When the action matters, someone on your team confirms it before it is saved.",
      },
    ]);
    expect(SERVICES_OVERVIEW_STANDARDS).toHaveLength(4);
    expect(SERVICES_OVERVIEW_STANDARDS_BANNER).toEqual(SERVICES_OVERVIEW_STANDARDS[3]);
  });

  it("adds core engineering capability cards with badges, subtext, and live routes", () => {
    expect(SERVICES_OVERVIEW_CAPABILITIES_TITLE).toBe("What we can build with you");
    expect(SERVICES_OVERVIEW_CAPABILITIES_SUBTEXT).toBe(
      "Websites, software, and AI, from the first plan through to something the team can run.",
    );
    expect(SERVICES_OVERVIEW_CAPABILITIES.map((card) => ({ title: card.title, badge: card.badge, to: card.to, id: card.id }))).toEqual([
      {
        title: "Business websites and portals",
        badge: "Websites",
        to: "/services/website-development",
        id: "web-engineering",
      },
      {
        title: "Online stores",
        badge: "Stores",
        to: "/services/e-commerce-development",
        id: "ecommerce",
      },
      {
        title: "A first version of your product",
        badge: "First version",
        to: "/services/mvp-development",
        id: "saas-mvp",
      },
      {
        title: "Mobile apps",
        badge: "Mobile",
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
        badge: "Growth",
        to: "/services/digital-marketing",
        id: "digital-marketing",
      },
      {
        title: "Data Engineering",
        badge: "Reports",
        to: "/services/data-engineering",
        id: "data-engineering",
      },
    ]);
    expect(SERVICES_OVERVIEW_CAPABILITIES[0]?.subtext).toMatch(/Tailwind CSS/);
    expect(SERVICES_OVERVIEW_CAPABILITIES[1]?.subtext).toMatch(/GST invoices/);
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
    expect(SERVICES_OVERVIEW_INQUIRY.subtext).toMatch(/48-hour look at the work/);
    expect(SERVICES_OVERVIEW_INQUIRY.interestLabel).toBe("What should we scope?");
    expect([...SERVICES_OVERVIEW_INQUIRY_INTERESTS]).toEqual([
      "AI Operational Audit (48-Hour Blueprint)",
      "AI & Workflow Systems",
      "Custom Business Platforms",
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
      /Campus sites, learner portals/i,
    );
    expect(SERVICES_OVERVIEW_INDUSTRIES.find((industry) => industry.id === "healthcare")?.summary).toMatch(
      /appointment forms/i,
    );
    expect(SERVICES_OVERVIEW_INDUSTRIES.map((industry) => industry.summary).join(" ")).not.toMatch(/not published/i);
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
