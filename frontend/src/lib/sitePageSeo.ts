import type { PageSeoInput } from "../hooks/usePageSeo";
import { AI_SUMMARIZER_CASE_STUDY_COPY } from "./aiSummarizerCaseStudyContent";
import { COMMITERS_CASE_STUDY_COPY } from "./commitersCaseStudyContent";
import { COOKIE_PAGE_COPY } from "./cookiePageContent";
import { FAQ_PAGE_COPY } from "./faqPageContent";
import { MULTI_ROLE_CRM_CASE_STUDY_COPY } from "./multiRoleCrmCaseStudyContent";
import { NEARDROP_CASE_STUDY_COPY } from "./neardropCaseStudyContent";
import { NEXTSAAS_CASE_STUDY_COPY } from "./nextsaasCaseStudyContent";
import { PROSPECT_IQ_CASE_STUDY_COPY } from "./prospectIqCaseStudyContent";
import { ECO_ROUTE_CASE_STUDY_COPY } from "./ecoRouteCaseStudyContent";
import { NEWSORA_CASE_STUDY_COPY } from "./newsoraCaseStudyContent";
import { PRIVACY_PAGE_COPY } from "./privacyPageContent";
import { ROUTES } from "./routes";
import { DEFAULT_META_DESCRIPTION } from "./siteBrandChrome";
import { DEFAULT_DOCUMENT_TITLE, pageTitle } from "./siteMeta";
import { FALLBACK_FAQ_ITEMS } from "./faqPageContent";
import { SITE_SEO_KEYWORDS, buildFaqPageSchema, buildLocalBusinessSchema, buildWebSiteSchema } from "./siteSeo";
import { SITE_ORIGIN } from "../hooks/usePageSeo";
import { TRUSTTAP_SEO } from "./trustTapPageContent";
import { OPSFLOW_SEO } from "./opsFlowPageContent";
import { SYNAPSE_PRODUCT, TERMINAL_PRODUCT } from "./studioProducts";
import { AI_OPERATIONAL_AUDIT_SEO } from "./aiOperationalAuditPageContent";
import { AI_SOLUTIONS_SEO } from "./aiSolutionsPageContent";
import { WEB_APPLICATIONS_SEO } from "./webApplicationsPageContent";
import { WORKFLOW_AUTOMATION_SEO } from "./workflowAutomationPageContent";
import { SERVICES_OVERVIEW_SEO } from "./servicesOverviewPageContent";
import { UTILITIES_SEO } from "./utilitiesPageContent";
import { TECHNICAL_LEDGER_PAGE_COPY } from "./technicalLedgerPageContent";
import { TESTIMONIALS_PAGE_COPY } from "./testimonialsPageContent";

function page(input: PageSeoInput): PageSeoInput {
  return {
    ogType: "website",
    keywords: SITE_SEO_KEYWORDS,
    ...input,
  };
}

export function homePageSeo(): PageSeoInput {
  return page({
    title: DEFAULT_DOCUMENT_TITLE,
    description: DEFAULT_META_DESCRIPTION,
    path: ROUTES.home,
    structuredData: [buildWebSiteSchema()],
  });
}

export function aboutPageSeo(): PageSeoInput {
  return page({
    title: pageTitle("About Commiters"),
    description:
      "Commiters is an enterprise AI product and cloud software firm. Learn how we engineer high-trust AI products and cloud-native web systems with architectural governance.",
    path: ROUTES.about,
  });
}

export function servicesPageSeo(): PageSeoInput {
  return page({
    title: pageTitle(SERVICES_OVERVIEW_SEO.title),
    description: SERVICES_OVERVIEW_SEO.description,
    path: ROUTES.services,
  });
}

export function caseStudiesPageSeo(): PageSeoInput {
  return page({
    title: pageTitle("Case Studies & SaaS Development Portfolio"),
    description:
      "Explore Commiters case studies—governed AI pipelines, cloud web platforms, and high-stakes operational products backed by policy guardrails.",
    path: ROUTES.caseStudies,
  });
}

