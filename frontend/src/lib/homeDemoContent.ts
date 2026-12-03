import { HOME_LEAD_MAGNET_FORM_ID } from "./homeLeadMagnetContent";
import { ROUTES } from "./routes";
import { buildServiceDetailPath } from "./services";
import { buildWhatsAppUrl } from "./siteContact";

export const HOME_DEMO_PAGE_CLASS = "home-demo-page" as const;
export const HOME_DEMO_FINDER_ID = "finder" as const;
export const HOME_DEMO_SOLUTIONS_ID = "solutions" as const;
export const HOME_DEMO_WORK_ID = "work" as const;
export const HOME_DEMO_FAQ_ID = "faq" as const;
export const HOME_DEMO_CTA_ID = "contact" as const;

export const HOME_DEMO_COPY = {
  hero: {
    eyebrow: "BUSINESS FIRST. TECHNOLOGY SECOND.",
    titleBefore: "Your Business Has Goals. ",
    titleAccent: "We Build the Solutions to Move Them Forward.",
    titleAfter: "",
    title: "Your Business Has Goals. We Build the Solutions to Move Them Forward.",
    lead: "From managing daily work to improving customer experiences, we help businesses solve real problems with practical technology and digital solutions.",
    primaryCta: "Let's Discuss Your Business",
    primaryHref: ROUTES.contact,
    secondaryCta: "Explore What We Do",
    secondaryHref: `#${HOME_DEMO_SOLUTIONS_ID}`,
    checks: ["A written plan before we build", "Based in Udaipur, working with teams elsewhere", "Important steps stay with a person"],
    visual: {
      desk: {
        src: "/assets/case-studies/bmv/screen-home.jpg",
        alt: "Browse My Vacations homepage, with city search and holiday packages",
      },
      phone: {
        src: "/assets/case-studies/bmv/screen-mobile.jpg",
        alt: "Browse My Vacations homepage on a phone",
      },
      flow: ["Enquiry in", "A person reviews", "The team replies"],
    },
  },
  solutions: {
    id: HOME_DEMO_SOLUTIONS_ID,
    title: "Solutions for the Challenges Businesses Face Every Day.",
    items: [
      {
        id: "daily-work",
        title: "Simplify Daily Work",
        body: "Reduce repetitive tasks and make everyday work easier.",
        to: ROUTES.aiSolutions,
      },
      {
        id: "customers",
        title: "Manage Customers Better",
        body: "Keep customer information and conversations organised.",
        to: buildServiceDetailPath("web-application-development"),
      },
      {
        id: "software",
        title: "Build Your Own Software",
        body: "Get software designed around your business needs.",
        to: ROUTES.webApplications,
      },
      {
        id: "connected",
        title: "Keep Your Business Connected",
        body: "Bring your tools, information and operations together.",
        to: ROUTES.workflowAutomation,
      },
      {
        id: "understand",
        title: "Understand Your Business Better",
        body: "Turn business information into clearer decisions.",
        to: buildServiceDetailPath("data-engineering"),
      },
      {
        id: "presence",
        title: "Grow Your Digital Presence",
        body: "Create websites and digital experiences for your customers.",
        to: buildServiceDetailPath("website-development"),
      },
    ],
  },
  whyFit: {
    title: "Technology Should Fit Your Business. Not the Other Way Around.",
    items: [
      {
        title: "Built Around Your Needs.",
        body: "We start with the work the team already does, then shape the solution around that.",
      },
      {
        title: "Practical, Not Complicated.",
        body: "The result should be something a manager can explain and a team can use on a normal day.",
      },
      {
        title: "Room to Grow.",
        body: "A first version can take another step later, without throwing away what already works.",
      },
      {
        title: "People Stay in Control.",
        body: "When a change matters, someone on your team confirms it before it is saved.",
      },
    ],
  },
  process: {
    title: "From Your Business Idea to a Working Solution.",
    steps: [
      {
        num: "01",
        title: "Understand Your Business.",
        body: "We learn the goal, the people involved, and where time is lost today.",
      },
      {
        num: "02",
        title: "Find the Right Solution.",
        body: "We recommend the smallest useful approach, and write down what it includes.",
      },
      {
        num: "03",
        title: "Design and Build.",
        body: "We shape the screens and the steps, then build them so the team can try them.",
      },
      {
        num: "04",
        title: "Launch and Improve.",
        body: "We hand it over, then adjust what real use shows needs another pass.",
      },
    ],
  },
  work: {
    id: HOME_DEMO_WORK_ID,
    title: "Real Projects. Practical Business Solutions.",
    lead: "Explore how we've turned different business requirements into digital products, software and connected experiences.",
    allWorkCta: "Explore All Projects",
    allWorkTo: ROUTES.caseStudies,
    items: [
      {
        id: "browse-my-vacation",
        kicker: "Travel & Booking",
        title: "Browse My Vacations",
        body: "A travel website where customers browse holiday packages and send a request for a trip that fits them.",
        tags: ["React", "Next.js"],
        cta: "View Case Study",
        to: ROUTES.browseMyVacationCaseStudy,
        image: "/assets/case-studies/bmv/screen-home.jpg",
        alt: "Browse My Vacations homepage with city search and holiday packages",
      },
      {
        id: "prooflyn",
        kicker: "Customer Feedback",
        title: "Prooflyn",
        body: "A QR page collects a customer comment, and every customer keeps the same option to leave a Google review.",
        tags: ["Next.js", "QR pages"],
        cta: "View Case Study",
        to: ROUTES.prooflynCaseStudy,
        image: "/assets/trusttap/live/prooflyn-hero.jpg",
        alt: "Prooflyn QR stand, mobile feedback form, and dashboard",
      },
      {
        id: "synapse",
        kicker: "Business Management",
        title: "Synapse",
        body: "People, daily work, expenses, and company rules sit together. Access is by invite, with a work email.",
        tags: ["Next.js", "Invite access"],
        cta: "View Case Study",
        to: ROUTES.synapse,
        image: "/assets/case-studies/synapse/login.jpg?v=synapse1",
        alt: "Synapse sign-in page listing People, Work, Money, and Policy",
      },
      {
        id: "prospectiq",
        kicker: "Sales Intelligence",
        title: "ProspectIQ AI",
        body: "A prototype ranks a sample of loan prospects so a team can see who to speak with first. It does not approve a loan.",
        tags: ["Python", "Streamlit"],
        cta: "View Case Study",
        to: ROUTES.prospectIqCaseStudy,
        image: "/assets/case-studies/prospectiq/dashboard.jpg?v=piq1",
        alt: "ProspectIQ dashboard for a synthetic sample of loan prospects",
      },
      {
        id: "newsora",
        kicker: "Digital Publishing",
        title: "NEWSORA",
        body: "A news site that gathers stories, topics, and an e-paper in one place for readers.",
        tags: ["WordPress", "PHP"],
        cta: "View Case Study",
        to: ROUTES.newsoraCaseStudy,
        image: "/assets/case-studies/work-newsora.jpg",
        alt: "NEWSORA homepage on a laptop and a phone",
      },
      {
        id: "neardrop",
        kicker: "Product Development",
        title: "NearDrop",
        body: "A product concept for local delivery, shown as a desk view and a phone view. There is no public product address.",
        tags: ["React", "Node.js"],
        cta: "View Case Study",
        to: ROUTES.neardropCaseStudy,
        image: "/assets/case-studies/neardrop-hero-devices.png",
        alt: "Concept preview of a NearDrop desk dashboard and phone",
      },
    ],
  },
  audiences: {
    title: "Solutions for Businesses at Every Stage.",
    items: [
      {
        title: "Small & Growing Businesses.",
        body: "A clear website, a way to follow up an enquiry, and less of the same admin typed by hand.",
      },
      {
        title: "Startups.",
        body: "A first working version of the product, small enough to learn from and ready for real use.",
      },
      {
        title: "Established Companies.",
        body: "Existing tools that do not share a record, and a process that still depends on copying between them.",
      },
      {
        title: "Growing Teams.",
        body: "More people joining the same work, and a need for each person to see only what they should.",
      },
    ],
  },
  partner: {
    title: "A Technology Partner That Understands Business.",
    body: "We don't start by recommending technology. We start by understanding what your business needs. Then we work with you to build a solution that fits your goals, your team and the way you operate.",
    facts: [
      {
        title: "A plan you can read",
        body: "The work is written down before the build starts.",
      },
      {
        title: "A short operational look",
        body: "In 48 hours we can review where time goes. The fee is credited toward the build if you continue with us.",
      },
      {
        title: "Products we run ourselves",
        body: "Prooflyn, OpsFlow AI, Synapse, and Terminal are Commiters products you can open.",
      },
      {
        title: "A studio in Udaipur",
        body: "Local teams can meet in person. Other teams use the same delivery from wherever they are.",
      },
    ],
  },
  cta: {
    id: HOME_DEMO_CTA_ID,
    legacyId: HOME_LEAD_MAGNET_FORM_ID,
    title: "Tell Us What Your Business Needs. We'll Help You Find the Way Forward.",
    body: "Whether you want to improve an existing process, build something new or make everyday work simpler, let's discuss your next step.",
    button: "Let's Discuss Your Business",
    to: ROUTES.contact,
    secondary: "Explore Our Services",
    secondaryTo: ROUTES.services,
    readiness: "Prefer a written brief first?",
    readinessCta: "Check project readiness",
    readinessTo: ROUTES.projectReadiness,
    whatsapp: "Or message us on WhatsApp",
    whatsappHref: buildWhatsAppUrl(
      "Hello Commiters,\n\nI would like to discuss a business need.\n\nSent from the Commiters homepage.",
    ),
  },
} as const;
