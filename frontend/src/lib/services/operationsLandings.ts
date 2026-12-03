import { ROUTES } from "../routes";
import type { ServiceDetail } from "./types";
import { DATA_ENGINEERING_FEATURES } from "./dataEngineeringPage";
import { DIGITAL_MARKETING_FAQS, DIGITAL_MARKETING_FEATURES } from "./digitalMarketingPage";
import { INSURANCE_TECH_FAQS, INSURANCE_TECH_FEATURES, INSURANCE_TECH_FLOW } from "./insuranceTechnologyPage";
import { SERVICE_DEFAULT_PRICING } from "./sharedContent";

const MARKETING_TECH = [
  { slug: "react", alt: "React" },
  { slug: "nextdotjs", alt: "Next.js" },
  { slug: "googlecloud", alt: "Google Cloud" },
  { slug: "nodedotjs", alt: "Node.js" },
  { slug: "postgresql", alt: "PostgreSQL" },
  { slug: "tailwindcss", alt: "Tailwind CSS" },
];

const v11 = (slug: string) => `https://cdn.jsdelivr.net/npm/simple-icons@11/icons/${slug}.svg`;
const v13 = (slug: string) => `https://cdn.jsdelivr.net/npm/simple-icons@13/icons/${slug}.svg`;
const v14 = (slug: string) => `https://cdn.jsdelivr.net/npm/simple-icons@14/icons/${slug}.svg`;

const DATA_TECH = [
  { slug: "python", alt: "Python" },
  { slug: "scala", alt: "Scala" },
  { slug: "apachespark", alt: "Apache Spark" },
  { slug: "apachekafka", alt: "Apache Kafka" },
  { slug: "apacheairflow", alt: "Apache Airflow" },
  { slug: "dbt", alt: "dbt", iconSrc: v11("dbt") },
  { slug: "snowflake", alt: "Snowflake" },
  { slug: "googlebigquery", alt: "BigQuery" },
  { slug: "amazonredshift", alt: "Amazon Redshift", iconSrc: v14("amazonredshift") },
  { slug: "postgresql", alt: "PostgreSQL" },
  { slug: "mongodb", alt: "MongoDB" },
  { slug: "amazonaws", alt: "AWS", iconSrc: v11("amazonaws") },
  { slug: "microsoftazure", alt: "Microsoft Azure", iconSrc: v11("microsoftazure") },
  { slug: "googlecloud", alt: "Google Cloud" },
  { slug: "powerbi", alt: "Power BI", iconSrc: v11("powerbi") },
  { slug: "tableau", alt: "Tableau", iconSrc: v13("tableau") },
  { slug: "looker", alt: "Looker" },
];

export const DIGITAL_MARKETING_SERVICE: ServiceDetail = {
  slug: "digital-marketing",
  gridId: "digital-marketing",
  title: "Digital Marketing",
  heroHeadline: "Turn Interest Into Enquiries.",
  quoteCtaLabel: "Discuss Your Business Needs",
  tagline:
    "Search, ads, and follow-up that help the right people enquire, instead of only counting visits.",
  description:
    "We help startups, local businesses, hospitality and wellness brands, and growing companies turn attention into conversations they can follow up.",
  heroVisual: "website",
  showAllFeatures: true,
  showProcess: true,
  seo: {
    title: "Digital Marketing",
    description:
      "Search, ads, landing pages, and follow-up that turn attention into enquiries a business can act on.",
    keywords:
      "digital marketing, SEO, conversion rate optimization, Google Ads, Meta Ads, marketing automation, lead generation, Commiters",
  },
  about: {
    what: "We improve how people find you, what they see when they arrive, and how quickly someone follows up.",
    why: "Visits do not help if the page is unclear or the enquiry sits unanswered. The work is aimed at useful enquiries, not only at clicks.",
    who: "Startups, local businesses, hospitality and wellness brands, and growing companies that need enquiries they can trace.",
  },
  problem: {
    title: "What owners usually recognise",
    lead: "People arrive, and then nothing clear happens next.",
    points: [
      "The site or the ads bring visits, and few of them become an enquiry.",
      "Campaigns are judged by clicks, not by enquiries worth a conversation.",
      "Content is published, and nobody has a way to follow it up.",
      "An enquiry goes cold because nobody is prompted to reply.",
    ],
  },
  features: DIGITAL_MARKETING_FEATURES,
  technologies: MARKETING_TECH,
  processSteps: [
    "Look at the page, the offer, and how enquiries are counted",
    "Make the path from visit to enquiry clearer",
    "Start search work, ads, or both",
    "Connect follow-up so an enquiry is not left sitting",
    "Review each week against enquiries that were worth a conversation",
  ],
  faqs: DIGITAL_MARKETING_FAQS,
  timeline: [
    { label: "Funnel + tracking fix", duration: "1–2 Weeks" },
    { label: "Acquisition launch", duration: "2–4 Weeks" },
    { label: "Ongoing growth system", duration: "Monthly retainer" },
  ],
  pricing: SERVICE_DEFAULT_PRICING,
  portfolio: [],
};