export function technicalLedgerPageSeo(): PageSeoInput {
  return page({
    title: pageTitle(TECHNICAL_LEDGER_PAGE_COPY.title),
    description:
      "Technical Ledger by Commiters—notes on web development, mobile engineering, and SaaS development craft.",
    path: ROUTES.technicalLedger,
  });
}

export function contactPageSeo(): PageSeoInput {
  return page({
    title: pageTitle("Contact Commiters"),
    description:
      "Contact Commiters in Udaipur for enterprise AI, cloud systems, web development, and SaaS projects. Talk with our engineering studio team.",
    path: ROUTES.contact,
    structuredData: buildLocalBusinessSchema(),
  });
}

export function faqPageSeo(): PageSeoInput {
  return page({
    title: pageTitle(FAQ_PAGE_COPY.title),
    description:
      "Frequently asked questions about working with Commiters on enterprise AI, cloud systems, web development, and SaaS engagements.",
    path: ROUTES.faq,
    structuredData: buildFaqPageSchema(FALLBACK_FAQ_ITEMS),
  });
}

export function testimonialsPageSeo(): PageSeoInput {
  return page({
    title: pageTitle(TESTIMONIALS_PAGE_COPY.title),
    description:
      "Read client testimonials for Commiters—including BrowseMyVacation travel platform founder Rahul on web application delivery, communication, and quality.",
    path: ROUTES.testimonials,
  });
}

export function joinUsPageSeo(): PageSeoInput {
  return page({
    title: pageTitle("Apply — Careers at Commiters"),
    description:
      "Apply to join Commiters. We're hiring engineers who care about web development, mobile apps, and SaaS product quality.",
    path: ROUTES.joinUs,
  });
}

export function openPositionsPageSeo(): PageSeoInput {
  return page({
    title: pageTitle("Careers"),
    description:
      "Open roles at Commiters across web development, mobile app development, AI, and SaaS engineering teams.",
    path: ROUTES.openPositions,
  });
}

export function privacyPolicyPageSeo(): PageSeoInput {
  return page({
    title: pageTitle(PRIVACY_PAGE_COPY.title),
    description:
      "Privacy Policy for Commiters Softwares websites and software development services.",
    path: ROUTES.privacyPolicy,
  });
}

export function cookiePolicyPageSeo(): PageSeoInput {
  return page({
    title: pageTitle(COOKIE_PAGE_COPY.title),
    description:
      "Cookie Policy for Commiters Softwares—how we use cookies on our web development company site.",
    path: ROUTES.cookiePolicy,
  });
}

export function termsPageSeo(): PageSeoInput {
  return page({
    title: pageTitle("Terms of Service"),
    description: "Terms of Service for Commiters Softwares products and software development services.",
    path: ROUTES.terms,
  });
}

export function sitemapPageSeo(): PageSeoInput {
  return page({
    title: pageTitle("Site Map"),
    description: "Browse all public pages on Commiters — services, portfolio, careers, and legal information.",
    path: ROUTES.sitemap,
  });
}

export function thankYouPageSeo(): PageSeoInput {
  return page({
    title: pageTitle("Thank you"),
    description: "Thank you for contacting Commiters.",
    path: ROUTES.thankYou,
    robots: "noindex, follow",
  });
}

export function notFoundPageSeo(): PageSeoInput {
  return page({
    title: pageTitle("Page not found"),
    description: "The architectural route you are looking for does not exist or has been relocated.",
    path: ROUTES.notFound,
    robots: "noindex, follow",
  });
}

export function commitersCaseStudyPageSeo(): PageSeoInput {
  return page({
    title: pageTitle(COMMITERS_CASE_STUDY_COPY.documentTitle),
    description:
      "Discover how Commiters brings services, solutions, projects and business enquiries together through one connected digital experience.",
    path: ROUTES.commitersCaseStudy,
  });
}

