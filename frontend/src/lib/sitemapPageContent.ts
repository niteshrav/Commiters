import { buildAboutSectionHref } from "./navSections";
import { ROUTES } from "./routes";

export type SitemapPageIcon =
  | "company"
  | "services"
  | "work"
  | "careers"
  | "about"
  | "legal"
  | "local";

export type SitemapPageLink = {
  label: string;
  to: string;
  description?: string;
};

export type SitemapPageGroup = {
  id: string;
  title: string;
  description: string;
  icon: SitemapPageIcon;
  links: readonly SitemapPageLink[];
};

export const SITEMAP_XML_PATH = "/sitemap.xml" as const;

export const SITEMAP_PAGE_COPY = {
  kicker: "Navigation",
  title: "Site Map",
  subtext:
    "A structured index of every public page on Commiters — from services and case studies to careers, legal policies, and local offerings.",
  xmlLabel: "Download XML sitemap",
  statsLabel: "indexed pages",
  bottomNote:
    "Can't find what you need? Reach out and our team will point you to the right service, case study, or contact channel.",
  bottomCtaLabel: "Contact the team",
  bottomCtaTo: ROUTES.contact,
  groups: [
    {
      id: "company",
      title: "Company",
      description: "Core pages for exploring who we are and how to connect.",
      icon: "company",
      links: [
        { label: "Home", to: ROUTES.home, description: "Engineering studio overview and featured work." },
        { label: "About", to: ROUTES.about, description: "Vision, craftsmanship, and operating principles." },
        { label: "Services", to: ROUTES.services, description: "AI operational engineering and custom web systems." },
        { label: "Work", to: ROUTES.caseStudies, description: "Case studies and shipped products." },
        { label: "Prooflyn", to: ROUTES.trustTap, description: "Our trust and verification product." },
        { label: "Prooflyn case study", to: ROUTES.prooflynCaseStudy, description: "How Commiters built the merchant feedback experience." },
        { label: "OpsFlow AI", to: ROUTES.opsFlow, description: "Free invoice-to-Excel sandbox for operations teams." },
        { label: "Synapse", to: ROUTES.synapse, description: "The company's single source of truth for people, work, money, and policy." },
        { label: "Terminal", to: ROUTES.terminal, description: "Candidate screens, engineer onboarding, and delivery curriculum." },
        { label: "Free Business Utilities", to: ROUTES.utilities, description: "Zero-code operational tools including OpsFlow AI." },
        { label: "Blog", to: ROUTES.technicalLedger, description: "Technical notes and engineering insights." },
        { label: "FAQ", to: ROUTES.faq, description: "Common questions about process, pricing, and delivery." },
        { label: "Testimonials", to: ROUTES.testimonials, description: "Client feedback and delivery outcomes." },
        { label: "Contact", to: ROUTES.contact, description: "Project inquiries and discovery calls." },
        {
          label: "Project Readiness Checker",
          to: ROUTES.projectReadiness,
          description: "Check whether a brief is ready for development and what is still missing.",
        },
      ],
    },
    {
      id: "services",
      title: "Services",
      description: "Dedicated pages for each engineering offering.",
      icon: "services",
      links: [
        {
          label: "AI Operational Audits",
          to: ROUTES.aiOperationalAudit,
          description: "48-hour diagnostic that maps bottlenecks and ships a working AI prototype.",
        },
        {
          label: "AI & Workflow Systems",
          to: ROUTES.aiSolutions,
          description: "GST and PAN documents turned into records, through a checked AI connection you are not locked into.",
        },
        {
          label: "Custom Business Platforms",
          to: ROUTES.webApplications,
          description: "Business websites and portals on Vite, React, Express, and MongoDB.",
        },
        {
          label: "Workflow & Process Automation",
          to: ROUTES.workflowAutomation,
          description: "Automated pipelines connecting CRM, WhatsApp, email, and accounting systems.",
        },
      ],
    },
    {
      id: "work",
      title: "Portfolio",
      description: "Selected builds across web, mobile, AI, and SaaS.",
      icon: "work",
      links: [
        { label: "Commiters.com", to: ROUTES.commitersCaseStudy, description: "The public site, planned in writing and built to stay fast." },
        { label: "AI Summarizer", to: ROUTES.aiSummarizerCaseStudy, description: "Long documents turned into a short brief, with the AI kept in bounds." },
        { label: "NearDrop MVP", to: ROUTES.neardropCaseStudy, description: "A first version for field and delivery coordination." },
        { label: "Multi-Role CRM", to: ROUTES.multiRoleCrmCaseStudy, description: "A CRM where each role only sees what they should, and the AI stays in bounds." },
        { label: "Browse My Vacation", to: ROUTES.browseMyVacationCaseStudy, description: "B2B/B2C travel marketplace on the edge." },
        { label: "ProspectIQ AI", to: ROUTES.prospectIqCaseStudy, description: "Loan prospect intelligence with Google ADK and Gemini." },
        { label: "EcoRoute Intelligence", to: ROUTES.ecoRouteCaseStudy, description: "AI transportation decision intelligence with Google ADK and Gemini." },
      ],
    },
    {
      id: "careers",
      title: "Careers",
      description: "Join the studio or explore open engineering roles.",
      icon: "careers",
      links: [
        { label: "Open Positions", to: ROUTES.openPositions, description: "Current roles across engineering and delivery." },
        { label: "Join Us", to: ROUTES.joinUs, description: "General applications and talent pipeline." },
      ],
    },
    {
      id: "about",
      title: "About Sections",
      description: "Deep links into the About page.",
      icon: "about",
      links: [
        { label: "Vision", to: buildAboutSectionHref("governed-engineering") },
        { label: "What We Stand For", to: buildAboutSectionHref("our-values") },
        { label: "From Idea to Production", to: buildAboutSectionHref("delivery-journey") },
      ],
    },
    {
      id: "legal",
      title: "Legal & Policies",
      description: "Privacy, cookies, terms, and site indexing.",
      icon: "legal",
      links: [
        { label: "Privacy Policy", to: ROUTES.privacyPolicy },
        { label: "Cookie Policy", to: ROUTES.cookiePolicy },
        { label: "Terms of Service", to: ROUTES.terms },
        { label: "Site Map", to: ROUTES.sitemap },
      ],
    },
    {
      id: "local",
      title: "Local Pages",
      description: "Location-focused service landing pages.",
      icon: "local",
      links: [
        { label: "Website Development in Udaipur", to: ROUTES.websiteDevelopmentUdaipur },
        { label: "WhatsApp Automation in Udaipur", to: ROUTES.whatsappAutomationUdaipur },
      ],
    },
  ] satisfies readonly SitemapPageGroup[],
} as const;

export function countSitemapLinks(groups: readonly SitemapPageGroup[] = SITEMAP_PAGE_COPY.groups): number {
  return groups.reduce((total, group) => total + group.links.length, 0);
}
