import { BROWSE_MY_VACATION_LIVE_URL } from "./browseMyVacationCaseStudyContent";
import { ROUTES } from "./routes";

const photo = (name: string) => `/assets/case-studies/bmv/${name}.jpg`;

export const BMV_SHOWCASE = {
  liveUrl: BROWSE_MY_VACATION_LIVE_URL,
  contactTo: ROUTES.contact,
  hero: {
    image: photo("lake-palace"),
    imageAlt: "Lake Palace on Lake Pichola in Udaipur, used on the Browse My Vacations website",
    kicker: "Browse My Vacations",
    title: "Every Journey Begins With the Right Experience.",
    subtitle:
      "A digital travel platform bringing destinations, holiday packages and personalised travel planning together.",
    screenshot: photo("screen-home"),
    screenshotAlt: "The live Browse My Vacations homepage, with city search and curated Rajasthan photography",
  },
  challenge: {
    title: "The business challenge",
    lead: "The travel business needed one calm place to present many holidays and let a customer ask for a trip that fits them.",
    image: photo("jaipur"),
    imageAlt: "Jaipur package photography from the live Browse My Vacations website",
    items: [
      { title: "Many packages to manage", body: "Holiday packages had to live in one catalogue the team could keep up to date." },
      { title: "Destinations were hard to browse", body: "Customers needed to start with a city, before they were asked to choose dates." },
      { title: "Package details had to be clear", body: "Each trip needed a simple page for the route, the stay, and what is included." },
      { title: "Custom enquiries needed a home", body: "A customer who wanted a tailored trip needed a clear way to send that request." },
    ],
  },
  solution: {
    title: "Our solution",
    lead: "Commiters built the public website customers use today at browsemyvacations.com.",
    cards: [
      {
        id: "explore",
        title: "Explore Destinations",
        body: "Customers search by city and browse Rajasthan without picking dates first.",
        image: photo("screen-home"),
        alt: "Homepage city search on Browse My Vacations",
      },
      {
        id: "packages",
        title: "Discover Holiday Packages",
        body: "Each package shows its length, a starting price, and a path to the full details.",
        image: photo("screen-packages"),
        alt: "Holiday package listings on Browse My Vacations",
      },
      {
        id: "plan",
        title: "Plan Your Trip",
        body: "Customise & Quote lets a customer describe the trip they want and send it to the team.",
        image: photo("screen-quote"),
        alt: "Customise and Quote form on a Browse My Vacations package",
      },
    ],
  },
  map: {
    title: "Destinations on the live site",
    lead: "These cities are published on Browse My Vacations. Select one to see a real package from that city. This is not a suggested travel route.",
  },
  destinations: [
    {
      id: "jaipur",
      name: "Jaipur",
      x: 66,
      y: 34,
      image: photo("jaipur"),
      packageTitle: "2D/1N Jaipur: The Quick Pink City Break",
      detail: "A short Jaipur package published on the live site.",
    },
    {
      id: "pushkar",
      name: "Pushkar",
      x: 54,
      y: 40,
      image: photo("pushkar"),
      packageTitle: "2D/1N Pushkar: Sacred Lakes & Cafe Culture",
      detail: "A short Pushkar package published on the live site.",
    },
    {
      id: "jodhpur",
      name: "Jodhpur",
      x: 36,
      y: 50,
      image: photo("jodhpur"),
      packageTitle: "2N/3D Jodhpur + Valley Queen + Goram Ghat",
      detail: "A Jodhpur package published on the live site.",
    },
    {
      id: "jaisalmer",
      name: "Jaisalmer",
      x: 16,
      y: 46,
      image: photo("jaisalmer"),
      packageTitle: "2D/1N Jaisalmer: The Sand Dunes Experience",
      detail: "A short Jaisalmer package published on the live site.",
    },
    {
      id: "mount-abu",
      name: "Mount Abu",
      x: 30,
      y: 74,
      image: photo("mount-abu"),
      packageTitle: "2D/1N Mount Abu: The Only Hill Station Escape",
      detail: "A short Mount Abu package published on the live site.",
    },
    {
      id: "udaipur",
      name: "Udaipur",
      x: 46,
      y: 80,
      image: photo("udaipur"),
      packageTitle: "2D/1N Udaipur: The Romantic Lake Escape",
      detail: "1 night, 2 days. From ₹3,599 per person on the live package page.",
    },
  ],
  showcase: {
    title: "Inside the platform",
    lead: "Screens captured from the live website. Nothing here is a made-up product mockup.",
    shots: [
      { id: "home", label: "Homepage", device: "laptop", image: photo("screen-home"), alt: "Browse My Vacations homepage" },
      { id: "packages", label: "Holiday packages", device: "laptop", image: photo("screen-packages"), alt: "Browse My Vacations package listings" },
      { id: "detail", label: "Package details", device: "laptop", image: photo("screen-detail"), alt: "Udaipur Romantic Lake Escape package page" },
      { id: "quote", label: "Customise and Quote", device: "laptop", image: photo("screen-quote"), alt: "Customise and Quote request on the Udaipur package" },
      { id: "mobile", label: "Mobile website", device: "phone", image: photo("screen-mobile"), alt: "Browse My Vacations homepage on a phone" },
    ],
  },
  architecture: {
    title: "How the platform fits together",
    lead: "A simple view of the live system. The technical names sit in a short list underneath.",
    layers: [
      { title: "Customer website", body: "City search, package pages, and the quote request a visitor fills in." },
      { title: "Travel business features", body: "Holiday packages, Customise & Quote, Vacation Meter, group and business travel, and the admin area." },
      { title: "Services behind the site", body: "Node.js handles packages, quote requests, and the content the business publishes." },
      { title: "Records the business keeps", body: "PostgreSQL stores destinations, trip details, prices, and enquiries." },
    ],
    stackTitle: "Technology",
    stack: ["React", "Next.js", "Node.js", "PostgreSQL", "Vercel"],
  },
  benefits: {
    title: "What this gives the business",
    items: [
      { title: "Easier destination discovery", body: "Customers can start with a city instead of a date." },
      { title: "Clearer holiday packages", body: "Each trip has its own page, with photos, length, and a starting price." },
      { title: "Convenient enquiries", body: "Customise & Quote keeps the request with the package the customer is viewing." },
      { title: "Organised travel information", body: "Packages, prices, and enquiries sit in one system the team can run." },
      { title: "A website people can use anywhere", body: "The same site works on a desk and on a phone." },
    ],
  },
  cta: {
    title: "Turning Travel Ideas Into Planned Journeys.",
    label: "Let's Build Something Similar for Your Business.",
  },
} as const;