export function aiSummarizerCaseStudyPageSeo(): PageSeoInput {
  return page({
    title: pageTitle(AI_SUMMARIZER_CASE_STUDY_COPY.documentTitle),
    description: AI_SUMMARIZER_CASE_STUDY_COPY.description,
    path: ROUTES.aiSummarizerCaseStudy,
  });
}

export function prooflynCaseStudyPageSeo(): PageSeoInput {
  return page({
    title: pageTitle("Prooflyn Case Study"),
    description: "How Commiters built Prooflyn, a QR and NFC feedback product for local businesses.",
    path: ROUTES.prooflynCaseStudy,
  });
}

export function neardropCaseStudyPageSeo(): PageSeoInput {
  return page({
    title: pageTitle(NEARDROP_CASE_STUDY_COPY.documentTitle),
    description: NEARDROP_CASE_STUDY_COPY.description,
    path: ROUTES.neardropCaseStudy,
  });
}

export function multiRoleCrmCaseStudyPageSeo(): PageSeoInput {
  return page({
    title: pageTitle(MULTI_ROLE_CRM_CASE_STUDY_COPY.documentTitle),
    description: `${MULTI_ROLE_CRM_CASE_STUDY_COPY.subheadline} Enterprise SaaS development case study by Commiters.`,
    path: ROUTES.multiRoleCrmCaseStudy,
  });
}

export function nextsaasCaseStudyPageSeo(): PageSeoInput {
  return page({
    title: pageTitle(NEXTSAAS_CASE_STUDY_COPY.documentTitle),
    description: NEXTSAAS_CASE_STUDY_COPY.description,
    path: ROUTES.browseMyVacationCaseStudy,
  });
}

export function prospectIqCaseStudyPageSeo(): PageSeoInput {
  return page({
    title: pageTitle(PROSPECT_IQ_CASE_STUDY_COPY.documentTitle),
    description: PROSPECT_IQ_CASE_STUDY_COPY.subtitle,
    path: ROUTES.prospectIqCaseStudy,
  });
}

export function ecoRouteCaseStudyPageSeo(): PageSeoInput {
  return page({
    title: pageTitle(ECO_ROUTE_CASE_STUDY_COPY.documentTitle),
    description: ECO_ROUTE_CASE_STUDY_COPY.subtitle,
    path: ROUTES.ecoRouteCaseStudy,
  });
}

export function newsoraCaseStudyPageSeo(): PageSeoInput {
  return page({
    title: pageTitle(NEWSORA_CASE_STUDY_COPY.documentTitle),
    description: NEWSORA_CASE_STUDY_COPY.subtitle,
    path: ROUTES.newsoraCaseStudy,
  });
}

export function workflowAutomationPageSeo(): PageSeoInput {
  return page({
    title: WORKFLOW_AUTOMATION_SEO.title,
    description: WORKFLOW_AUTOMATION_SEO.description,
    keywords: WORKFLOW_AUTOMATION_SEO.keywords,
    path: WORKFLOW_AUTOMATION_SEO.path,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Workflow & Process Automation",
      description: WORKFLOW_AUTOMATION_SEO.description,
      provider: {
        "@type": "Organization",
        name: "Commiters",
        url: SITE_ORIGIN,
      },
      url: `${SITE_ORIGIN}${WORKFLOW_AUTOMATION_SEO.path}`,
    },
  });
}

export function webApplicationsPageSeo(): PageSeoInput {
  return page({
    title: WEB_APPLICATIONS_SEO.title,
    description: WEB_APPLICATIONS_SEO.description,
    keywords: WEB_APPLICATIONS_SEO.keywords,
    path: WEB_APPLICATIONS_SEO.path,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Custom Business Platforms",
      description: WEB_APPLICATIONS_SEO.description,
      provider: {
        "@type": "Organization",
        name: "Commiters",
        url: SITE_ORIGIN,
      },
      url: `${SITE_ORIGIN}${WEB_APPLICATIONS_SEO.path}`,
    },
  });
}

