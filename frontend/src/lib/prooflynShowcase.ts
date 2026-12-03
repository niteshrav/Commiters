import { ROUTES } from "./routes";

const live = "/assets/trusttap/live";

export const PROOFLYN_SHOWCASE = {
  hero: {
    kicker: "Case study · Prooflyn",
    title: "Turning Customer Feedback Into Better Business Experiences.",
    subtitle: "How Commiters designed and developed a QR-powered customer feedback platform for modern businesses.",
    image: `${live}/prooflyn-hero.jpg`,
    imageAlt: "Prooflyn QR stand, mobile feedback form, and live dashboard.",
    cta: "Start a Project With Commiters",
    ctaTo: ROUTES.projectReadiness,
    productLabel: "View the Prooflyn product",
    productTo: ROUTES.trustTap,
  },
  challenge: {
    title: "The business challenge",
    lead: "Local businesses meet customers in person, then lose the detail of that visit. Prooflyn was built so the feedback and the business information have a place to go.",
    points: [
      { title: "Collect customer feedback", body: "The business needed a page a customer could open during the visit, without creating an account." },
      { title: "Understand service quality", body: "A rating and a comment had to be saved for the owner, separate from a public review." },
      { title: "Manage customer responses", body: "Owners needed one dashboard for the notes, instead of searching through messages." },
      { title: "Help the reputation", body: "Every customer had to keep the same option to leave a Google review." },
      { title: "Organise the business information", body: "The Google review link, owner contacts, and QR code belong to the business record in admin." },
    ],
  },
  vision: {
    title: "Product vision",
    lead: "Commiters started from the visit, not from a ratings trick.",
    points: [
      { title: "Simple customer interactions", body: "A scan opens a short mobile page. The customer does not install an app." },
      { title: "Easy QR-based collection", body: "The business prints one QR, or one QR per table on DinePro." },
      { title: "Clear business-side management", body: "Admin is where the owner creates the business, downloads the QR, and reads feedback." },
      { title: "Fair Google review access", body: "The Google review option is shown to every customer. A rating does not hide it." },
    ],
  },
  solution: {
    title: "Our solution",
    lead: "The delivered product connects the customer page to the owner’s admin tools.",
    steps: [
      { id: "scan", title: "Customer scans", body: "The QR opens the business’s feedback page." },
      { id: "note", title: "Feedback is saved privately", body: "The rating and comment stay with the business." },
      { id: "google", title: "Google stays open", body: "The same review option is on the page for every customer." },
      { id: "owner", title: "The owner follows up", body: "Admin shows the feedback. A low rating can email the owner." },
    ],
  },
  architecture: {
    title: "Product architecture",
    lead: "A business view of how the published product fits together. It is not a server diagram.",
    layers: [
      { title: "Customer Experience", body: "A mobile page opened from a QR code at the counter or table." },
      { title: "QR Feedback Journey", body: "Private feedback, then the same Google review option for every customer." },
      { title: "Application Services", body: "The live Prooflyn site handles the public pages, plans, and the path into admin." },
      { title: "Business Dashboard", body: "Owners sign in to create a business, manage the QR, and read feedback." },
      { title: "Feedback Records and Reports", body: "Feedback is kept for the business. Weekly reports are part of Premium and DinePro." },
    ],
  },
  platform: {
    title: "Inside the platform",
    lead: "The screens below are from the public Prooflyn product. The signed-in admin is not shown here.",
    tabs: [
      {
        id: "feedback",
        label: "Customer Feedback",
        image: `${live}/prooflyn-hero.jpg`,
        alt: "The published Prooflyn view of the mobile feedback page.",
        body: "Customers leave a rating and a comment on the phone. That note is for the business.",
      },
      {
        id: "dashboard",
        label: "Business Dashboard",
        image: `${live}/screen-home.jpg`,
        alt: "The public Prooflyn product page, which introduces the owner dashboard.",
        body: "The owner dashboard is part of the published product. Sign-in is required before a business can open its own records.",
      },
      {
        id: "qr",
        label: "QR Management",
        image: `${live}/prooflyn-hero.jpg`,
        alt: "The Prooflyn QR stand shown on the product site.",
        body: "Pilot includes one QR landing page. Core adds a PNG export for print. DinePro gives each table its own QR.",
      },
      {
        id: "reports",
        label: "Feedback Reports",
        image: `${live}/screen-pricing.jpg`,
        alt: "Prooflyn plans, including weekly reports on Premium and DinePro.",
        body: "Weekly owner reports are listed on Premium. DinePro includes daily or weekly reports. The report screen itself is inside admin.",
      },
      {
        id: "dinepro",
        label: "DinePro Restaurant Experience",
        image: `${live}/screen-dinepro.jpg`,
        alt: "The Prooflyn DinePro section.",
        body: "DinePro is the restaurant module: table QR codes, guest feedback, Live Floor Pulse, and table health.",
      },
    ],
  },
  dinepro: {
    title: "Prooflyn DinePro",
    lead: "DinePro stays a restaurant module. Its table tools are not part of the standard counter QR flow.",
    points: [
      "A unique printable QR for every table.",
      "Guest feedback on food, service, ambience, and wait time.",
      "Live Floor Pulse, table health, and issue alerts.",
      "Restaurant analytics, food insights, and QR management.",
    ],
  },
  technology: {
    title: "Technology",
    lead: "The public Prooflyn site is a Next.js application. The business story above is the point of this case study.",
    items: ["Next.js", "QR landing pages", "Admin dashboard", "Email alerts"],
  },
  cta: {
    title: "Have a Business Idea? Let's Build It.",
    subtitle: "Commiters can plan and build a product around the way your customers and your team already work.",
    label: "Start a Project With Commiters",
    to: ROUTES.projectReadiness,
  },
} as const;