export const DATA_ENGINEERING_SERVICE: ServiceDetail = {
  slug: "data-engineering",
  gridId: "data-engineering",
  title: "Data Engineering",
  tagline: "One clear picture of the numbers the business already has.",
  description:
    "We collect information from the tools you use and keep one maintained version the team can trust.",
  heroVisual: "ai",
  showAllFeatures: true,
  showProcess: true,
  seo: {
    title: "Data Engineering Services",
    description:
      "A maintained path from the tools you already use to reports the team can trust.",
    keywords:
      "data engineering, ETL, ELT, data warehouse, Apache Spark, Snowflake, BigQuery, data pipeline, Commiters",
  },
  about: {
    what: "We bring records from different tools into one place, on a schedule, with a definition the team agrees.",
    why: "Decisions stall when every spreadsheet has a different version of the same customer or the same sale.",
    who: "Operations, product, and finance teams that need a report they can trust, not another one-off export.",
  },
  problem: {
    title: "What teams usually recognise",
    lead: "The week goes into matching spreadsheets instead of deciding.",
    points: [
      "Each tool describes the same customer in a different way.",
      "The monthly report is rebuilt by hand.",
      "A feed stops, and nobody notices until the report is wrong.",
      "A decision waits on an export that arrives late.",
    ],
  },
  features: DATA_ENGINEERING_FEATURES,
  technologies: DATA_TECH,
  processSteps: [
    "List the tools and events the business already has",
    "Bring them in on a schedule, or as they happen",
    "Agree one shared meaning for each record",
    "Keep that record in one place the team can query",
    "Open it to the reports people already use",
    "Watch whether the data is current, whether a job failed, and what it costs",
  ],
  faqs: [
    {
      question: "What is Data Engineering?",
      answer:
        "It is the work of collecting, cleaning, and storing the numbers the business already has, so people can use one current version.",
    },
    {
      question: "What is the difference between ETL and ELT?",
      answer:
        "One way is to clean the records before they are stored. The other stores them first and cleans them in the reporting system. We choose from the volume and from who will maintain it later.",
    },
    {
      question: "Which cloud platforms do you support?",
      answer: "AWS, Microsoft Azure, and Google Cloud. The pipeline is designed for the platform your team already operates.",
    },
    {
      question: "Can you integrate multiple data sources?",
      answer:
        "Yes. Tools, databases, files, and partner feeds can land in one place, with a written definition for each kind of record.",
    },
    {
      question: "Do you provide real-time data processing?",
      answer:
        "Yes, when a decision cannot wait for the next scheduled update. Most reports still run on a schedule. Live updates are used only when the timing requires them.",
    },
    {
      question: "Can you modernize existing data infrastructure?",
      answer:
        "Yes. We move file drops and older databases onto a maintained path, and we keep the current reports running while the new one is proven.",
    },
  ],
  timeline: [
    { label: "Single pipeline", duration: "Scoped per source" },
    { label: "Warehouse and core models", duration: "Scoped after discovery" },
    { label: "Reporting and ownership", duration: "Scoped with the warehouse" },
  ],
  pricing: SERVICE_DEFAULT_PRICING,
  portfolio: [],
};

export const INSURANCE_TECHNOLOGY_SERVICE: ServiceDetail = {
  slug: "insurance",
  gridId: "insurance",
  title: "Insurance",
  heroKicker: "US INSURANCE AGENCIES",
  heroHeadline: "Give Producers Their Day Back.",
  primaryCtaLabel: "Discuss Your Business Needs",
  primaryCtaTo: ROUTES.contact,
  quoteCtaLabel: "See the Desk Work",
  quoteCtaTo: "#ins-desk",
  tagline:
    "Licensed producers stay on new business. We handle the routine Personal and Commercial Lines desk: certificates of insurance, endorsements, carrier portal entry, renewals, and cancellation tracking, with agreed turnaround and AI where it helps the repetition.",
  description: "",
  heroVisual: "automation",
  showAllFeatures: true,
  showProcess: true,
  seo: {
    title: "Back-Office Help for US Insurance Agencies",
    description:
      "Desk work for US property and casualty agencies: certificates of insurance, endorsements, carrier portal entry, renewals, and cancellation tracking.",
    keywords:
      "US P&C insurance agency, insurance back office, COI issuance, AMS360, Applied Epic, Personal Lines, Commercial Lines, insurance operations, Commiters",
  },
  about: {
    what: "We run the Personal and Commercial Lines desk for independent US property and casualty agencies: certificates, endorsements, portal entry, renewals, and cancellation tracking.",
    why: "Producers lose selling time when they absorb the servicing queue. A desk partner clears that work without a new full-time hire on site.",
    who: "Independent US property and casualty brokerages, and managing general agents, covering personal and commercial lines.",
  },
  problem: {
    title: "What agencies usually recognise",
    lead: "The producer ends up doing the desk work.",
    points: [
      "Certificate and endorsement queues sit while producers chase carrier portals.",
      "Renewal preparation arrives late.",
      "Cancellation and non-payment notices are noticed after the fact.",
      "Each desk uses a different checklist, so quality and turnaround drift.",
    ],
  },
  features: INSURANCE_TECH_FEATURES,
  technologies: [
    { slug: "react", alt: "React" },
    { slug: "nextdotjs", alt: "Next.js" },
    { slug: "nodedotjs", alt: "Node.js" },
    { slug: "python", alt: "Python" },
    { slug: "postgresql", alt: "PostgreSQL" },
    { slug: "googlecloud", alt: "Google Cloud" },
  ],
  processSteps: INSURANCE_TECH_FLOW.map((step) => step.title),
  faqs: INSURANCE_TECH_FAQS,
  timeline: [
    { label: "Discovery and workflow map", duration: "Scoped per product" },
    { label: "Core policy and portal build", duration: "Scoped after discovery" },
    { label: "Claims, payments, and reporting", duration: "Scoped with the core" },
  ],
  pricing: SERVICE_DEFAULT_PRICING,
  portfolio: [],
};

export const OPERATIONS_LANDING_SERVICES: ServiceDetail[] = [
  DIGITAL_MARKETING_SERVICE,
  DATA_ENGINEERING_SERVICE,
  INSURANCE_TECHNOLOGY_SERVICE,
];
