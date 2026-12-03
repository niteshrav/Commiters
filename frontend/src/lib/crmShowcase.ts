import { MULTI_ROLE_CRM_LIVE_URL } from "./multiRoleCrmCaseStudyContent";
import { ROUTES } from "./routes";

const shot = (file: string) => `/assets/case-studies/crm/${file}?v=crm1`;

export const CRM_SHOWCASE = {
  hero: {
    kicker: "Multi-Role CRM & AI Chatbot",
    title: "Every Customer Conversation, Connected and Understood.",
    subtitle:
      "Discover how Commiters brought customer management, AI-powered assistance and team collaboration together through one connected platform.",
    primary: { label: "Start a Project With Commiters", to: ROUTES.projectReadiness },
    secondary: { label: "Open the live demo", href: MULTI_ROLE_CRM_LIVE_URL },
  },
  home: {
    src: shot("home-crop.jpg"),
    alt: "Customer Service Agent homepage with the assistant asking when an inquiry is closed",
  },
  challenge: {
    title: "Managing Customer Conversations Shouldn't Be Complicated.",
    lead: "The product is built for inquiries that need a record, a reply, and a clear owner.",
    points: [
      { title: "Customer information needs a record.", body: "Each inquiry is published with CRM context, so the conversation is not a loose message." },
      { title: "Several conversations need a queue.", body: "Customers, support agents, and management each see a different slice of the same inquiry list." },
      { title: "Repeated questions need a faster answer.", body: "CSA Assistant answers on the page, either as product help or from the playbook with sources." },
      { title: "The team needs clear responsibilities.", body: "The customer submits and approves. The agent replies. Management watches the wider queue." },
    ],
    image: { src: shot("flow.jpg"), alt: "Customer Service Agent page describing the inquiry lifecycle and assistant modes" },
  },
  solution: {
    title: "One Platform for Customers, Teams and AI Assistance.",
    lead: "These are the capabilities printed on the live product. Signed-in inquiry screens were not available when this page was prepared.",
    sections: [
      {
        id: "conversations",
        title: "Customer Conversations",
        points: ["Customer communication", "Conversation management", "Inquiry history"],
        body: "A customer submits an inquiry. It enters a queue with CRM context. The agent replies in the thread, and the customer keeps a personal inquiry history.",
        image: { src: shot("flow.jpg"), alt: "Published inquiry flow from customer submit to customer approval" },
      },
      {
        id: "ai",
        title: "AI Assistance",
        points: ["LLM product help", "RAG answers with sources"],
        body: "CSA Assistant has two modes. LLM gives context-aware product help for guests and signed-in people. RAG answers from playbook documents and shows Sources.",
        image: { src: shot("assistant.jpg"), alt: "CSA Assistant open on the login page with LLM and RAG modes" },
      },
      {
        id: "crm",
        title: "CRM Management",
        points: ["Customer information", "Inquiry records", "Team activity"],
        body: "The agent view includes the CRM context and the message thread. Management can search inquiries and see the unassigned queue. The product describes this store as a live Postgres CRM.",
        image: { src: shot("roles.jpg"), alt: "Customer, support agent, and management roles on the Customer Service Agent demo" },
      },
    ],
  },
  roles: {
    title: "Three roles. Three views of the same work.",
    lead: "The live demo publishes Customer, Support agent, and Management. It does not publish a separate administrator role.",
    items: [
      {
        id: "customer",
        title: "Customer",
        actions: ["Submit new queries", "Approve addressed cases", "Personal inquiry history"],
        body: "The customer opens a self-service view, tracks the inquiry, and is the person who approves closing it.",
      },
      {
        id: "agent",
        title: "Support agent",
        actions: ["Assigned inquiry queue", "CRM and message thread", "Workflow progress flags"],
        body: "The agent picks up assigned inquiries, replies in the thread, and marks progress toward customer sign-off.",
      },
      {
        id: "management",
        title: "Management",
        actions: ["Organization metrics", "Unassigned open count", "Search all inquiries"],
        body: "Management sees organization-wide figures, how many inquiries are still unassigned, and can search the full list.",
      },
    ],
    image: { src: shot("roles.jpg"), alt: "The three published demo roles and the actions listed for each" },
  },
  journey: {
    title: "How an inquiry moves",
    lead: "The assistant and the inquiry are separate. The assistant answers on the page. The inquiry closes only after the customer approves.",
    steps: [
      { id: "submit", title: "Customer message", body: "A new inquiry enters the queue with CRM context." },
      { id: "ai", title: "Assistant answer", body: "CSA Assistant can answer with LLM product help, or with a RAG answer that shows Sources." },
      { id: "agent", title: "Agent reply", body: "Support replies in the thread and marks the workflow progress." },
      { id: "approve", title: "Customer approval", body: "The inquiry closes as resolved only after the customer approves." },
    ],
  },
  inside: {
    title: "Inside the platform",
    lead: "Screens from the public product. The signed-in dashboards did not open during review.",
    tabs: [
      {
        id: "home",
        label: "Main Dashboard",
        image: { src: shot("home-crop.jpg"), alt: "Public Customer Service Agent introduction and assistant preview" },
        body: "The public page introduces the inquiry workspace, the assistant, and the three demo roles.",
      },
      {
        id: "customers",
        label: "Customer Management",
        image: { src: shot("roles.jpg"), alt: "Customer role card: submit queries, approve cases, and see inquiry history" },
        body: "Customer records in this product are the inquiries: a submission, a thread, and a history the customer can see.",
      },
      {
        id: "ai",
        label: "AI Chatbot",
        image: { src: shot("assistant.jpg"), alt: "CSA Assistant with LLM selected and RAG available" },
        body: "The assistant sits on the page. LLM is quick product help. RAG answers from documents and can show sources.",
      },
      {
        id: "threads",
        label: "Conversation Management",
        image: { src: shot("flow.jpg"), alt: "Four-step inquiry lifecycle on the Customer Service Agent site" },
        body: "A conversation is an inquiry thread: customer submit, agent reply, progress flags, then customer approval.",
      },
      {
        id: "roles",
        label: "Role-Based Dashboards",
        image: { src: shot("roles.jpg"), alt: "Role cards for customer, support agent, and management" },
        body: "Each role is published with its own actions. The dashboards themselves open after sign-in.",
      },
      {
        id: "reports",
        label: "Reports and Analytics",
        image: { src: shot("roles.jpg"), alt: "Management role card listing organization metrics and the unassigned queue" },
        body: "Management is the published reporting view: organization metrics, the unassigned count, and search across inquiries. No separate chart screen was available.",
      },
    ],
  },
  architecture: {
    title: "How the pieces fit",
    lead: "A business view of what the live product itself names. No extra systems are assumed.",
    nodes: [
      { title: "Pages", body: "The public site, sign-in, and CSA Assistant." },
      { title: "Roles", body: "Customer, support agent, and management." },
      { title: "CRM", body: "Inquiries, message threads, and CRM context." },
      { title: "Assistant", body: "LLM product help, or RAG answers with sources." },
      { title: "Records", body: "The product describes a live Postgres CRM." },
    ],
  },
  value: {
    title: "Better Conversations. More Organised Customer Management.",
    points: [
      "Customer inquiries stay in one queue.",
      "CRM context sits with the conversation.",
      "The assistant can answer from product help or from the playbook.",
      "Customer, agent, and management each have published responsibilities.",
      "An inquiry closes when the customer says it is resolved.",
    ],
  },
  technology: {
    title: "Technology",
    lead: "The live product prints this stack on its homepage.",
    items: [
      { name: "React", detail: "The application interface." },
      { name: "Express", detail: "Named with React and Postgres on the product." },
      { name: "PostgreSQL", detail: "Described on the product as the live CRM store." },
    ],
  },
  cta: {
    title: "Build a Better Customer Experience With AI.",
    subtitle: "Let's create a smarter way for your business to manage customers and support conversations.",
    label: "Start a Project With Commiters",
    to: ROUTES.projectReadiness,
  },
} as const;
