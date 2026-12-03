import type { ComponentType, SVGProps } from "react";
import {
  IconBolt,
  IconDevicePhone,
  IconMedal,
  IconShieldCheck,
} from "../components/icons";
import { ROUTES } from "./routes";
import { BRAND_HERO_EYEBROW_TEXT } from "./siteBrandChrome";

export const TRUSTTAP_LIVE_URL = "https://prooflyn.commiters.com/" as const;
export const TRUSTTAP_GET_STARTED_URL = "https://prooflyn.commiters.com/get-started" as const;
export const TRUSTTAP_ADMIN_URL = "https://prooflyn.commiters.com/admin" as const;
export const TRUSTTAP_DOCUMENT_TITLE = "Prooflyn";
export const TRUSTTAP_SEO = {
  title: TRUSTTAP_DOCUMENT_TITLE,
  description:
    "Collect customer feedback, understand their experience and build a stronger online reputation with one simple QR-powered platform.",
  keywords:
    "Prooflyn, trustTap, NFC, QR, Google reviews, merchant reputation, sentiment routing, merchant intelligence, Commiters product",
  path: ROUTES.trustTap,
} as const;

export const TRUSTTAP_ADMIN_DASHBOARD_URL = TRUSTTAP_ADMIN_URL;

export const TRUSTTAP_HERO = {
  kicker: BRAND_HERO_EYEBROW_TEXT,
  title: "Every Customer Visit Is an Opportunity to Improve.",
  tagline:
    "Collect customer feedback, understand their experience and build a stronger online reputation with one simple QR-powered platform.",
  footnote: "Every customer sees the same Google review option. Private feedback stays with the business.",
  primaryLabel: "Get Started With Prooflyn",
  primaryHref: TRUSTTAP_GET_STARTED_URL,
  secondaryLabel: "Open admin dashboard",
  secondaryHref: TRUSTTAP_ADMIN_URL,
  chips: [
    { id: "nfc", label: "QR code at the counter" },
    { id: "routing", label: "Private feedback for the owner" },
    { id: "digests", label: "The same Google review option for every customer" },
  ],
} as const;

/** Hero right column — trustTap product marketing visual. */
export const TRUSTTAP_HERO_SHOWCASE = {
  ariaLabel: "Prooflyn marketing visual with QR stand, mobile feedback flow, analytics dashboard, and updated brand logo",
  image: {
    src: "/assets/trusttap/live/prooflyn-hero.jpg",
    srcSet: "/assets/trusttap/live/prooflyn-hero.jpg 1x",
    alt: "Prooflyn QR stand, mobile feedback form, and live dashboard",
    width: 1024,
    height: 682,
  },
} as const;

export type TrustTapFeatureIcon = "qr" | "private-feedback" | "google-reviews" | "owner-alerts";

const FEATURE_ICONS: Record<TrustTapFeatureIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  qr: IconDevicePhone,
  "private-feedback": IconShieldCheck,
  "google-reviews": IconMedal,
  "owner-alerts": IconBolt,
};

export type TrustTapFeature = {
  id: TrustTapFeatureIcon;
  index: string;
  title: string;
  body: string;
};

export const TRUSTTAP_FEATURES = {
  kicker: "HOW PROOFLYN HELPS",
  title: "How Prooflyn Helps",
  items: [
    {
      id: "qr",
      index: "01",
      title: "Collect customer feedback easily.",
      body: "Print one QR code. Customers land on a mobile page and can leave a rating and a comment.",
    },
    {
      id: "private-feedback",
      index: "02",
      title: "Understand what customers think.",
      body: "Ratings and comments are stored privately so the owner can read what happened during the visit.",
    },
    {
      id: "owner-alerts",
      index: "03",
      title: "Improve the customer experience.",
      body: "Low ratings can trigger an owner email alert. Higher plans add message alerts and weekly reports.",
    },
  ] satisfies TrustTapFeature[],
} as const;

export function trustTapFeatureIcon(id: TrustTapFeatureIcon): ComponentType<SVGProps<SVGSVGElement>> {
  return FEATURE_ICONS[id];
}

export type TrustTapBenefit = {
  id: string;
  title: string;
  body: string;
};

export const TRUSTTAP_BENEFITS = {
  kicker: "BENEFITS",
  title: "The Prooflyn Advantage",
  items: [
    {
      id: "google-proof",
      title: "Scale Authentic Google Proof",
      body: "Transform physical customer volume into a self-sustaining engine of 5-star public ratings.",
    },
    {
      id: "friction",
      title: "Private Friction Interception",
      body: "Resolve service failures internally on-site before they become public search liabilities.",
    },
    {
      id: "benchmarks",
      title: "Data-Driven Staff Benchmarks",
      body: "Turn recurring customer feedback into clear weekly action items for team leadership.",
    },
    {
      id: "nfc-touchpoint",
      title: "Zero-Friction NFC Touchpoint",
      body: "Instant tap interaction powered natively by iOS & Android with zero app downloads required.",
    },
  ] satisfies TrustTapBenefit[],
} as const;

