import type { TechLogoDef } from "./homeTechStack";
import { ROUTES } from "./routes";

export const BROWSE_MY_VACATION_LIVE_URL = "https://browsemyvacations.com/" as const;

export type BrowseMyVacationCaseStudyCapability = {
  id: string;
  label: string;
  body: string;
  icon: "cross-platform" | "regression" | "benchmarking";
};

export type BrowseMyVacationCaseStudyInfrastructureStep = {
  id: string;
  number: string;
  title: string;
  body: string;
};

export type BrowseMyVacationCaseStudyStackItem = {
  id: string;
  label: string;
  title: string;
  body: string;
  slug?: string;
};

export type BrowseMyVacationCaseStudyOutcome = {
  id: string;
  label: string;
  value: string;
  body: string;
};

export type BrowseMyVacationCaseStudyMetadataItem = {
  label: string;
  value: string;
  href?: string;
};

export type BrowseMyVacationGalleryImage = {
  src: string;
  srcSet: string;
  sizes?: string;
  alt: string;
};

/** Case study copy for the BrowseMyVacation travel platform (reuses NextSaas page layout). */
export const BROWSE_MY_VACATION_CASE_STUDY_COPY = {
  documentTitle: "BrowseMyVacation Case Study",
  kicker: "CASE STUDY: TRAVEL PLATFORM",
  title: "BrowseMyVacation: easier holiday planning",
  description:
    "A travel website where people explore Rajasthan trips by city, see clear prices, and ask for a custom quote. The business presents its packages and receives those enquiries in one place.",
  metadata: {
    timeline: { label: "TIMELINE", value: "8 Weeks to Production" },
    coreStack: { label: "CORE STACK", value: "React, Node.js, PostgreSQL, Vercel Edge" },
    client: { label: "CLIENT", value: "Rahul Kumawat · BrowseMyVacation" },
    liveSite: {
      label: "LIVE SITE",
      value: "browsemyvacations.com",
      href: BROWSE_MY_VACATION_LIVE_URL,
    },
  },
  introHeroImage: {
    src: "/assets/case-studies/browse-my-vacation-intro-hero.png",
    srcSet:
      "/assets/case-studies/browse-my-vacation-intro-hero.png 1x, /assets/case-studies/browse-my-vacation-intro-hero@2x.png 2x",
    sizes: "(min-width: 960px) 560px, 100vw",
    alt: "Browse My Vacations Rajasthan holiday packages, with city search and clear prices",
  },
  collageTiles: [
    {
      src: "/assets/case-studies/browse-my-vacation-visual.png",
      srcSet:
        "/assets/case-studies/browse-my-vacation-visual.png 1x, /assets/case-studies/browse-my-vacation-visual@2x.png 2x",
      alt: "Travelers on a mountain trail, from a BrowseMyVacation destination",
    },
  ] as const satisfies readonly BrowseMyVacationGalleryImage[],
  scope: {
    heading: "What the website covers",
    description:
      "A live travel website for city search, curated holiday packages, custom quotes, and an admin area the founder can run.",
    items: [
      "Find trips by city",
      "Customise and request a quote",
      "Vacation Meter, group travel, and admin",
    ] as const,
  },
  pipelines: {
    heading: "Built for people planning a Rajasthan holiday",
    subheading:
      "Curated trips, no dates required to start browsing, clear prices, a Best Price Guarantee, and travel support that is available around the clock.",
  },
  outcomes: {
    heading: "Project outcomes",
    description:
      "The website went live in eight weeks. People can browse by city, and the founder reviewed the work each week.",
    items: [
      {
        id: "launch",
        label: "LAUNCH",
        value: "Live in 8 weeks",
        body: "browsemyvacations.com is the real website. It includes package listings, city search, Customise & Quote, Vacation Meter, and group and business travel pages.",
      },
      {
        id: "discovery",
        label: "BROWSING",
        value: "Easier to explore",
        body: "People search by city, see starting prices and photography, and open View Details without being asked for dates first.",
      },
      {
        id: "partnership",
        label: "WORKING TOGETHER",
        value: "Founder in the loop",
        body: "Rahul Kumawat gave feedback directly. The team shipped updates each week from the first plan through launch.",
      },
    ] satisfies BrowseMyVacationCaseStudyOutcome[],
  },
  techStack: {
    heading: "Technology",
    description:
      "The tools behind the website. They keep the public pages easy to find, the package list easy to update, and weekly reviews with the founder practical.",
    items: [
      {
        id: "frontend",
        label: "WEBSITE",
        title: "React & Next.js",
        body: "The pages people see: city search, package cards, and destination photos across Rajasthan.",
        slug: "nextdotjs",
      },
      {
        id: "backend",
        label: "REQUESTS",
        title: "Node.js",
        body: "Handles packages, quote requests, and the content the business publishes.",
        slug: "nodedotjs",
      },
      {
        id: "database",
        label: "RECORDS",
        title: "PostgreSQL",
        body: "Keeps destinations, trip details, prices, and enquiries in one consistent place.",
        slug: "postgresql",
      },
      {
        id: "delivery",
        label: "HOSTING",
        title: "Vercel",
        body: "Hosts the public pages so search and package browsing stay available for weekly founder reviews.",
        slug: "vercel",
      },
    ] satisfies BrowseMyVacationCaseStudyStackItem[],
  },
  coreStackLogos: {
    heading: "Tools used",
    items: [
      { slug: "react", alt: "React", title: "React 18", subtitle: "Search, packages, and quotes" },
      { slug: "nextdotjs", alt: "Next.js", title: "Next.js", subtitle: "Public travel pages" },
      { slug: "nodedotjs", alt: "Node.js", title: "Node.js", subtitle: "Packages and enquiries" },
      { slug: "postgresql", alt: "PostgreSQL", title: "PostgreSQL", subtitle: "Trips and enquiries" },
    ] satisfies (TechLogoDef & { title: string; subtitle: string })[],
  },
  capabilities: {
    items: [
      {
        id: "curated",
        label: "Curated packages",
        body: "Each Rajasthan trip shows photography, a starting price, and a clear choice to view details or request a custom quote.",
        icon: "cross-platform",
      },
      {
        id: "trust",
        label: "Price and support",
        body: "A Best Price Guarantee, room to tailor the trip, and 24/7 travel support so people can ask before they commit.",
        icon: "regression",
      },
      {
        id: "performance",
        label: "Easy on a phone",
        body: "City search and package browsing stay comfortable on a phone and on a desktop.",
        icon: "benchmarking",
      },
    ] satisfies BrowseMyVacationCaseStudyCapability[],
  },
  infrastructure: {
    heading: "How we approached it.",
    items: [
      {
        id: "foundation",
        number: "01",
        title: "Agree the journey first",
        body: "We mapped how someone finds a city, how packages are organised, and how a quote request should work before the site was built.",
      },
      {
        id: "launch",
        number: "02",
        title: "Launch, then refine",
        body: "Search and quote requests went live first. Vacation Meter, group and business travel, clear prices, and reliability were refined with the founder's feedback.",
      },
      {
        id: "engineering",
        number: "03",
        title: "Keep it running",
        body: "The public site stayed available for real visitors, with search and quote requests kept fast enough for everyday use.",
      },
    ] satisfies BrowseMyVacationCaseStudyInfrastructureStep[],
  },
  visualBreak: {
    image: {
      src: "/assets/case-studies/browse-my-vacation.png",
      srcSet: "/assets/case-studies/browse-my-vacation@2x.png 2x",
      alt: "Udaipur Lake Palace, from the live Browse My Vacations website",
    },
    badgeLabel: "FOUNDER",
    badgeValue: "Rahul Kumawat",
  },
  bottomCta: {
    title: "Planning a travel website?",
    description:
      "BrowseMyVacation is a live example of packages, city search, and quote requests brought together for a travel business.",
    primaryLabel: "View our work",
    primaryTo: ROUTES.caseStudies,
    secondaryLabel: "Visit live site",
    secondaryHref: BROWSE_MY_VACATION_LIVE_URL,
    secondaryExternal: true,
    tertiaryLabel: "Start a project",
    tertiaryTo: ROUTES.contact,
  },
} as const;

export function uniqueBrowseMyVacationGallery(
  copy: typeof BROWSE_MY_VACATION_CASE_STUDY_COPY = BROWSE_MY_VACATION_CASE_STUDY_COPY,
): BrowseMyVacationGalleryImage[] {
  const items: BrowseMyVacationGalleryImage[] = [
    {
      src: copy.introHeroImage.src,
      srcSet: copy.introHeroImage.srcSet,
      sizes: copy.introHeroImage.sizes,
      alt: copy.introHeroImage.alt,
    },
    ...copy.collageTiles,
  ];

  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.src)) return false;
    seen.add(item.src);
    return true;
  });
}
