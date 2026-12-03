import { ROUTES } from "../routes";
import type { ServiceDetail } from "./types";
import { OPERATIONS_LANDING_SERVICES } from "./operationsLandings";
import {
  SERVICE_DEFAULT_PRICING,
  SERVICE_DEFAULT_TIMELINE,
  SERVICE_PROCESS_STEPS,
} from "./sharedContent";

const WEB_TECH = [
  { slug: "react", alt: "React" },
  { slug: "nextdotjs", alt: "Next.js" },
  { slug: "typescript", alt: "TypeScript" },
  { slug: "nodedotjs", alt: "Node.js" },
  { slug: "tailwindcss", alt: "Tailwind CSS" },
  { slug: "postgresql", alt: "PostgreSQL" },
  { slug: "amazonaws", alt: "AWS" },
  { slug: "docker", alt: "Docker" },
];

const APP_TECH = [
  { slug: "react", alt: "React" },
  { slug: "nextdotjs", alt: "Next.js" },
  { slug: "nodedotjs", alt: "Node.js" },
  { slug: "express", alt: "Express" },
  { slug: "mongodb", alt: "MongoDB" },
  { slug: "postgresql", alt: "PostgreSQL" },
  { slug: "amazonaws", alt: "AWS" },
  { slug: "kubernetes", alt: "Kubernetes" },
];

const MOBILE_TECH = [
  { slug: "react", alt: "React Native" },
  { slug: "typescript", alt: "TypeScript" },
  { slug: "firebase", alt: "Firebase" },
  { slug: "nodedotjs", alt: "Node.js" },
  { slug: "postgresql", alt: "PostgreSQL" },
  { slug: "amazonaws", alt: "AWS" },
];

const AI_TECH = [
  { slug: "python", alt: "Python" },
  { slug: "openai", alt: "OpenAI" },
  { slug: "langchain", alt: "LangChain" },
  { slug: "nodedotjs", alt: "Node.js" },
  { slug: "postgresql", alt: "PostgreSQL" },
  { slug: "googlecloud", alt: "Google Cloud" },
];

const AUTOMATION_TECH = [
  { slug: "python", alt: "Python" },
  { slug: "nodedotjs", alt: "Node.js" },
  { slug: "docker", alt: "Docker" },
  { slug: "amazonaws", alt: "AWS" },
  { slug: "postgresql", alt: "PostgreSQL" },
];

const ECOMMERCE_TECH = [
  { slug: "shopify", alt: "Shopify" },
  { slug: "react", alt: "React" },
  { slug: "nextdotjs", alt: "Next.js" },
  { slug: "stripe", alt: "Stripe" },
  { slug: "nodedotjs", alt: "Node.js" },
  { slug: "postgresql", alt: "PostgreSQL" },
  { slug: "amazonaws", alt: "AWS" },
];

export const SERVICE_ICON_SLUGS: Record<string, string> = {
  website: "website-development",
  webapp: "web-application-development",
  mobile: "mobile-app-development",
  ecommerce: "e-commerce-development",
  automation: "automation-tools",
  ai: "ai-integration",
  mvp: "mvp-development",
};

const WORDPRESS_TECH = [
  { slug: "wordpress", alt: "WordPress" },
  { slug: "php", alt: "PHP" },
  { slug: "mysql", alt: "MySQL" },
  { slug: "mariadb", alt: "MariaDB" },
  { slug: "html5", alt: "HTML5" },
  { slug: "css", alt: "CSS" },
];

const MVP_TECH = [
  { slug: "react", alt: "React" },
  { slug: "nextdotjs", alt: "Next.js" },
  { slug: "nodedotjs", alt: "Node.js" },
  { slug: "firebase", alt: "Firebase" },
  { slug: "postgresql", alt: "PostgreSQL" },
  { slug: "vercel", alt: "Vercel" },
];

