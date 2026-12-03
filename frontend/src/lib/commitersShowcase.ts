import { ROUTES } from "./routes";

const shot = "/assets/case-studies/commiters-showcase";
const light = "?v=light";

export const COMMITERS_SHOWCASE = {
  hero: {
    kicker: "Commiters.com",
    title: "More Than a Website. A Better Way to Connect Businesses With Technology.",
    subtitle:
      "Discover how Commiters brings services, solutions, projects and business enquiries together through one connected digital experience.",
    image: `${shot}/home.jpg${light}`,
    imageAlt: "The Commiters homepage, with services, selected work, and a way to start a project.",
    cta: "Start a Project",
    ctaTo: ROUTES.projectReadiness,
    liveLabel: "Open the live website",
    liveTo: ROUTES.home,
  },
  challenge: {
    title: "Making Complex Digital Services Easier to Understand.",
    lead: "Commiters offers websites, software, AI, and operations work. The site had to make that range easy to read before a visitor is asked to talk about a project.",
    image: `${shot}/services.jpg${light}`,
    imageAlt: "The Commiters services page, listing websites, software, and AI.",
    points: [
      { title: "Present the services clearly", body: "Websites, online stores, software, AI, and operations work sit on one services page." },
      { title: "Help visitors understand the solutions", body: "Each offer says what it does for the business, in plain language." },
      { title: "Make requirements easier to name", body: "The homepage pairs a familiar business problem with the service that fits it." },
      { title: "Show real projects", body: "Selected work links to case studies of work that has actually been published." },
      { title: "Give a clear way to begin", body: "A visitor can start with the Project Readiness Checker or send a contact enquiry." },
    ],
  },
  approach: {
    title: "Start With the Business Need. Not the Technical Details.",
    lead: "The website walks a visitor from the work they need done to a conversation about a project.",
    steps: [
      {
        id: "need",
        title: "Understand the Business Need.",
        body: "The homepage opens with the kind of work a company wants done, so a visitor can recognise their own situation first.",
      },
      {
        id: "services",
        title: "Explore Relevant Services.",
        body: "Services are grouped so someone can move from a website or store to custom software, AI workflows, or operations support.",
      },
      {
        id: "projects",
        title: "Discover Real Projects.",
        body: "Selected work shows published projects, with a case study for each one, including this website.",
      },
      {
        id: "conversation",
        title: "Start a Project Conversation.",
        body: "The Project Readiness Checker turns an idea into a brief. The contact page is there when the visitor is ready to write.",
      },
    ],
  },
  explore: {
    title: "Explore the website",
    lead: "Each view is a screenshot of the live Commiters website.",
    tabs: [
      {
        id: "home",
        label: "Homepage",
        image: `${shot}/home.jpg${light}`,
        alt: "Commiters homepage.",
        body: "The homepage introduces the work, the services, selected projects, and the next step.",
      },
      {
        id: "services",
        label: "Services",
        image: `${shot}/services.jpg${light}`,
        alt: "Commiters services page.",
        body: "Services lists websites, stores, software, AI, WordPress, insurance, marketing, and data work.",
      },
      {
        id: "industries",
        label: "Industries",
        image: `${shot}/industries.jpg${light}`,
        alt: "Industry-based solutions on the Commiters services page.",
        body: "The same services are grouped for education, healthcare, retail, hospitality, travel, and other industries.",
      },
      {
        id: "work",
        label: "Selected Work",
        image: `${shot}/work.jpg${light}`,
        alt: "The Commiters selected-work portfolio.",
        body: "Selected work is the portfolio of published projects, each with a case study.",
      },
      {
        id: "contact",
        label: "Contact",
        image: `${shot}/contact.jpg${light}`,
        alt: "The Commiters contact form.",
        body: "Contact collects a name, email, project type, and a short summary of the work.",
      },
    ],
  },
  problems: {
    title: "From problem to solution",
    lead: "These are the pairings already published on the Commiters homepage and services pages.",
    items: [
      {
        id: "website",
        problem: "Need a professional website",
        solution: "Websites & E-commerce",
        body: "The site points this need to business websites, portals, and online stores.",
      },
      {
        id: "tools",
        problem: "Work spread across different tools",
        solution: "Custom Software & Business Platforms",
        body: "The published path is custom software and business platforms the team uses in one place.",
      },
      {
        id: "tasks",
        problem: "Repetitive daily tasks",
        solution: "AI & Workflow Automation",
        body: "AI and workflow systems are presented for repeated work, with a person still able to approve the important step.",
      },
      {
        id: "improve",
        problem: "Existing application needs improvement",
        solution: "Product Improvement",
        body: "Improve an Existing Product is a published solution for an application that already exists.",
      },
      {
        id: "ops",
        problem: "Need reliable application operations",
        solution: "Cloud & DevOps",
        body: "Cloud and DevOps is the published path for hosting and keeping an application running.",
      },
    ],
  },
  structure: {
    title: "The website structure",
    lead: "Each section has a job. Together they move a visitor from understanding the offer to getting in touch.",
    nodes: [
      {
        id: "services",
        title: "Services",
        body: "Shows what Commiters can build, from a website to software and AI.",
      },
      {
        id: "industries",
        title: "Industries",
        body: "Regroups those services around the industries the studio already works with.",
      },
      {
        id: "work",
        title: "Selected Work",
        body: "Shows published projects so a visitor can see the kind of work behind the offer.",
      },
      {
        id: "solutions",
        title: "Business Solutions",
        body: "Matches a familiar business problem with the service that fits it.",
      },
      {
        id: "enquiry",
        title: "Project Enquiry",
        body: "Continues into the Project Readiness Checker or the contact form.",
      },
    ],
  },
  features: {
    title: "Real website features",
    lead: "These are pages and tools already on the Commiters website.",
    items: [
      {
        title: "Business-focused service discovery",
        body: "A visitor can scan the services and open the one that matches the work they need.",
        value: "The offer is easier to compare before a conversation starts.",
        image: `${shot}/services.jpg${light}`,
        alt: "Services listed on Commiters.",
      },
      {
        title: "Industry-specific solutions",
        body: "Education, healthcare, retail, hospitality, and travel each show the services used in that industry.",
        value: "A company can see itself in the work, rather than reading a generic list.",
        image: `${shot}/industries.jpg${light}`,
        alt: "Industry groups on the Commiters services page.",
      },
      {
        title: "Selected project portfolio",
        body: "The work page collects published projects and links each one to its case study.",
        value: "Proof of the work sits next to the services.",
        image: `${shot}/work.jpg${light}`,
        alt: "Selected work on Commiters.",
      },
      {
        title: "Project Readiness Checker",
        body: "The checker asks what kind of product is needed, who it is for, and what is slow or manual today.",
        value: "An idea becomes a clearer brief before development is discussed.",
        image: `${shot}/readiness.jpg${light}`,
        alt: "The Project Readiness Checker on Commiters.",
      },
      {
        title: "Contact and enquiry journey",
        body: "The contact form asks for the project type and a short summary. The services page also has a scoping form.",
        value: "A visitor always has a direct way to start the conversation.",
        image: `${shot}/contact.jpg${light}`,
        alt: "The contact enquiry form on Commiters.",
      },
      {
        title: "Frequently asked questions",
        body: "The FAQ page answers questions about delivery, technology, pricing, and NDAs.",
        value: "Common questions are answered before a call.",
        image: `${shot}/faq.jpg${light}`,
        alt: "The Commiters frequently asked questions page.",
      },
    ],
  },
  value: {
    title: "A Website Designed Around the Customer Journey.",
    items: [
      { title: "Clearer service presentation", body: "Services are named in business language and grouped on one page." },
      { title: "Easier solution discovery", body: "A problem on the homepage leads to the service that addresses it." },
      { title: "Better project understanding", body: "The readiness checker asks for the product, the people, and the current problem." },
      { title: "Stronger project showcase", body: "Selected work and case studies show published projects." },
      { title: "Simpler enquiry journey", body: "Contact and the readiness checker are the two ways to begin." },
    ],
  },
  technology: {
    title: "Technology and implementation",
    lead: "The public site is a React application. The business story above is the point of the page. The stack is here for anyone who wants it.",
    items: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "MongoDB"],
  },
  cta: {
    title: "Your Business Deserves a Better Digital Experience.",
    subtitle: "Let's turn your business requirements into a clear, practical digital solution.",
    label: "Start a Project",
    to: ROUTES.projectReadiness,
  },
} as const;
