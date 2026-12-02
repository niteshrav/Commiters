import { ROUTES } from "./routes";
import { TRUSTTAP_HERO_SHOWCASE, TRUSTTAP_PREVIEW } from "./trustTapPageContent";
import { WORK_CASE_STUDY_SECTIONS as sections, type WorkCaseStudy } from "./workCaseStudy";

export const PROOFLYN_WORK_CASE_STUDY = {
  id: "prooflyn",
  route: ROUTES.prooflynCaseStudy,
  pageTestId: "prooflyn-case-study-page",
  pageClass: "prooflyn-case-study-page",
  name: "Prooflyn",
  kicker: "Selected work",
  headline: "Feedback that starts at the counter.",
  lead: "Commiters built Prooflyn to help local businesses collect feedback at the point of service and give owners a clear place to review it.",
  heroImage: TRUSTTAP_HERO_SHOWCASE.image,
  exploreCta: { kind: "internal", label: "Explore the case study", to: "#wcs-overview" },
  discussCta: { kind: "internal", label: "Start a similar brief", to: ROUTES.contact },
  finalCta: {
    title: "Explore Prooflyn for your business",
    body: "See the product features and merchant tools.",
    primaryLabel: "View the Prooflyn product",
    primaryTo: ROUTES.trustTap,
  },
  heroFacts: [
    { label: "Project", value: "Prooflyn" },
    { label: "Category", value: "Merchant feedback" },
    { label: "Touchpoints", value: "QR and NFC" },
  ],
  overview: {
    ...sections.overview,
    lead: "Prooflyn connects a customer’s visit to a mobile feedback page and a merchant dashboard.",
    items: [
      { label: "Audience", value: "Local merchants and service teams" },
      { label: "Customer entry", value: "Scan a QR code or tap NFC" },
      { label: "Merchant tools", value: "Feedback, reports and location coverage" },
    ],
  },
  problem: {
    ...sections.problem,
    lead: "Feedback is easiest to ask for while the visit is still fresh. Teams also need a practical way to follow up after the customer leaves.",
    items: [
      { id: "capture", title: "Make feedback easy to leave", body: "A customer should be able to find the feedback page from a physical touchpoint." },
      { id: "visibility", title: "Give feedback a place to go", body: "Owners need to see customer notes alongside the location where the visit happened." },
    ],
  },
  solution: {
    ...sections.solution,
    lead: "A scan or tap opens a mobile feedback experience. The owner can review private notes and monitor activity from the merchant dashboard.",
    items: [
      { id: "entry", title: "One entry point at the venue", body: "QR signs and NFC stands put the feedback page where the customer can reach it." },
      { id: "review", title: "A place for follow-up", body: "The merchant dashboard brings feedback and location activity together for review." },
    ],
  },
  usp: {
    ...sections.usp,
    lead: "Prooflyn ties the physical touchpoint to the merchant’s feedback workflow.",
    items: [
      { id: "touchpoint", title: "Built around the visit", body: "The workflow starts at places customers already pass, such as a counter, table or checkout." },
    ],
  },
  journey: {
    ...sections.journey,
    lead: "Explore the QR stand, merchant dashboard and location views.",
    items: TRUSTTAP_PREVIEW.shots.map(({ src, alt, caption }) => ({ src, alt, caption, title: caption })),
  },
  details: {
    ...sections.details,
    lead: "The customer and merchant experience are built around the same feedback loop.",
    items: [
      { id: "mobile", title: "Mobile feedback page", body: "Customers open the page from the QR or NFC touchpoint." },
      { id: "merchant", title: "Merchant dashboard", body: "Owners can review feedback and use weekly reports to spot recurring issues." },
      { id: "locations", title: "Location views", body: "Teams can review activity by location when they operate across several venues." },
    ],
  },
  flow: {
    ...sections.flow,
    lead: "From a customer visit to the merchant’s next action.",
    items: [
      { id: "scan", title: "Scan or tap", body: "The customer opens the venue’s feedback page." },
      { id: "feedback", title: "Share feedback", body: "The customer can leave a note about the experience." },
      { id: "follow-up", title: "Review and follow up", body: "The merchant reviews the note and decides what needs attention." },
    ],
  },
  stack: {
    ...sections.stack,
    lead: "The case study focuses on the interfaces that connect the physical and digital experience.",
    items: [
      { id: "qr", group: "Entry points", title: "QR codes" },
      { id: "nfc", group: "Entry points", title: "NFC tags" },
      { id: "merchant-tools", group: "Merchant tools", title: "Dashboard and reports" },
    ],
  },
  outcome: {
    ...sections.outcome,
    lead: "A shorter path from the customer’s experience to feedback the merchant can act on.",
    items: [
      { id: "customer", title: "For customers", body: "A feedback page they can reach during or just after their visit." },
      { id: "owner", title: "For owners", body: "One place to review feedback and look for recurring issues across locations." },
    ],
  },
  relatedIds: ["ai-summarizer", "multi-role-crm", "neardrop-mvp"],
} satisfies WorkCaseStudy;