export const SERVICES_CATALOG: ServiceDetail[] = [
  {
    slug: "website-development",
    gridId: "website-development",
    title: "Website Development",
    tagline: "A website that explains the business and makes it easy to get in touch.",
    description:
      "We design and build company websites and portals that load quickly, read clearly on a phone, and help people find you.",
    heroVisual: "website",
    seo: {
      title: "Website Development Services",
      description:
        "Company websites and portals that load quickly, read clearly, and help people find and contact the business.",
      keywords: "website development, corporate website, landing page development, SEO website",
    },
    about: {
      what: "This covers a company site, a campaign site, or a larger portal with pages the team can update.",
      why: "The website is often the first place a customer looks. If it is slow or hard to follow, they leave before they contact you.",
      who: "Owners, local businesses, and teams that need a site customers can trust.",
    },
    features: [
      { title: "Works on every screen", description: "The same site stays readable on a phone, a tablet, and a desk.", icon: "responsive" },
      { title: "Loads quickly", description: "Pages are kept light so visitors are not left waiting.", icon: "performance" },
      { title: "Easier to find in search", description: "Pages, titles, and descriptions are set up so search engines can read the site.", icon: "seo" },
      { title: "Safer forms", description: "Contact forms and the live site follow ordinary safety practices.", icon: "secure" },
      { title: "Easier to look after", description: "The site is built in pieces the team can extend later.", icon: "maintain" },
      { title: "Room to grow", description: "New pages, languages, and tools can be added without starting over.", icon: "scale" },
    ],
    technologies: WEB_TECH,
    processSteps: [...SERVICE_PROCESS_STEPS],
    timeline: SERVICE_DEFAULT_TIMELINE,
    pricing: SERVICE_DEFAULT_PRICING,
    portfolio: [
      {
        title: "Commiters.com",
        tag: "Website",
        description: "Our own site, designed and built so visitors can understand the work and get in touch.",
        href: "https://www.commiters.com/",
        external: true,
      },
    ],
  },
  {
    slug: "web-application-development",
    gridId: "web-applications",
    title: "Web Application Development",
    tagline: "Software your team and your customers can use every day.",
    description:
      "We build the screens, sign-in, and records for portals, internal tools, and online products that a ready-made app does not cover.",
    heroVisual: "webapp",
    seo: {
      title: "Web Application Development Services",
      description:
        "Custom software for dashboards, online products, and the tools a team uses internally.",
      keywords: "web application development, SaaS development, custom web app, React development",
    },
    about: {
      what: "This is the software behind the marketing site: dashboards, customer portals, online products, and tools the office uses.",
      why: "A ready-made app rarely matches the way the business already works. A custom one can cut repeated entry and keep the records in one place.",
      who: "Founders and teams building something customers use, or something the office uses every day.",
    },
    features: [
      { title: "Room to grow", description: "The software is shaped so more people and more records do not force a rebuild.", icon: "scale" },
      { title: "The right person sees the right work", description: "Sign-in, roles, and a record of important changes are part of the build.", icon: "secure" },
      { title: "Stays quick in daily use", description: "Screens and records are built so a busy day does not make the tool feel slow.", icon: "performance" },
      { title: "Easier to keep improving", description: "The code is organised, tested, and written down so the next change is safer.", icon: "maintain" },
      { title: "Usable at a desk or on a phone", description: "The people doing the work can open it in a normal browser.", icon: "responsive" },
      { title: "Public pages can still be found", description: "Where customers see a public page, it is set up so search can read it.", icon: "seo" },
    ],
    technologies: APP_TECH,
    processSteps: [...SERVICE_PROCESS_STEPS],
    timeline: [
      { label: "MVP Web App", duration: "4–8 Weeks" },
      { label: "Growth-Stage Platform", duration: "2–4 Months" },
      { label: "Enterprise Application", duration: "3–6 Months" },
      { label: "Multi-Tenant SaaS", duration: "4–8 Months" },
    ],
    pricing: SERVICE_DEFAULT_PRICING,
    portfolio: [
      {
        title: "Multi-Role CRM & AI Chatbot",
        tag: "Web App",
        description: "A CRM where each role sees their own work, with help for customer conversations.",
        href: ROUTES.multiRoleCrmCaseStudy,
      },
      {
        title: "BrowseMyVacation",
        tag: "Travel Platform",
        description: "Production travel web app with city search, curated packages, and quote flows.",
        href: ROUTES.browseMyVacationCaseStudy,
      },
      {
        title: "Prooflyn",
        tag: "SaaS Product",
        description: "A way for a business to collect reviews, including a Google review option for every customer.",
        href: ROUTES.trustTap,
      },
    ],
  },
  {
    slug: "mobile-app-development",
    gridId: "mobile-applications",
    title: "Mobile App Development",
    tagline: "Phone and tablet apps for customers and people working away from the office.",
    description:
      "We build iPhone and Android apps that stay usable on a weak connection and connect to the systems the business already runs.",
    heroVisual: "mobile",
    seo: {
      title: "Mobile App Development Services",
      description:
        "iPhone and Android apps for customers and field teams, including work that still functions on a weak connection.",
      keywords: "mobile app development, iOS app, Android app, React Native development",
    },
    about: {
      what: "This covers customer apps, tools for people in the field, and a phone companion for a website.",
      why: "A lot of the day's work happens on a phone. A clear app lets people continue when they are away from a desk.",
      who: "Founders testing a phone-first idea, and businesses that need the same product on iPhone and Android.",
    },
    features: [
      { title: "Comfortable on a phone", description: "Layouts are tuned for a phone and a tablet, not a shrunk website.", icon: "responsive" },
      { title: "Stays smooth", description: "The app is kept light so everyday taps do not feel delayed.", icon: "performance" },
      { title: "Sign-in stays private", description: "Stored details and the connection back to your systems are handled carefully.", icon: "secure" },
      { title: "Ready for the app stores", description: "The release path matches how Apple and Google expect an app to ship.", icon: "scale" },
      { title: "Easier to update", description: "Shared pieces of the app make the next version simpler to ship.", icon: "maintain" },
      { title: "Easier to find and open", description: "Store listing guidance, and a web link that can open the right place in the app.", icon: "seo" },
    ],
    technologies: MOBILE_TECH,
    processSteps: [...SERVICE_PROCESS_STEPS],
    timeline: [
      { label: "MVP Mobile App", duration: "4–6 Weeks" },
      { label: "Feature-Rich App", duration: "2–3 Months" },
      { label: "Enterprise Mobile Suite", duration: "3–6 Months" },
    ],
    pricing: SERVICE_DEFAULT_PRICING,
    portfolio: [
      {
        title: "NearDrop MVP",
        tag: "Mobile",
        description: "A first version of a field product, presented for iPhone and Android.",
        href: ROUTES.neardropCaseStudy,
      },
    ],
  },
  {
    slug: "e-commerce-development",
    gridId: "e-commerce-development",
    title: "E-commerce Development",
    tagline: "An online store people can browse, and a checkout they can finish.",
    description:
      "We build Shopify, WooCommerce, and custom shops with product pages, payment, stock that stays in step, and a view of what sold.",
    heroVisual: "ecommerce",
    seo: {
      title: "E-commerce Development Services",
      description:
        "Online stores on Shopify or as a custom shop, with checkout, payment, and a catalogue the team can run.",
      keywords: "e-commerce development, Shopify development, online store, headless commerce",
    },
    about: {
      what: "This covers the shop itself, the product list, payments, delivery connections, and the screens the team uses to run orders.",
      why: "A generic template often makes checkout clumsy and leaves stock and accounts out of step. A shop built around the business is easier to trust and easier to run.",
      who: "Brands, retailers, and businesses selling to other businesses that are opening or replacing an online store.",
    },
    features: [
      { title: "Easy to shop on a phone", description: "Product pages and checkout are comfortable to use with one hand.", icon: "responsive" },
      { title: "Product pages that load", description: "Images and pages are kept light so shoppers are not left waiting.", icon: "performance" },
      { title: "Payment handled carefully", description: "Checkout follows payment-safety practice, and the admin is not open to everyone.", icon: "secure" },
      { title: "Ready for a busy season", description: "The catalogue, basket, and orders are built for a spike in traffic.", icon: "scale" },
      { title: "Products the team can update", description: "Staff can change products without a rebuild of the shop.", icon: "maintain" },
      { title: "Products that can be found", description: "Product and category pages are set up so search engines can read them.", icon: "seo" },
    ],
    technologies: ECOMMERCE_TECH,
    processSteps: [...SERVICE_PROCESS_STEPS],
    timeline: [
      { label: "Starter Store", duration: "2–4 Weeks" },
      { label: "Custom Storefront", duration: "4–8 Weeks" },
      { label: "Headless Commerce Platform", duration: "2–4 Months" },
    ],
    pricing: SERVICE_DEFAULT_PRICING,
    portfolio: [],
  },
  {
    slug: "ai-integration",
    gridId: "ai-integration",
    title: "AI Integration",
    tagline: "Add practical AI to the tools the business already uses.",
    description:
      "We connect AI to your documents, customer records, and repeated tasks, with a person still able to review an important answer.",
    heroVisual: "ai",
    seo: {
      title: "AI Integration Services",
      description:
        "AI added to the website, the app, or the office tools, with limits on what it can see and a person able to review an important answer.",
      keywords: "AI integration, LLM integration, RAG development, AI automation",
    },
    about: {
      what: "This connects AI to the app, the customer records, or an internal tool so it can read what the business already has.",
      why: "AI helps when it saves repeated reading and still stays inside the records a person is allowed to use.",
      who: "Product teams, support teams, and owners who want summaries, answers, or a guided task inside the tools they already run.",
    },
    features: [
      { title: "Ready for more use", description: "Requests are queued and repeated answers can be reused so cost stays in view.", icon: "scale" },
      { title: "Limited to the right records", description: "The AI only sees the context that person is allowed to use, and private details are handled with care.", icon: "secure" },
      { title: "Answers that arrive as they are ready", description: "A person can see the reply form instead of waiting for the whole answer.", icon: "performance" },
      { title: "Easier to improve safely", description: "Prompts are versioned and checked so a change can be compared with the last one.", icon: "maintain" },
      { title: "A person still confirms the important step", description: "Longer tasks can run in steps, and a person can stop or approve the one that matters.", icon: "ai" },
      { title: "Public pages stay readable", description: "Where AI helps write a public page, that page is still set up for search.", icon: "seo" },
    ],
    technologies: AI_TECH,
    processSteps: [...SERVICE_PROCESS_STEPS],
    timeline: [
      { label: "AI Feature Pilot", duration: "2–4 Weeks" },
      { label: "Production Copilot", duration: "1–2 Months" },
      { label: "Enterprise AI Platform", duration: "3–5 Months" },
    ],
    pricing: SERVICE_DEFAULT_PRICING,
    portfolio: [
      {
        title: "AI Summarizer",
        tag: "AI Tool",
        description: "A proof of concept that turns a long document into a short brief, inside a checked process.",
        href: ROUTES.aiSummarizerCaseStudy,
      },
      {
        title: "Multi-Role CRM & AI Chatbot",
        tag: "AI Integration",
        description: "Help inside the CRM that answers from the customer's own record.",
        href: ROUTES.multiRoleCrmCaseStudy,
      },
    ],
  },
  {
    slug: "mvp-development",
    gridId: "mvp-development",
    title: "MVP Development",
    tagline: "A first working version, soon enough to learn from real use.",
    description:
      "We build the one path that proves the idea, then leave the product ready for the features that should come next.",
    heroVisual: "mvp",
    seo: {
      title: "MVP Development Services",
      description:
        "A first working version for founders who need to learn from real use, with sign-in and the core path in place.",
      keywords: "MVP development, startup MVP, product validation, rapid prototyping",
    },
    about: {
      what: "This is the smallest useful version: the main path, sign-in, and payment or measurement only where the idea needs them.",
      why: "A smaller first version lets you learn from real use before spending months on features nobody has asked for.",
      who: "Founders and teams testing a new offer with customers, not only with a slide deck.",
    },
    features: [
      { title: "One path, done properly", description: "The build stays on the workflow that shows whether the idea is useful.", icon: "mvp" },
      { title: "Small, and still reliable", description: "The first version is lean, and the core path is still dependable.", icon: "performance" },
      { title: "Room for the next version", description: "Later features can be added without throwing the first version away.", icon: "scale" },
      { title: "Sign-in from the start", description: "People sign in, and one customer does not see another's records.", icon: "secure" },
      { title: "A clear handoff", description: "The work is written down so the next person can continue it.", icon: "maintain" },
      { title: "Clear on a phone and a desk", description: "The first screens are usable wherever the customer opens them.", icon: "responsive" },
    ],
    technologies: MVP_TECH,
    processSteps: [...SERVICE_PROCESS_STEPS],
    timeline: [
      { label: "Idea Validation MVP", duration: "3–5 Weeks" },
      { label: "Funded Startup MVP", duration: "6–10 Weeks" },
      { label: "Pilot with Paying Users", duration: "2–3 Months" },
    ],
    pricing: SERVICE_DEFAULT_PRICING,
    portfolio: [
      {
        title: "NearDrop MVP",
        tag: "MVP",
        description: "A first version of a field product, kept to the core journey.",
        href: ROUTES.neardropCaseStudy,
      },
      {
        title: "BrowseMyVacation",
        tag: "Founder MVP",
        description: "A travel site with packages, city search, and a way to request a quote.",
        href: ROUTES.browseMyVacationCaseStudy,
      },
    ],
  },
  {
    slug: "automation-tools",
    gridId: "automation-tools",
    title: "Automation Tools",
    tagline: "Take the repeated copying out of the working day.",
    description:
      "We connect the tools you already use, automate the repeated steps, and give the team a screen that shows where the work stands.",
    heroVisual: "automation",
    seo: {
      title: "Automation Tools Development",
      description:
        "Internal tools and connections that move information between the systems the team already uses.",
      keywords: "automation tools, workflow automation, internal tools, business process automation",
    },
    about: {
      what: "This includes scheduled jobs, admin screens, and connections that move a record from one system to the next.",
      why: "Copying between spreadsheets and inboxes creates mistakes and hides the status of the work.",
      who: "Operations teams and growing companies that repeat the same back-office steps every day.",
    },
    features: [
      { title: "Work that starts itself", description: "A new email, a form, or a clock can start the next step.", icon: "automation" },
      { title: "Keys stay private", description: "Passwords for other tools are stored carefully, and each connection only gets the access it needs.", icon: "secure" },
      { title: "Safe to run again", description: "A busy hour does not create a second copy of the same record.", icon: "scale" },
      { title: "Someone can see when it fails", description: "Important jobs are watched, and the team is told when one stops.", icon: "maintain" },
      { title: "A pile of records can move together", description: "Larger batches are processed without doing them one cell at a time.", icon: "performance" },
      { title: "A screen for the person running it", description: "The status of the work is readable on a desk or a tablet.", icon: "responsive" },
    ],
    technologies: AUTOMATION_TECH,
    processSteps: [...SERVICE_PROCESS_STEPS],
    timeline: [
      { label: "Single Workflow Automation", duration: "1–2 Weeks" },
      { label: "Multi-System Integration", duration: "3–6 Weeks" },
      { label: "Ops Platform", duration: "2–4 Months" },
    ],
    pricing: SERVICE_DEFAULT_PRICING,
    portfolio: [],
  },
  {
    slug: "wordpress-development",
    gridId: "wordpress-development",
    title: "WordPress Development",
    tagline: "A WordPress site the team can update, for a company or a publication.",
    description:
      "Professional, scalable, and visually engaging WordPress websites tailored to business needs, digital publishing, and modern online experiences.",
    heroVisual: "website",
    seo: {
      title: "WordPress Development Services",
      description:
        "Custom WordPress websites for business, corporate, and news publishing, including theme customization, plugins, responsive design, and maintenance.",
      keywords: "WordPress development, WordPress website, news portal, WordPress theme, WordPress maintenance",
    },
    about: {
      what: "WordPress development covers custom websites, corporate sites, and news or magazine portals, with theme customization, plugin integration, and an SEO-friendly structure.",
      why: "Publishing and business sites need a CMS editors can run, a layout that stays readable on every screen, and a structure search engines can follow.",
      who: "Businesses, publishers, and teams that want a WordPress site they can update without rebuilding the front end.",
    },
    features: [
      { title: "Custom WordPress Website Development", description: "A WordPress site shaped around the business, not a stock theme left as-is.", icon: "scale" },
      { title: "Business & Corporate Websites", description: "Company sites with clear services, proof, and a path to contact.", icon: "maintain" },
      { title: "News & Magazine Portals", description: "Editorial homepages, category navigation, and article pages for ongoing publishing.", icon: "seo" },
      { title: "WordPress Theme Customization", description: "Theme and block layout adjusted for the brand and the reading experience.", icon: "responsive" },
      { title: "Plugin Integration", description: "The plugins the site actually needs, wired into the theme and the dashboard.", icon: "automation" },
      { title: "Responsive Website Design", description: "Layouts that hold together on desktop, tablet, and mobile.", icon: "responsive" },
      { title: "SEO-Friendly Website Structure", description: "Semantic pages, metadata, and a crawlable content structure.", icon: "seo" },
      { title: "WordPress Maintenance & Optimization", description: "Updates, content care, and performance checks after launch.", icon: "performance" },
    ],
    technologies: WORDPRESS_TECH,
    processSteps: [...SERVICE_PROCESS_STEPS],
    timeline: SERVICE_DEFAULT_TIMELINE,
    pricing: SERVICE_DEFAULT_PRICING,
    portfolio: [
      {
        title: "NEWSORA",
        tag: "News & Media",
        description: "A WordPress news and media platform. Everything happening, one destination.",
        href: ROUTES.newsoraCaseStudy,
      },
    ],
  },
  ...OPERATIONS_LANDING_SERVICES,
];

