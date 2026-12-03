import { ROUTES } from "./routes";
import { TERMINAL_LIVE_URL } from "./studioProducts";

const shot = (file: string) => `/assets/case-studies/terminal/${file}?v=terminal1`;

export const TERMINAL_SHOWCASE = {
  hero: {
    kicker: "Hire like we ship. Teach like we review.",
    title: "One Standard. From Hiring to High-Quality Delivery.",
    subtitle:
      "Discover how Commiters brings candidate assessment, team onboarding and practical engineering learning together through one connected platform.",
    primary: { label: "Explore More Commiters Projects", to: ROUTES.caseStudies },
    secondary: { label: "Open Terminal", href: TERMINAL_LIVE_URL },
  },
  homeShot: {
    src: shot("home.jpg"),
    alt: "Commiters Terminal homepage: how the company hires and trains",
  },
  scorecard: {
    label: "Hiring record",
    note: "The same three fields on every candidate record.",
    fields: ["Technical assessment", "Communication assessment", "Evaluation verdict"],
  },
  challenge: {
    title: "Building a Consistent Engineering Team Takes More Than Hiring.",
    lead: "A strong hire still needs a shared way of working. Terminal keeps the decision, the first weeks, and the teaching material on one standard.",
    points: [
      {
        title: "Recruitment decisions need a structure",
        body: "A conversation alone is a weak record. Terminal uses timed assessments and a written scorecard so the hiring decision can be reviewed.",
      },
      {
        title: "New engineers need the company standard",
        body: "Joining a team should not mean guessing how work is written, reviewed, and delivered. Role-based guides make that standard visible from the start.",
      },
      {
        title: "Practical knowledge needs a home",
        body: "Notes that live in private chats are hard to reuse. Terminal keeps the courses the team actually reviews against in one learning centre.",
      },
    ],
    image: {
      src: shot("about.jpg"),
      alt: "Terminal About page describing recruitment, onboarding, and learning",
    },
  },
  approach: {
    title: "One Connected Journey. Three Important Disciplines.",
    lead: "Screening, evaluation, onboarding, and learning stay on the same path. Each step uses a capability published on Terminal.",
    steps: [
      {
        id: "screen",
        title: "Candidate Screening",
        body: "Timed assessments and coding exercises. The public product also records integrity events during a screen.",
      },
      {
        id: "evaluate",
        title: "Evaluation",
        body: "Technical skills, communication, and an assessment verdict sit together on the hiring record.",
      },
      {
        id: "onboard",
        title: "Onboarding",
        body: "Role-based SOPs, day-by-day guides, and skill validation after someone joins.",
      },
      {
        id: "learn",
        title: "Learning",
        body: "Courses and practical engineering knowledge, written for the work the team ships.",
      },
    ],
  },
  showcase: {
    title: "The platform, section by section",
    lead: "These views are from the public Terminal site. Assessment workspaces open after sign-in, so they are not shown here.",
    tabs: [
      {
        id: "recruitment",
        label: "Recruitment",
        image: { src: shot("careers.jpg"), alt: "Terminal careers page with no internships currently open" },
        points: ["Candidate assessment", "Timed tests", "Coding exercises", "Candidate evaluation"],
        explanation:
          "Candidates apply for the same roles listed on commiters.com, then take a screen on Terminal. The careers page currently says no roles are open.",
        value: "Hiring stays tied to the work, with a record of the assessment instead of an informal impression.",
      },
      {
        id: "scorecards",
        label: "Scorecards",
        image: { src: shot("about.jpg"), alt: "Terminal About page explaining scorecards and structured interviews" },
        points: ["Technical assessment", "Communication assessment", "Evaluation verdict"],
        explanation:
          "Terminal describes scorecards as the replacement for a vibe check. Technical skill, communication, and a verdict are the published fields on the hiring record.",
        value: "A hiring decision can be explained with the same three parts every time.",
      },
      {
        id: "onboarding",
        label: "Onboarding",
        image: { src: shot("home.jpg"), alt: "Terminal homepage with the onboarding description beside recruitment and learning" },
        points: ["Role-based SOPs", "Learning tracks", "Skill validation"],
        explanation:
          "The homepage describes day-by-day video, SOPs, and guides. The About page adds role-based SOP tracks, so a new hire can see how the team writes, reviews, and delivers.",
        value: "People start from the company standard instead of reconstructing it from conversations.",
      },
      {
        id: "learning",
        label: "Learning Centre",
        image: { src: shot("courses.jpg"), alt: "Terminal homepage course cards for Production Next.js and TypeScript Fundamentals" },
        points: ["TypeScript Fundamentals", "Production Next.js", "Practical delivery knowledge"],
        explanation:
          "The learning centre publishes two courses: TypeScript Fundamentals, an open course, and Production Next.js, a paid masterclass. Both are taught by Devika Nair.",
        value: "Practical engineering knowledge stays available to the team in one place.",
      },
    ],
  },
  disciplines: {
    hire: {
      kicker: "Hire Better",
      title: "A screen that looks like the job.",
      body: "Recruitment on Terminal is a timed assessment mapped to the work, with coding exercises and a structured interview. Integrity events are part of the published screen.",
      image: { src: shot("careers.jpg"), alt: "Public Terminal careers page used for applications before screening" },
    },
    onboard: {
      kicker: "Onboard Better",
      title: "The first weeks follow the same bar as client work.",
      steps: [
        { title: "Role-based SOPs", body: "A hire can see how the team writes, reviews, and delivers." },
        { title: "Day-by-day guides", body: "Video and written guides cover the start of the role." },
        { title: "Skill validation", body: "The onboarding track checks the skills the role needs." },
      ],
    },
    learn: {
      kicker: "Learn Better",
      title: "Courses the team reviews against.",
      body: "Learning is not a separate catalog. The notes and masterclasses come from the engineers who run client work.",
      image: { src: shot("course-next.jpg"), alt: "Production Next.js course page on Commiters Terminal" },
    },
  },
  learning: {
    title: "Learning Centre",
    lead: "Both courses are published on Terminal. Chapter and lesson names below are the ones shown on the public course pages.",
    courses: [
      {
        id: "typescript",
        title: "TypeScript Fundamentals",
        kind: "Open course",
        description: "A free micro-course on narrowing, generics, and designing APIs that stay honest at the edges.",
        meta: "1 chapter · 95 min · Devika Nair",
        chapter: "The type system you actually use",
        lessons: [
          { title: "Narrowing without ceremony", length: "14 min" },
          { title: "Generics as contracts", length: "16 min" },
        ],
        image: { src: shot("course-ts.jpg"), alt: "TypeScript Fundamentals course page on Commiters Terminal" },
      },
      {
        id: "next",
        title: "Production Next.js",
        kind: "Masterclass",
        description: "Paid masterclass covering Auth.js, Prisma on Neon, caching, and how we ship Terminal itself.",
        meta: "1 chapter · 420 min · Devika Nair",
        chapter: "Critical path",
        lessons: [{ title: "JWT sessions and RBAC", length: "22 min" }],
        image: { src: shot("course-next.jpg"), alt: "Production Next.js masterclass page on Commiters Terminal" },
      },
    ],
  },
  architecture: {
    title: "How the platform fits together",
    lead: "One path, from the first screen to the standard the team keeps using.",
    nodes: [
      { id: "terminal", title: "Commiters Terminal", body: "The company system for hiring, onboarding, and teaching." },
      { id: "screen", title: "Candidate Screening", body: "Timed assessments and coding exercises for open roles." },
      { id: "evaluate", title: "Structured Evaluation", body: "Technical skill, communication, and a verdict on one record." },
      { id: "onboard", title: "Team Onboarding", body: "Role-based SOPs, guides, and skill validation." },
      { id: "learn", title: "Continuous Learning", body: "Courses and notes the team reviews against on delivery." },
      { id: "standard", title: "Shared Engineering Standards", body: "The same bar, from the hiring decision through daily work." },
    ],
  },
  value: {
    title: "Consistency in Every Stage of Engineering.",
    points: [
      "More structured candidate evaluation.",
      "Clearer hiring decisions.",
      "Better-prepared team members.",
      "Shared working standards.",
      "Easier access to internal learning materials.",
    ],
  },
  technology: {
    title: "Technology",
    lead: "Taken from the live Terminal application and the masterclass that describes how Terminal is shipped.",
    items: [
      { name: "Next.js", detail: "The live site serves Next.js application assets." },
      { name: "Auth.js", detail: "Named in the Production Next.js masterclass about shipping Terminal." },
      { name: "Prisma on Neon", detail: "Named in that same masterclass, with caching." },
      { name: "Vercel", detail: "The public application is hosted at the Terminal address." },
    ],
  },
  cta: {
    title: "Great Products Start With Great Engineering Practices.",
    subtitle: "See how Commiters builds practical systems that bring people, processes and technology together.",
    label: "Explore More Commiters Projects",
    to: ROUTES.caseStudies,
  },
} as const;