export const TRUSTTAP_HOW_IT_WORKS = {
  kicker: "HOW IT WORKS",
  title: "How It Works",
  steps: [
    {
      index: "01",
      title: "Create a business",
      body: "Add your Google review link and owner contacts in admin.",
    },
    {
      index: "02",
      title: "Print the QR",
      body: "Download a high-quality PNG and place it at the counter.",
    },
    {
      index: "03",
      title: "Collect and improve",
      body: "Review private feedback. Every customer still sees the same Google review option.",
    },
  ],
} as const;

export const TRUSTTAP_PROBLEMS = {
  title: "The feedback businesses miss",
  lead: "These are the situations Prooflyn is built for. The product does not claim to replace every channel a business already uses.",
  items: [
    { title: "Not enough feedback", body: "A visit ends and the business never hears what the customer thought." },
    { title: "Hard to understand the experience", body: "A public review, when it arrives, rarely says what happened at the counter." },
    { title: "Missed chances to improve", body: "A low rating is useful only if someone on the team sees it in time to follow up." },
    { title: "Feedback in too many places", body: "Private notes and the Google review option sit on one customer page, instead of a separate form for each." },
  ],
} as const;

export const TRUSTTAP_JOURNEY = {
  title: "The customer journey",
  lead: "Every customer follows the same path. Prooflyn does not hide the Google review option based on a rating.",
  steps: [
    { id: "scan", title: "QR Scan", body: "The customer scans the printed QR and opens the business page on their phone." },
    { id: "feedback", title: "Customer Feedback", body: "They can leave a rating and a comment about the visit." },
    { id: "private", title: "Private Feedback Capture", body: "The rating and comment are saved for the business. They are not posted publicly by Prooflyn." },
    { id: "google", title: "Equal Google Review Option", body: "Every customer sees the same Google review option. A low rating does not remove it." },
    { id: "improve", title: "Business Improvement", body: "The owner reads the feedback in admin. A low rating can send an email alert." },
  ],
} as const;

export type TrustTapFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const TRUSTTAP_FAQ = {
  kicker: "FAQ",
  title: "Frequently asked questions",
  subtext: "Answers on reputation routing, executive digests, and merchant hardware.",
  items: [
    {
      id: "reputation",
      question: "How does Prooflyn protect merchant reputation?",
      answer:
        "Prooflyn provides a dual-action experience: satisfied customers are guided straight to public rating platforms, while private channels allow management to handle grievances internally.",
    },
    {
      id: "digest",
      question: "What is included in the Weekly & Monthly Executive Digest?",
      answer:
        "Merchants receive structured reports summarizing total touchpoint scans, public conversion metrics, private issue resolution logs, and prioritized operational action items.",
    },
  ] satisfies TrustTapFaqItem[],
} as const;

export const TRUSTTAP_PORTAL_BANNER = {
  title: "The live product is ready to set up.",
  subtext: "Create a business, download the QR, and open the admin dashboard on the Prooflyn site.",
  ctaLabel: "Open the Prooflyn site",
  href: TRUSTTAP_LIVE_URL,
} as const;

export const TRUSTTAP_BOTTOM_CTA = {
  title: "Turn Every Visit Into an Opportunity to Improve.",
  subtext: "Sign in to the admin panel, create a business, download your QR, and start collecting feedback today.",
  primaryLabel: "Get Started With Prooflyn",
  primaryHref: TRUSTTAP_GET_STARTED_URL,
  secondaryLabel: "Open admin dashboard",
  secondaryHref: TRUSTTAP_ADMIN_URL,
} as const;

export const TRUSTTAP_DINEPRO = {
  kicker: "PROOFLYN DINEPRO",
  title: "Every Table Tells a Story.",
  lead: "DinePro is the restaurant plan in the Prooflyn family. It is separate from the counter QR used by other businesses.",
  image: "/assets/trusttap/live/screen-dinepro.jpg",
  imageAlt: "Prooflyn DinePro section on the live product site.",
  points: [
    { title: "Table-wise QR codes", body: "Each table has its own printable QR. Guests do not pick a table by hand." },
    { title: "Guest feedback", body: "Guests can rate food, service, ambience, and wait time, with optional menu feedback." },
    { title: "Live Floor Pulse", body: "Managers see table health, open issues, and a timeline in one dashboard." },
    { title: "Issue alerts and reports", body: "The plan includes issue alerts, food insights, restaurant analytics, QR management, the Google review flow, and daily or weekly reports." },
  ],
  price: "₹1499 /mo",
  setup: "Setup fee ₹2999",
  href: "https://prooflyn.commiters.com/get-started?plan=dinepro",
  cta: "Start DinePro",
} as const;

