import { PROSPECTIQ_LIVE_URL } from "./prospectIqCaseStudyContent";
import { ROUTES } from "./routes";

const shot = "/assets/case-studies/prospectiq";

export const PROSPECTIQ_SHOWCASE = {
  hero: {
    kicker: "ProspectIQ AI · Loan prospect intelligence",
    title: "Turn Business Data Into Better Sales Opportunities.",
    subtitle:
      "Discover how Commiters explored AI-powered prospect intelligence to make customer discovery and sales research more organised.",
    note: "The hosted prototype uses synthetic banking data. A calculated score stays in charge. Gemini explains it and does not approve or reject a loan.",
  },
  images: {
    dashboard: {
      src: `${shot}/dashboard.jpg?v=piq1`,
      alt: "ProspectIQ executive dashboard with 15 synthetic prospects, lead quality, and portfolio risk",
    },
    pipeline: {
      src: `${shot}/pipeline.jpg?v=piq1`,
      alt: "ProspectIQ ranked prospect pipeline with customer, loan type, score, and repayment capacity",
    },
    assessment: {
      src: `${shot}/assessment.jpg?v=piq1`,
      alt: "ProspectIQ customer assessment for the synthetic sample Rakesh Singh",
    },
    agents: {
      src: `${shot}/agents.jpg?v=piq1`,
      alt: "ProspectIQ Google ADK sequential agent workflow on the hosted prototype",
    },
    mobile: {
      src: `${shot}/mobile.jpg?v=piq1`,
      alt: "ProspectIQ executive dashboard on a narrow screen",
    },
  },
  floats: [
    { label: "Sample lead score", value: "89.3" },
    { label: "Quality · risk", value: "High · Low" },
    { label: "Suggested EMI", value: "₹26,000" },
  ],
  challenge: {
    title: "Finding the Right Customer Shouldn't Take Hours of Research.",
    lead: "A lending team still has to see who is worth a closer look before anyone talks about a product.",
    points: [
      { title: "The right prospect is hard to pick out.", body: "The prototype holds 15 synthetic prospects. Quality, risk, and score are what separate a priority case from the rest of the list." },
      { title: "The customer file is more than a name.", body: "Monthly income, disposable income, suggested EMI, and repayment capacity sit on the customer view." },
      { title: "Someone has to be first.", body: "The hosted sample names Rakesh Singh, CUST005, as the priority prospect, with a lead score of 89.3." },
      { title: "Research needs one list.", body: "Search, loan type, lead quality, risk, and a minimum score filter the same pipeline." },
      { title: "A score is not a decision.", body: "The page says final lending decisions still need policy, consent, documents, a credit-bureau check, and a person." },
    ],
  },
  solution: {
    title: "A Smarter Way to Discover Potential Customers.",
    sections: [
      { id: "discover", title: "Prospect Discovery", body: "Search by name or customer ID. Filter Auto, Home, Mortgage, and Personal loans, plus lead quality, risk, and a minimum score." },
      { id: "profile", title: "Customer Profile", body: "A selected customer shows income, disposable income, suggested EMI, and repayment capacity. This is a customer file, not a company directory." },
      { id: "ai", title: "AI-Powered Insights", body: "Gemini and Google ADK explain the calculated result through five specialist agents in a fixed order. They do not replace the score." },
      { id: "qualify", title: "Lead Qualification", body: "Each prospect has a lead score, a quality of High, Medium, or Low, and a risk category." },
      { id: "fit", title: "Product Fit", body: "The decision panel lists eligible products and a next best action. For the sample priority prospect, the requested product is a mortgage loan." },
    ],
  },
  samples: [
    { id: "CUST005", name: "Rakesh Singh", loan: "Mortgage Loan", score: "89.3", quality: "High", risk: "Low", income: "₹150,000", disposable: "₹65,000", emi: "₹26,000", capacity: "Strong", fit: "Mortgage Loan, Pre-approved Personal Loan, Premium Credit Line, Home Loan Top-up" },
    { id: "CUST008", name: "Kavita Joshi", loan: "Personal Loan", score: "84.7", quality: "High", income: "₹93,000", disposable: "₹52,000", emi: "₹20,800", capacity: "Moderate" },
    { id: "CUST014", name: "Meena Iyer", loan: "Home Loan", score: "84.2", quality: "High", income: "₹102,000", disposable: "₹50,000", emi: "₹20,000", capacity: "Moderate" },
    { id: "CUST003", name: "Amit Jain", loan: "Home Loan", score: "81.5", quality: "High", income: "₹125,000", disposable: "₹53,000", emi: "₹21,200", capacity: "Moderate" },
    { id: "CUST010", name: "Anjali Gupta", loan: "Auto Loan", score: "76.5", quality: "High", income: "₹68,000", disposable: "₹38,000", emi: "₹15,200", capacity: "Moderate" },
    { id: "CUST001", name: "Rahul Sharma", loan: "Personal Loan", score: "76.2", quality: "High", income: "₹85,000", disposable: "₹43,000", emi: "₹17,200", capacity: "Moderate" },
    { id: "CUST006", name: "Sunita Rao", loan: "Personal Loan", score: "70.8", quality: "Medium", income: "₹72,000", disposable: "₹36,000", emi: "₹14,400", capacity: "Moderate" },
    { id: "CUST013", name: "Suresh Kumar", loan: "Mortgage Loan", score: "69.5", quality: "Medium", income: "₹135,000", disposable: "₹43,000", emi: "₹17,200", capacity: "Moderate" },
    { id: "CUST002", name: "Priya Mehta", loan: "Auto Loan", score: "63.8", quality: "Medium", income: "₹62,000", disposable: "₹24,000", emi: "₹9,600", capacity: "Weak" },
  ],
  loans: ["Any loan", "Mortgage Loan", "Home Loan", "Personal Loan", "Auto Loan"],
  inside: {
    title: "Inside ProspectIQ",
    tabs: [
      { id: "dashboard", label: "Executive Dashboard", image: "dashboard", body: "The front of the prototype: 15 prospects, 6 high-quality leads, 7 low-risk, 3 high-risk, and an average score of 65.8. These counts belong to the synthetic sample." },
      { id: "pipeline", label: "Prospect Pipeline", image: "pipeline", body: "The ranked list shows customer, requested loan, score, quality, income, EMI, and repayment capacity. The pipeline can be downloaded." },
      { id: "assessment", label: "Customer Assessment", image: "assessment", body: "Pick a customer and read the score beside income and EMI. A button can generate the Gemini report and download a customer summary." },
      { id: "agents", label: "Agent Architecture", image: "agents", body: "Five agents run in order and pass each result through shared ADK session state: Prospect Intelligence, Repayment Capacity, Loan Recommendation, Underwriting Assistant, and Decision Report." },
      { id: "mobile", label: "Mobile", image: "mobile", phone: true, body: "The same executive view stacks on a narrow screen, with the filters tucked into the side panel." },
    ],
  },
  journey: {
    title: "How a prospect is reviewed",
    steps: [
      { id: "target", title: "Define your target", body: "Choose a loan type, a quality band, a risk band, and a minimum score." },
      { id: "discover", title: "Discover prospects", body: "Search the sample list or open the ranked pipeline." },
      { id: "understand", title: "Understand the customer", body: "Read income, disposable income, suggested EMI, and repayment capacity." },
      { id: "fit", title: "Identify the product fit", body: "See eligible products and the next best action for that customer." },
      { id: "organise", title: "Organise the review", body: "Download the pipeline or the customer summary. A person still reviews before any lending decision." },
    ],
  },
  architecture: {
    title: "How the prototype is organised",
    lead: "The sequence printed on the Agent Architecture tab. No extra data feeds are assumed.",
    nodes: [
      { title: "Prospect snapshot", body: "The deterministic score, quality, and risk." },
      { title: "Prospect Intelligence", body: "Intent and quality class." },
      { title: "Repayment Capacity", body: "Affordability and suggested EMI." },
      { title: "Loan Recommendation", body: "Eligible products and the next action." },
      { title: "Underwriting Assistant", body: "Risk context for a person to review." },
      { title: "Decision Report", body: "A report the team can download. Not an approval." },
      { title: "Dashboard", body: "Streamlit shows the result. Shared ADK session state carries each step." },
    ],
  },
  value: {
    title: "Less Time Searching. More Time Understanding Opportunities.",
    points: [
      "One ranked pipeline for the sample portfolio.",
      "Income, EMI, and repayment capacity on the same customer view.",
      "A score that stays calculated while Gemini explains it.",
      "Loan type, quality, risk, and minimum score in the same filters.",
      "A person still reviews before a lending decision.",
    ],
  },
  technology: {
    title: "Technology",
    lead: "Printed on the hosted prototype.",
    items: ["Python", "Streamlit", "Google ADK", "Gemini", "Vertex AI", "Cloud Run"],
  },
  cta: {
    title: "Find Better Opportunities for Your Business.",
    subtitle: "Let's build intelligent business tools that turn information into practical decisions.",
    label: "Start a Project With Commiters",
    to: ROUTES.projectReadiness,
    secondary: "Open the live prototype",
    secondaryHref: PROSPECTIQ_LIVE_URL,
  },
} as const;