export const SERVICE_SLUGS = SERVICES_CATALOG.map((service) => service.slug);

/** Public nav slugs that resolve to an existing service detail page. */
export const SERVICE_SLUG_ALIASES: Record<string, string> = {
  "marketplace-platforms": "e-commerce-development",
};

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  const canonical = SERVICE_SLUG_ALIASES[slug] ?? slug;
  return SERVICES_CATALOG.find((service) => service.slug === canonical);
}

export function getServiceByGridId(gridId: string): ServiceDetail | undefined {
  return SERVICES_CATALOG.find((service) => service.gridId === gridId);
}

export function buildServiceDetailPath(slug: string): string {
  return `/services/${slug}`;
}

export function resolveServiceDetailHref(options: {
  id?: string;
  title?: string;
  icon?: string;
}): string {
  const { id, title, icon } = options;

  if (id) {
    const byGrid = getServiceByGridId(id);
    if (byGrid) return buildServiceDetailPath(byGrid.slug);
    const bySlug = getServiceBySlug(id);
    if (bySlug) return buildServiceDetailPath(bySlug.slug);
  }

  if (icon && SERVICE_ICON_SLUGS[icon]) {
    const byIcon = getServiceBySlug(SERVICE_ICON_SLUGS[icon]);
    if (byIcon) return buildServiceDetailPath(byIcon.slug);
  }

  if (title) {
    const normalized = title.trim().toLowerCase();
    const byTitle = SERVICES_CATALOG.find((service) => service.title.toLowerCase() === normalized);
    if (byTitle) return buildServiceDetailPath(byTitle.slug);
  }

  return buildServiceDetailPath(SERVICE_ICON_SLUGS.website);
}
