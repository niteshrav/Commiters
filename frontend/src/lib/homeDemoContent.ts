import { caseStudyImageAlt, caseStudyImageSrc, caseStudyImageSrcSet } from "./caseStudiesPageAssets";
import { HOME_LEAD_MAGNET_FORM_ID } from "./homeLeadMagnetContent";
import type { PlannerTypeId } from "./homePlannerData";
import { OPSFLOW_HERO } from "./opsFlowPageContent";
import { ROUTES } from "./routes";
import { STUDIO_PRODUCTS } from "./studioProducts";
import { buildServiceDetailPath } from "./services";
import { buildWhatsAppUrl } from "./siteContact";
import { TRUSTTAP_HERO, TRUSTTAP_HERO_SHOWCASE } from "./trustTapPageContent";

export const HOME_DEMO_PAGE_CLASS = "home-demo-page" as const;
export const HOME_DEMO_FINDER_ID = "finder" as const;
export const HOME_DEMO_SOLUTIONS_ID = "solutions" as const;
export const HOME_DEMO_WORK_ID = "work" as const;
export const HOME_DEMO_FAQ_ID = "faq" as const;
export const HOME_DEMO_CTA_ID = "contact" as const;

const HOME_STUDIO_PRODUCT_ART = {
  synapse: {
    image: "/assets/home/studio-synapse.png",
    alt: "Synapse HRMS illustration for people, work, money, and policy",
  },
  terminal: {
    image: "/assets/home/studio-terminal.png",
    alt: "Terminal illustration for recruitment screens, scorecards, and curriculum",
  },
} as const;

