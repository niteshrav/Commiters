import { ROUTES } from "./routes";

export const NEARDROP_SHOWCASE = {
  hero: {
    kicker: "NearDrop · Product concept",
    title: "A New Way to Connect. Designed Around NearDrop.",
    subtitle:
      "Explore how Commiters approached the design and development of NearDrop, turning a product concept into a structured digital experience.",
    note: "NearDrop is presented as a product concept. A public product address is not part of this project. The picture is a concept preview, and the counts and distances drawn on it belong to the mockup.",
  },
  image: {
    src: "/assets/case-studies/neardrop-hero-devices.png",
    alt: "Concept preview of a NearDrop desk dashboard and phone, with a map and a delivery in progress",
  },
  problem: {
    title: "A Shared View of a Local Delivery.",
    lead: "The project brief describes a local delivery MVP. This is the problem the concept was planned to address.",
    items: [
      {
        title: "Merchants and drivers needed one picture.",
        body: "The brief starts from merchant and driver coordination, where the status of a delivery was hard to see in one place.",
      },
      {
        title: "Three roles were named.",
        body: "The written materials name vendors, customers, and a delivery role. One brief calls that role a driver. An earlier prompt calls it an affiliate.",
      },
      {
        title: "The work was scoped as a first version.",
        body: "NearDrop was planned as an MVP and a concept presentation, ahead of a public delivery network.",
      },
    ],
  },
  solution: {
    title: "A Concept Organised Around the Delivery.",
    lead: "The concept preview shows two views. The brief also lists capabilities that remain planned.",
    shown: [
      {
        title: "A desk dashboard",
        body: "The preview shows a map, a live-tracking label, and navigation for Deliveries, Field Team, Customers, Reports, and Settings.",
      },
      {
        title: "A phone delivery view",
        body: "The same preview places a phone beside the desk screen, labeled Delivery in Progress.",
      },
    ],
    planned: [
      {
        title: "Separate access by role",
        body: "The brief proposes separate workflows for vendors, delivery partners, and customers. Separate portals are part of the plan.",
      },
      {
        title: "Coordination",
        body: "The brief describes connecting a vendor with an available delivery partner. That step stays in the written plan.",
      },
    ],
  },
  inside: {
    title: "Inside the Concept Preview",
    lead: "Both views come from the same approved preview. A tab moves the frame across that image.",
    tabs: [
      {
        id: "desk",
        label: "Desk preview",
        focus: "desk",
        body: "The laptop shows a dashboard, a map with a tracking label, and the section names Deliveries, Field Team, Customers, Reports, and Settings.",
      },
      {
        id: "phone",
        label: "Phone preview",
        focus: "phone",
        body: "The phone shows a short route and the label Delivery in Progress. It sits in the same concept image.",
      },
    ],
  },
  journey: {
    title: "How the Concept Is Read",
    lead: "A path through the materials on this page. It describes the concept, ahead of a live delivery workflow.",
    steps: [
      {
        id: "open",
        title: "Open the concept",
        body: "Start from the desk and phone preview prepared for the case study.",
      },
      {
        id: "desk",
        title: "Read the desk view",
        body: "The dashboard groups deliveries, the field team, customers, reports, and settings around a map.",
      },
      {
        id: "phone",
        title: "Check the phone view",
        body: "The phone carries the same idea onto a delivery-in-progress screen.",
      },
      {
        id: "roles",
        title: "Keep the three roles in the plan",
        body: "Vendors, delivery partners, and customers stay in the brief as the people the MVP was meant to serve.",
      },
      {
        id: "decide",
        title: "Decide what to build next",
        body: "The page ends at the concept. A public product remains a later decision.",
      },
    ],
  },
  usp: {
    title: "What Makes NearDrop Different?",
    items: [
      {
        title: "One preview for the desk and the phone",
        body: "The concept shows both views together, so the delivery idea can be read in one pass.",
      },
      {
        title: "Three roles in the brief",
        body: "The plan names vendors, delivery partners, and customers, each with a place in the story.",
      },
      {
        title: "Presented as a concept",
        body: "The preview stays labeled as a concept, matching the materials that exist for NearDrop.",
      },
    ],
  },
  tech: {
    title: "Technology",
    lead: "These names appear in the NearDrop project materials. This website repository does not include a NearDrop application, so they stay listed as named tools.",
    named: ["React", "Node.js", "PostgreSQL", "WebSockets"],
    also: "An earlier design prompt names Next.js in place of React.",
  },
  outcomes: {
    title: "Project Outcomes",
    lead: "Planned, designed, developed, and demonstrated stay in separate cards.",
    items: [
      {
        title: "Planned",
        body: "A first version for local delivery coordination, with vendors, delivery partners, and customers named in the brief.",
      },
      {
        title: "Designed",
        body: "A light concept preview with a desk dashboard and a phone delivery view.",
      },
      {
        title: "Developed",
        body: "This case study on the Commiters site. The NearDrop application itself sits outside this repository.",
      },
      {
        title: "Demonstrated",
        body: "The concept preview on this page. The materials include no measured operating results.",
      },
    ],
  },
  cta: {
    title: "Have an Idea? Let's Turn It Into a Product.",
    body: "Commiters turns a product idea into a structured digital experience, from the first concept through to a build you can review.",
    label: "Start a Project With Commiters",
    to: ROUTES.projectReadiness,
  },
} as const;