export function aiSolutionsPageSeo(): PageSeoInput {
  return page({
    title: AI_SOLUTIONS_SEO.title,
    description: AI_SOLUTIONS_SEO.description,
    keywords: AI_SOLUTIONS_SEO.keywords,
    path: AI_SOLUTIONS_SEO.path,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "AI & Workflow Systems",
      description: AI_SOLUTIONS_SEO.description,
      provider: {
        "@type": "Organization",
        name: "Commiters",
        url: SITE_ORIGIN,
      },
      url: `${SITE_ORIGIN}${AI_SOLUTIONS_SEO.path}`,
    },
  });
}

export function aiOperationalAuditPageSeo(): PageSeoInput {
  return page({
    title: AI_OPERATIONAL_AUDIT_SEO.title,
    description: AI_OPERATIONAL_AUDIT_SEO.description,
    keywords: AI_OPERATIONAL_AUDIT_SEO.keywords,
    path: AI_OPERATIONAL_AUDIT_SEO.path,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "AI Operational Audit",
      description: AI_OPERATIONAL_AUDIT_SEO.description,
      provider: {
        "@type": "Organization",
        name: "Commiters",
        url: SITE_ORIGIN,
      },
      offers: {
        "@type": "Offer",
        priceCurrency: "USD",
        price: "499",
      },
      url: `${SITE_ORIGIN}${AI_OPERATIONAL_AUDIT_SEO.path}`,
    },
  });
}

export function utilitiesPageSeo(): PageSeoInput {
  return page({
    title: UTILITIES_SEO.title,
    description: UTILITIES_SEO.description,
    keywords: UTILITIES_SEO.keywords,
    path: UTILITIES_SEO.path,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: UTILITIES_SEO.title,
      description: UTILITIES_SEO.description,
      url: `${SITE_ORIGIN}${UTILITIES_SEO.path}`,
    },
  });
}

export function opsFlowPageSeo(): PageSeoInput {
  return page({
    title: OPSFLOW_SEO.title,
    description: OPSFLOW_SEO.description,
    keywords: OPSFLOW_SEO.keywords,
    path: OPSFLOW_SEO.path,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "OpsFlow AI",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: OPSFLOW_SEO.description,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
      },
      provider: {
        "@type": "Organization",
        name: "Commiters",
        url: SITE_ORIGIN,
      },
      url: `${SITE_ORIGIN}${OPSFLOW_SEO.path}`,
    },
  });
}

export function trustTapPageSeo(): PageSeoInput {
  return page({
    title: TRUSTTAP_SEO.title,
    description: TRUSTTAP_SEO.description,
    keywords: TRUSTTAP_SEO.keywords,
    path: TRUSTTAP_SEO.path,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Prooflyn",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: TRUSTTAP_SEO.description,
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
      },
      provider: {
        "@type": "Organization",
        name: "Commiters",
        url: SITE_ORIGIN,
      },
      url: `${SITE_ORIGIN}${TRUSTTAP_SEO.path}`,
    },
  });
}

export function synapsePageSeo(): PageSeoInput {
  return page({
    title: pageTitle("Synapse"),
    description: SYNAPSE_PRODUCT.seo.description,
    keywords: SYNAPSE_PRODUCT.seo.keywords,
    path: SYNAPSE_PRODUCT.route,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Synapse",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: SYNAPSE_PRODUCT.seo.description,
      provider: {
        "@type": "Organization",
        name: "Commiters",
        url: SITE_ORIGIN,
      },
      url: `${SITE_ORIGIN}${SYNAPSE_PRODUCT.route}`,
    },
  });
}

export function terminalPageSeo(): PageSeoInput {
  return page({
    title: pageTitle("Terminal"),
    description: TERMINAL_PRODUCT.seo.description,
    keywords: TERMINAL_PRODUCT.seo.keywords,
    path: TERMINAL_PRODUCT.route,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Terminal",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: TERMINAL_PRODUCT.seo.description,
      provider: {
        "@type": "Organization",
        name: "Commiters",
        url: SITE_ORIGIN,
      },
      url: `${SITE_ORIGIN}${TERMINAL_PRODUCT.route}`,
    },
  });
}