export const HOME_DEMO_COPY = {
  hero: {
    eyebrow: "WEBSITES · SOFTWARE · AI",
    titleBefore: "Software for ",
    titleAccent: "the work you run.",
    titleAfter: "",
    title: "Software for the work you run.",
    lead: "Commiters builds websites, business software, and AI tools. We agree the plan with you first, keep a person in charge of important steps, and deliver something your team can use.",
    primaryCta: "Start a Project",
    primaryHref: ROUTES.projectReadiness,
    secondaryCta: "View selected work",
    secondaryHref: `#${HOME_DEMO_WORK_ID}`,
    checks: ["A written plan before we build", "AI that follows your rules", "From the first brief to launch"],
  },
  servicesCarousel: {
    id: "home-services",
    eyebrow: "OUR SERVICES",
    title: "One engagement. One precise next step.",
    exploreLabel: "View service",
    previousLabel: "Previous service",
    nextLabel: "Next service",
    counterSuffix: "Services",
    items: [
      {
        id: "websites",
        num: "01",
        kicker: "DIGITAL PRESENCE",
        title: "Websites & E-commerce",
        description:
          "Plan and build a responsive business website or online store with a clear path from discovery to enquiry.",
        capabilities: ["Business websites", "Online stores", "Landing pages & redesigns"],
        alt: "Laptop showing a website analytics dashboard",
        image: "/assets/services/website-development.jpg",
        to: buildServiceDetailPath("website-development"),
      },
      {
        id: "software",
        num: "02",
        kicker: "DIGITAL PRODUCTS",
        title: "Custom Software & SaaS",
        description:
          "Web applications, dashboards, portals, and software tailored to the way your team already works.",
        capabilities: ["A different view for each role", "Dashboards and links to your other tools", "Software your team uses in the browser"],
        alt: "Business software dashboard with charts and records",
        image: "/assets/services/web-applications.jpg",
        to: ROUTES.webApplications,
      },
      {
        id: "ai",
        num: "03",
        kicker: "SMART WORKFLOWS",
        title: "AI & Automation",
        description:
          "Practical AI integrations and workflow automation that reduce repetitive work while keeping human review in place.",
        capabilities: ["Document processing", "Workflow automation", "AI assistants that follow your rules"],
        alt: "Abstract visualisation of connected AI workflows",
        image: "/assets/services/ai-integration.jpg",
        to: ROUTES.workflowAutomation,
      },
      {
        id: "cloud",
        num: "04",
        kicker: "RELIABLE SYSTEMS",
        title: "Cloud & DevOps",
        description:
          "Launch, hosting, and day-to-day monitoring so the system stays reliable as more people use it.",
        capabilities: ["Hosting that can grow", "Safer updates and clear alerts", "Speed and access"],
        alt: "Server infrastructure for cloud deployment",
        image: "/assets/home/server-racks.png",
        to: ROUTES.webApplications,
      },
      {
        id: "mobile",
        num: "05",
        kicker: "ON THE GO",
        title: "Mobile Applications",
        description:
          "iOS and Android apps that feel easy to use, stay connected to the system your team already runs, and support day-to-day field or customer work.",
        capabilities: ["iOS & Android", "Cross-platform delivery", "Backend integration"],
        alt: "Mobile application screens on a device",
        image: "/assets/services/mobile-applications.jpg",
        to: buildServiceDetailPath("mobile-app-development"),
      },
      {
        id: "enterprise",
        num: "06",
        kicker: "CONNECTED OPERATIONS",
        title: "Enterprise & Business Solutions",
        description:
          "Role-based portals, operations dashboards, and connected business applications designed around your processes.",
        capabilities: ["Operations portals", "Team workflows", "System integrations"],
        alt: "Enterprise operations dashboard on a laptop",
        image: "/assets/services/mvp-development.jpg",
        to: ROUTES.services,
      },
      {
        id: "wordpress",
        num: "07",
        kicker: "PUBLISHING & BUSINESS SITES",
        title: "WordPress Development",
        description:
          "Professional, scalable, and visually engaging WordPress websites tailored to business needs, digital publishing, and modern online experiences.",
        capabilities: ["Custom WordPress sites", "News & magazine portals", "Theme customization"],
        alt: "WordPress website layout for a business or publication",
        image: "/assets/services/website-development.jpg",
        to: buildServiceDetailPath("wordpress-development"),
      },
      {
        id: "insurance",
        num: "08",
        kicker: "PLATFORMS & OPERATIONS",
        title: "Insurance",
        description:
          "Policy, claims, and portal software, plus back-office administration for agencies that need the desk run.",
        capabilities: ["Policy and claims platforms", "Endorsements, renewals, and COIs", "Portals and reporting"],
        alt: "Insurance platform with policy and claims workflows",
        image: "/assets/services/insurance.jpg",
        to: buildServiceDetailPath("insurance"),
      },
      {
        id: "digital-marketing",
        num: "09",
        kicker: "GROWTH",
        title: "Digital Marketing",
        description:
          "Search, ads, and follow-up that bring people who are ready to enquire, not just more page views.",
        capabilities: ["Search and local visibility", "Pages that convert, and paid ads", "Follow-up with new enquiries"],
        alt: "Digital marketing workspace with a conversion funnel and analytics",
        image: "/assets/services/digital-marketing.jpg",
        to: buildServiceDetailPath("digital-marketing"),
      },
      {
        id: "data-engineering",
        num: "10",
        kicker: "DATA SYSTEMS",
        title: "Data Engineering",
        description:
          "A clear path from the records you already have to reports the team can trust.",
        capabilities: ["Moving data into one place", "One place to keep it", "Reports, and data AI can use"],
        alt: "Data engineering workspace with a pipeline and analytics dashboard",
        image: "/assets/services/data-engineering.jpg",
        to: buildServiceDetailPath("data-engineering"),
      },
    ],
  },
  problems: {
    eyebrow: "OPERATIONAL GAPS",
    title: "The problems we design against.",
    lead: "Tell us what is getting in the way. We will shape the system, the scope, and the first step.",
    cta: "Brief a challenge",
    ctaTo: ROUTES.contact,
    items: [
      {
        id: "website",
        num: "01",
        pick: "web" as PlannerTypeId,
        title: "“We need a professional website.”",
        body: "The public site does not yet explain the offer or turn a visit into an enquiry.",
      },
      {
        id: "spreadsheets",
        num: "02",
        pick: "software" as PlannerTypeId,
        title: "“Our process is spread across spreadsheets and tools.”",
        body: "The same work is split across spreadsheets, inboxes, and tools that do not share a record.",
      },
      {
        id: "manual",
        num: "03",
        pick: "ai" as PlannerTypeId,
        title: "“Our team repeats the same manual tasks every day.”",
        body: "Review, data entry, or routing is still done by hand on every cycle.",
      },
      {
        id: "reliable",
        num: "04",
        pick: "cloud" as PlannerTypeId,
        title: "“Our application needs a more reliable setup.”",
        body: "Releases, access, and monitoring are not yet a setup the team can trust.",
      },
      {
        id: "improve",
        num: "05",
        pick: "modernize" as PlannerTypeId,
        title: "“We already have a product, but it needs improvement.”",
        body: "A live product needs a sequence for fixes, integrations, and the next release.",
      },
    ],
  },
  needs: {
    id: HOME_DEMO_SOLUTIONS_ID,
    eyebrow: "BEGIN WITH THE OUTCOME",
    title: "What should the system do?",
    lead: "You do not need the technical vocabulary. Start with the result; we will recommend the right kind of system.",
    items: [
      {
        id: "web",
        icon: "⌘",
        pick: "web" as PlannerTypeId,
        title: "Website & E-commerce",
        body: "Explain the offer and give every visit one clear next step.",
      },
      {
        id: "software",
        icon: "▦",
        pick: "software" as PlannerTypeId,
        title: "Custom Software & SaaS",
        body: "Put the team’s real workflow into one application.",
      },
      {
        id: "ai",
        icon: "✳",
        pick: "ai" as PlannerTypeId,
        title: "AI & Workflow Automation",
        body: "Take a repeated task off the team, with a person still in review.",
      },
      {
        id: "systems",
        icon: "▤",
        pick: "business" as PlannerTypeId,
        title: "Business Systems",
        body: "Give each role the records and handoff they actually use.",
      },
      {
        id: "cloud",
        icon: "☁",
        pick: "cloud" as PlannerTypeId,
        title: "Cloud & DevOps",
        body: "Make release, access, and monitoring reliable as usage grows.",
      },
      {
        id: "improve",
        icon: "↗",
        pick: "modernize" as PlannerTypeId,
        title: "Improve an Existing Product",
        body: "Decide what to fix, what to connect, and what to leave for a later release.",
      },
    ],
  },
  finder: {
    id: HOME_DEMO_FINDER_ID,
    legacyId: HOME_LEAD_MAGNET_FORM_ID,
    eyebrow: "PROJECT BRIEF",
    title: "A blueprint, before the first conversation.",
    lead: "Choose a project type and answer only what applies. You leave with a brief you can download or send.",
  },
  work: {
    id: HOME_DEMO_WORK_ID,
    eyebrow: "SELECTED WORK",
    title: "Systems already in the world.",
    lead: "Live work from the studio: travel, document automation, merchant reviews, and products we run ourselves.",
    note: "The full Work portfolio holds the remaining studies.",
    allWorkCta: "View the portfolio",
    allWorkTo: ROUTES.caseStudies,
    items: [
      {
        id: "browse-my-vacation",
        kicker: "TRAVEL PLATFORM",
        title: "BrowseMyVacation",
        body: "A B2C/B2B travel platform with packages, search, and custom quote workflows.",
        cta: "Read the study",
        to: ROUTES.browseMyVacationCaseStudy,
        image: caseStudyImageSrc("browse-my-vacation"),
        imageSrcSet: caseStudyImageSrcSet("browse-my-vacation"),
        alt: caseStudyImageAlt("browse-my-vacation"),
      },
      {
        id: "opsflow",
        kicker: "DOCUMENT AUTOMATION",
        title: "OpsFlow AI",
        body: OPSFLOW_HERO.subheadline,
        cta: "Explore OpsFlow AI",
        to: ROUTES.opsFlow,
        image: caseStudyImageSrc("opsflow"),
        imageSrcSet: caseStudyImageSrcSet("opsflow"),
        alt: caseStudyImageAlt("opsflow"),
      },
      {
        id: "prooflyn",
        kicker: "MERCHANT REVIEWS",
        title: "Prooflyn",
        body: TRUSTTAP_HERO.tagline,
        cta: "Read the Prooflyn case study",
        to: ROUTES.prooflynCaseStudy,
        image: TRUSTTAP_HERO_SHOWCASE.image.src,
        imageSrcSet: TRUSTTAP_HERO_SHOWCASE.image.srcSet,
        alt: TRUSTTAP_HERO_SHOWCASE.image.alt,
      },
    ],
  },
  products: {
    eyebrow: "STUDIO PRODUCTS",
    title: "Platforms we operate.",
    lead: "Terminal for screens, onboarding, and curriculum. Synapse for people, work, money, and policy.",
    items: STUDIO_PRODUCTS.map((product) => ({
      id: product.id,
      kicker: product.card.kicker,
      title: product.name,
      body: product.card.body,
      cta: product.card.cta,
      to: product.route,
      image: HOME_STUDIO_PRODUCT_ART[product.id].image,
      alt: HOME_STUDIO_PRODUCT_ART[product.id].alt,
    })),
  },
  faq: {
    id: HOME_DEMO_FAQ_ID,
    eyebrow: "BEFORE WE BEGIN",
    title: "Questions that usually come first.",
    lead: "The points clients confirm before a brief becomes a build.",
    contactCta: "Prefer a direct conversation? Contact us",
    contactTo: ROUTES.contact,
    items: [
      {
        question: "What services can Commiters help with?",
        answer:
          "Commiters builds websites, online stores, business software, mobile apps, and AI that takes repeated work off the team. The final scope is confirmed once we understand the work.",
      },
      {
        question: "Can you build something around my specific business process?",
        answer:
          "Yes, when the work matches what we build. We start by mapping the process, the people who use it, the other tools it must connect to, and the approach we recommend.",
      },
      {
        question: "How is a project scoped?",
        answer:
          "Scope depends on functionality, integrations, security, and delivery requirements. Once the requirements are understood, Commiters prepares a written proposal.",
      },
      {
        question: "How long will development take?",
        answer:
          "Timelines depend on complexity, readiness of requirements, integrations, and review cycles. A realistic timeline should be confirmed after the scope is understood.",
      },
      {
        question: "Can you improve or integrate with an existing application?",
        answer:
          "Yes, when we can see how the current system is built. We look at what to connect, what is slow, and what should wait for a later release. A short review may be needed first.",
      },
      {
        question: "What happens after I submit an enquiry?",
        answer:
          "The next step is to review your requirements, arrange a discussion if appropriate, and align on scope, priorities, timeline, and the proposal process.",
      },
    ],
  },
  cta: {
    id: HOME_DEMO_CTA_ID,
    title: "Tell us what you need.",
    body: "Share a short brief. We will use it to prepare a clear first conversation.",
    button: "Start a project brief",
    to: ROUTES.contact,
    whatsapp: "Share on WhatsApp",
    whatsappHref: buildWhatsAppUrl(
      "Hello Commiters,\n\nI would like to enquire about a project.\n\nSent from the Commiters homepage.",
    ),
  },
  toast: "Selection saved. Continue the brief below.",
} as const;
