import { ROUTES } from "./routes";

export const NEWSORA_SHOWCASE = {
  hero: {
    kicker: "NEWSORA · WordPress news and media",
    title: "Every Story. Every Perspective. One Destination.",
    subtitle:
      "Discover how Commiters created a digital news and media platform that brings stories, topics and newspaper reading together in one organised experience.",
    ticker: ["National", "International", "Business", "Technology", "Sports", "Entertainment", "E-Paper"],
  },
  images: {
    stage: {
      src: "/assets/case-studies/work-newsora.jpg",
      alt: "NEWSORA homepage on a laptop and a phone, with category navigation and the latest stories",
    },
    newsroom: {
      src: "/assets/case-studies/newsora/newsroom.jpg",
      alt: "NEWSORA newsroom composition with the site on a laptop and phone, category tiles, and newspapers on the desk",
    },
  },
  note: "A public NEWSORA address is not published, so this page does not show captured article pages. The pictures are NEWSORA project compositions.",
  challenge: {
    title: "Making Diverse News Easier to Discover.",
    lead: "Several beats still need one front door, including the digital newspaper.",
    points: [
      { title: "Categories need a clear place.", body: "National, international, business, technology, sports, and entertainment each have a section on the same site." },
      { title: "Readers need more than one way in.", body: "The latest feed, featured and trending stories, category navigation, and search open onto the same articles." },
      { title: "A story needs a consistent page.", body: "Each story has its own article page." },
      { title: "The newspaper should sit beside the site.", body: "The e-paper section is part of the same publication, not a separate product." },
    ],
  },
  solution: {
    title: "One Destination for Different Stories.",
    sections: [
      {
        id: "categories",
        title: "Explore News Categories",
        body: "The documented sections are national, international, business, technology, sports, entertainment, and the digital newspaper.",
      },
      {
        id: "stories",
        title: "Discover Stories",
        body: "The homepage carries a latest feed, featured stories, and trending stories. Category navigation and search lead to the same article pages.",
      },
      {
        id: "papers",
        title: "Explore Digital Newspapers",
        body: "An e-paper section is part of the site. Named publications and official reading links are not listed in this case study.",
      },
    ],
  },
  categories: [
    { id: "national", title: "National", body: "The national beat, reached from the category navigation." },
    { id: "international", title: "International", body: "The international beat, on the same publication." },
    { id: "business", title: "Business", body: "A dedicated business section." },
    { id: "technology", title: "Technology", body: "A dedicated technology section." },
    { id: "sports", title: "Sports", body: "A dedicated sports section." },
    { id: "entertainment", title: "Entertainment", body: "A dedicated entertainment section." },
    { id: "epaper", title: "E-Paper", body: "The digital newspaper section, beside the latest feed." },
  ],
  inside: {
    title: "Inside NEWSORA",
    tabs: [
      { id: "home", label: "News Homepage", body: "The front page holds the latest feed and the sections readers return to." },
      { id: "featured", label: "Featured Stories", body: "Featured and trending stories are surfaced for quicker discovery." },
      { id: "article", label: "Article Reading", body: "Each story has its own page, published from the WordPress dashboard." },
      { id: "categories", label: "Category Pages", body: "Category navigation covers national, international, business, technology, sports, and entertainment." },
      { id: "epaper", label: "E-Paper Directory", body: "The e-paper section is the digital newspaper destination on the same site." },
      { id: "mobile", label: "Mobile Experience", body: "The same structure is laid out for desktop, tablet, and mobile." },
    ],
  },
  journey: {
    title: "The reader path",
    steps: [
      { id: "discover", title: "Discover news", body: "Start on the homepage feed." },
      { id: "categories", title: "Explore categories", body: "Move between beats without leaving the publication." },
      { id: "story", title: "Open a story", body: "Each article has its own page." },
      { id: "related", title: "Keep reading", body: "Featured, trending, and search stay on the same articles." },
      { id: "paper", title: "Open the e-paper", body: "The digital newspaper is a section of the site." },
    ],
  },
  architecture: {
    title: "How publishing is organised",
    lead: "Taken from the WordPress setup described for this publication. No extra publishing integrations are assumed.",
    nodes: [
      { title: "NEWSORA", body: "One WordPress publication." },
      { title: "News content", body: "Stories added from the WordPress dashboard." },
      { title: "Categories", body: "National, international, business, technology, sports, entertainment, and e-paper." },
      { title: "Pages", body: "Homepage, article pages, and the e-paper section." },
      { title: "Reading", body: "The same structure on desktop, tablet, and mobile." },
    ],
  },
  value: {
    title: "Making Digital News More Accessible and Organised.",
    points: [
      "Clear category organisation.",
      "More than one way to find a story.",
      "A consistent article page.",
      "The digital newspaper on the same site.",
      "A layout that fits a phone.",
    ],
  },
  technology: {
    title: "Technology",
    lead: "The stack recorded for this WordPress publication.",
    items: [
      { name: "WordPress", detail: "Editors publish from the dashboard." },
      { name: "PHP", detail: "The language WordPress runs on." },
      { name: "MySQL or MariaDB", detail: "The database named for this setup." },
      { name: "Gutenberg", detail: "The editor used in the theme." },
      { name: "Spectra", detail: "The block plugin used with the theme." },
    ],
  },
  cta: {
    title: "Have a Publishing Idea? Let's Bring It Online.",
    subtitle: "Commiters creates content-rich websites and digital publishing experiences built around your audience.",
    label: "Build Your Digital Platform",
    to: ROUTES.projectReadiness,
  },
} as const;