export const TRUSTTAP_PRICING = {
  title: "Subscription plans",
  lead: "These are the plans published on the Prooflyn product site. Setup is billed once. Plan assignment is managed from the admin dashboard.",
  plans: [
    {
      id: "pilot",
      name: "Pilot",
      fit: "Try Prooflyn with one location.",
      price: "Free",
      setup: "Setup fee ₹2999",
      href: "https://prooflyn.commiters.com/get-started?plan=pilot",
      features: ["1 QR landing page", "Private feedback and the Google review option", "Owner email alerts", "Admin dashboard access"],
    },
    {
      id: "core",
      name: "Core",
      fit: "Best for cafes and local shops going live.",
      price: "₹499 /mo",
      setup: "Setup fee ₹2999",
      href: "https://prooflyn.commiters.com/get-started?plan=core",
      features: ["Everything in Pilot", "WhatsApp or SMS alerts for low ratings", "QR PNG export for print", "UPI invoice and payment tracking"],
    },
    {
      id: "premium",
      name: "Premium",
      fit: "Weekly reports and priority support.",
      price: "₹999 /mo",
      setup: "Setup fee ₹2999",
      href: "https://prooflyn.commiters.com/get-started?plan=premium",
      features: ["Everything in Core", "Weekly owner report by WhatsApp and email", "Priority support from Commiters", "Case study and merchant one-pager"],
    },
    {
      id: "dinepro",
      name: "Prooflyn DinePro",
      fit: "Restaurants that want a QR on every table.",
      price: "₹1499 /mo",
      setup: "Setup fee ₹2999",
      href: "https://prooflyn.commiters.com/get-started?plan=dinepro",
      features: ["Unique QR for every table", "Live Floor Pulse and table health", "Issue alerts and restaurant analytics", "Google review flow and daily or weekly reports"],
    },
  ],
} as const;

export const TRUSTTAP_PRODUCT_SHOTS = {
  title: "The product, as it is published",
  lead: "These images are from the live Prooflyn site. The admin dashboard itself is behind sign-in, so this page shows the public product view rather than a private account.",
  shots: [
    {
      id: "product",
      label: "QR, feedback, and dashboard",
      src: "/assets/trusttap/live/prooflyn-hero.jpg",
      alt: "Published Prooflyn product image used again in the product tour.",
      body: "The product image shows the QR stand, the mobile feedback page, and the owner dashboard together.",
    },
    {
      id: "site",
      label: "Public product page",
      src: "/assets/trusttap/live/screen-home.jpg",
      alt: "The Prooflyn product homepage.",
      body: "The public page explains QR collection, private feedback, and the ungated Google review option.",
    },
    {
      id: "dinepro",
      label: "DinePro",
      src: "/assets/trusttap/live/screen-dinepro.jpg",
      alt: "The Prooflyn DinePro section.",
      body: "DinePro is presented on its own, with table QR codes, guest feedback, and Live Floor Pulse.",
    },
    {
      id: "pricing",
      label: "Plans",
      src: "/assets/trusttap/live/screen-pricing.jpg",
      alt: "Prooflyn subscription plans on the live product site.",
      body: "Pilot, Core, Premium, and DinePro are the plans published on the product site, each with the same setup fee.",
    },
  ],
} as const;

export const TRUSTTAP_ABOUT = {
  kicker: "ABOUT",
  title: "Built for the point of service, not a slide deck.",
  body: "Prooflyn is an enterprise on-premise sentiment system: NFC and QR touchpoints intercept friction privately while converting peak satisfaction into verified Google proof.",
  illustration: {
    src: "/assets/trusttap/trusttap-hero-showcase.png",
    srcSet:
      "/assets/trusttap/trusttap-hero-showcase.png 1x, /assets/trusttap/trusttap-hero-showcase@2x.png 2x",
    alt: "Prooflyn product console with QR stand, mobile scan flow, and operations dashboard",
    width: 1024,
    height: 682,
  },
} as const;

export const TRUSTTAP_PREVIEW = {
  kicker: "PRODUCT PREVIEW",
  title: "See the feedback loop in one glance.",
  subtext: "QR stand, live dashboard, and location coverage — the same surfaces owners use after a visit.",
  shots: [
    {
      id: "qr",
      src: "/assets/trusttap/trusttap-qr-preview.svg",
      alt: "Prooflyn QR stand for in-store feedback",
      caption: "QR stand",
    },
    {
      id: "dashboard",
      src: "/assets/trusttap/trusttap-dashboard-preview.svg",
      alt: "Prooflyn owner dashboard preview",
      caption: "Live dashboard",
    },
    {
      id: "locations",
      src: "/assets/trusttap/trusttap-locations-preview.svg",
      alt: "Prooflyn multi-location coverage preview",
      caption: "Locations",
    },
  ],
} as const;
