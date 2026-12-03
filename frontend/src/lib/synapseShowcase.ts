import { ROUTES } from "./routes";
import { SYNAPSE_LIVE_URL } from "./studioProducts";

const shot = (file: string) => `/assets/case-studies/synapse/${file}?v=synapse1`;

export const SYNAPSE_SHOWCASE = {
  hero: {
    kicker: "The company's single source of truth.",
    title: "Your Entire Business. Connected in One Place.",
    subtitle:
      "A unified business platform designed to bring employee records, daily operations, expenses and company policies together.",
    primary: { label: "Start a Project With Commiters", to: ROUTES.projectReadiness },
    secondary: { label: "Open Synapse", href: SYNAPSE_LIVE_URL },
  },
  loginShot: {
    src: shot("login.jpg"),
    alt: "Synapse sign-in page listing People, Work, Money, and Policy",
  },
  areas: [
    { id: "people", title: "People", line: "One Person. Employment is the seat." },
    { id: "work", title: "Work", line: "Leave, attendance, assets, requests." },
    { id: "money", title: "Money", line: "One ledger. Expenses and payroll post there." },
    { id: "policy", title: "Policy", line: "Named rules the company actually runs on." },
  ],
  challenge: {
    title: "When Every Department Uses a Different System, Work Gets Complicated.",
    lead: "Synapse is the company record for the work that usually sits in separate HR and accounts tools.",
    points: [
      { title: "Employee information is scattered.", body: "A person should not have to be re-entered in a separate HR app and a separate accounts app." },
      { title: "Daily attendance and leave need a home.", body: "Leave, attendance, assets, and requests are published as part of the same work record." },
      { title: "Expense and payroll records need one place.", body: "Expenses and payroll are published as posting to one ledger." },
      { title: "Company rules need to be named.", body: "Policy is described as the named rules the company actually runs on." },
    ],
    image: { src: shot("login.jpg"), alt: "Public Synapse page describing one record for people, work, and money" },
  },
  solution: {
    title: "Four Connected Areas. One Business System.",
    lead: "These are the four areas printed on the public Synapse pages. Working records open after an invite.",
    sections: [
      {
        id: "people",
        title: "People",
        points: ["Employee information", "Employment records", "Employee management"],
        body: "Each person has one Person record, and employment is the seat on that record. An admin adds the person and sends an invite code. The person chooses a password and does not create a separate company identity.",
        helps: "The business keeps one employee record instead of a separate HR identity and a separate accounts identity.",
        image: { src: shot("join.jpg"), alt: "Synapse invite page where an admin-added Person activates a login" },
      },
      {
        id: "work",
        title: "Work",
        points: ["Attendance", "Leave", "Assets", "Employee requests"],
        body: "The public product lists leave, attendance, assets, and requests together on the work area of the same company record.",
        helps: "Day-to-day activity has a named place on the person record, rather than a separate operations tool.",
        image: { src: shot("login.jpg"), alt: "Synapse public page with the Work area: leave, attendance, assets, and requests" },
      },
      {
        id: "money",
        title: "Money",
        points: ["Expenses", "Payroll", "Financial records"],
        body: "Expenses and payroll are published as posting to one ledger. The public pages do not describe bank connections or automatic payroll calculations.",
        helps: "Expense and payroll records are described as sharing the company money record.",
        image: { src: shot("login.jpg"), alt: "Synapse public page with the Money area: one ledger for expenses and payroll" },
      },
      {
        id: "policy",
        title: "Policy",
        points: ["Company rules", "Operational policies"],
        body: "Policy is the set of named rules the company runs on. The public pages do not describe a separate approval product.",
        helps: "Rules sit with the same record as people, work, and money.",
        image: { src: shot("login.jpg"), alt: "Synapse public page with the Policy area: named rules the company runs on" },
      },
    ],
  },
  workflow: {
    title: "How the record is organised",
    lead: "The public product describes one shared record. It does not describe automatic links between these areas.",
    steps: [
      { id: "records", title: "Employee Records", body: "A Person record, with employment as the seat." },
      { id: "work", title: "Attendance, Leave and Requests", body: "Leave, attendance, assets, and requests sit on that same record." },
      { id: "money", title: "Expenses and Payroll", body: "Expenses and payroll are published as posting to one ledger." },
      { id: "company", title: "Company-wide Business Records", body: "People, work, and money share the company record, under named policy." },
    ],
  },
  inside: {
    title: "Inside Synapse",
    lead: "The screens below are the public pages. Attendance, expenses, payroll, and policy records open after sign-in, so they are not shown here.",
    tabs: [
      {
        id: "people",
        label: "Employee Management",
        image: { src: shot("join.jpg"), alt: "Synapse page for activating a login from an admin invite" },
        body: "An admin adds a Person and sends an invite code. The person activates the login with the work email on that record.",
      },
      {
        id: "attendance",
        label: "Attendance & Leave",
        image: { src: shot("login.jpg"), alt: "Synapse sign-in page, where attendance and leave are listed under Work" },
        body: "Attendance and leave are part of the published Work area, together with assets and requests.",
      },
      {
        id: "expenses",
        label: "Expenses",
        image: { src: shot("login.jpg"), alt: "Synapse sign-in page, where expenses are listed under Money" },
        body: "Expenses are published as posting to the same ledger as payroll.",
      },
      {
        id: "payroll",
        label: "Payroll",
        image: { src: shot("login.jpg"), alt: "Synapse sign-in page, where payroll is listed under Money" },
        body: "Payroll is published on that same ledger. No payroll calculation or payout method is described on the public pages.",
      },
      {
        id: "policy",
        label: "Company Policies",
        image: { src: shot("login.jpg"), alt: "Synapse sign-in page, where Policy is named rules the company runs on" },
        body: "Policy is the named rules the company actually runs on.",
      },
      {
        id: "requests",
        label: "Requests and Approvals",
        image: { src: shot("reset.jpg"), alt: "Synapse password reset page for the work email on a Person record" },
        body: "Requests are part of the published Work area. The public pages do not show a separate approvals screen.",
      },
    ],
  },
  access: {
    title: "Sign in as a Person in the company.",
    lead: "The public product describes two access paths. It does not publish separate views for management, HR, finance, and employees.",
    roles: [
      { title: "Admin", body: "Adds a person and sends an invite code. The person does not create a company identity on their own." },
      { title: "Person", body: "Signs in with the work email on the Person record. First access is by invite, not an open signup." },
    ],
    image: { src: shot("reset.jpg"), alt: "Synapse reset page for the work email on a Person record" },
  },
  architecture: {
    title: "One operating record",
    lead: "Four areas, described on the product itself, making up the company record.",
    center: "Synapse",
  },
  value: {
    title: "Better Visibility Across Everyday Business Operations.",
    points: [
      "Organised employee information.",
      "Easier attendance and leave management.",
      "Connected expense and payroll records.",
      "Clearer company policies.",
      "Requests kept with the work record.",
    ],
  },
  technology: {
    title: "Technology",
    lead: "Verified from the live Synapse application. The inner records are behind sign-in, so this list stays with what the public app shows.",
    items: [
      { name: "Next.js", detail: "The live site serves Next.js application assets." },
      { name: "Invite access", detail: "An admin invite code activates the login. This is not an open signup." },
      { name: "Work email", detail: "Sign-in and password reset use the email on the Person record. A reset link expires in one hour." },
    ],
  },
  cta: {
    title: "Bring Your Business Operations Together.",
    subtitle: "Let's build a connected system around the way your organisation works.",
    label: "Start a Project With Commiters",
    to: ROUTES.projectReadiness,
  },
} as const;
