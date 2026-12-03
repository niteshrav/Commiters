import { ROUTES } from "./routes";

export const AI_SUMMARIZER_SHOWCASE = {
  hero: {
    kicker: "AI Summarizer · Document proof of concept",
    title: "Turn Complex Documents Into Clear, Actionable Information.",
    subtitle:
      "How Commiters explored AI-powered document processing to make lengthy information easier to understand, organise and use.",
    note: "This is a proof of concept. A public product address is not part of the project. The diagram is from the project materials. The sample invoice below is written for this page.",
  },
  image: {
    src: "/assets/case-studies/ai-summarizer-execution-visual.png",
    alt: "Project diagram titled Execution Strategy, showing how a PDF is split, processed, and checked against the source text",
  },
  challenge: {
    title: "Important Information Shouldn't Get Lost in Long Documents.",
    lead: "The study starts from long operational documents, including invoices, receipts, and GST records.",
    items: [
      {
        title: "Lengthy documents take time to review.",
        body: "A multi-page PDF still has to be read before anyone can act on it.",
      },
      {
        title: "Important information can be difficult to locate.",
        body: "Amounts, dates, and line items sit among headings and tables.",
      },
      {
        title: "Manually organising information can be repetitive.",
        body: "The same details are copied out of each packet by hand.",
      },
      {
        title: "A clearer reading of the document was the goal.",
        body: "The proof of concept turns the packet into a short brief and a structured record.",
      },
    ],
  },
  solution: {
    title: "One Document. A Clearer Understanding.",
    sections: [
      {
        id: "read",
        kicker: "Read",
        title: "Document input and processing",
        body: "A long PDF is read in order and split into pieces without losing the link between headings and tables.",
      },
      {
        id: "understand",
        kicker: "Understand",
        title: "A short brief",
        body: "The request goes through a checked connection. Two checks apply, and the AI only reaches what that request is allowed to reach.",
      },
      {
        id: "organise",
        kicker: "Organise",
        title: "A structured record",
        body: "The answer comes back in a fixed shape, then it is compared with the original text.",
      },
    ],
  },
  transform: {
    title: "From a Document to a Record",
    lead: "Demonstration data on this page. It is not a result from a running model.",
    document: {
      label: "Sample document",
      title: "GST invoice",
      supplier: "Harbour Stationery",
      number: "SAMPLE-1042",
      date: "12 March 2026",
      amount: "₹18,400",
    },
    stages: [
      {
        id: "document",
        title: "Original document",
        body: "The sample is a GST invoice with a supplier, a number, a date, and an amount.",
      },
      {
        id: "processing",
        title: "Processing",
        body: "The study describes splitting the PDF in order, then sending the request through the checked connection.",
      },
      {
        id: "summary",
        title: "Sample brief",
        body: "A stationery invoice for ₹18,400, dated 12 March 2026. This sentence is written for the demonstration.",
      },
      {
        id: "structured",
        title: "Structured output",
        body: "Supplier, invoice number, date, and amount sit in separate fields, ready to compare with the sample text.",
      },
    ],
  },
  inside: {
    title: "Inside the Study",
    lead: "These notes follow the written proof of concept. They are not captured application screens.",
    tabs: [
      {
        id: "input",
        label: "Document input",
        body: "The materials describe invoices, receipts, and GST records as the documents being read.",
      },
      {
        id: "preview",
        label: "How the file is read",
        body: "The PDF is split into pieces while headings and tables stay connected.",
      },
      {
        id: "summary",
        label: "The brief",
        body: "The intended result is a short brief someone can act on, instead of another unread packet.",
      },
      {
        id: "fields",
        label: "Structured information",
        body: "The answer is held in a fixed shape and compared with the original text.",
      },
    ],
  },
  journey: {
    title: "How a Document Moves Through",
    lead: "The path written in the study.",
    steps: [
      {
        id: "read",
        title: "Read the file",
        body: "A long PDF is taken in order.",
      },
      {
        id: "process",
        title: "Keep the structure",
        body: "Headings and tables stay linked while the file is split.",
      },
      {
        id: "governed",
        title: "Ask through the checked connection",
        body: "Two checks, and permission for that request only, keep the AI inside the connection it was given.",
      },
      {
        id: "summary",
        title: "Write the brief",
        body: "The packet becomes a short brief.",
      },
      {
        id: "output",
        title: "Check the structured answer",
        body: "The fixed-shape answer is compared with the original text.",
      },
    ],
  },
  architecture: {
    title: "AI That Works Within a Structured Process.",
    items: [
      {
        title: "Document ingestion",
        body: "Invoices, receipts, and GST records are read page by page.",
      },
      {
        title: "A checked connection",
        body: "Each request uses MCP, with two checks before it runs.",
      },
      {
        title: "A fixed answer shape",
        body: "Pydantic and FastAPI are named for the structured answer.",
      },
      {
        title: "Where it runs",
        body: "The study names Google Cloud Run and Vertex AI. An earlier page composition names Google ADK and Google Cloud.",
      },
    ],
  },
  tech: {
    title: "Technology",
    lead: "Names recorded on this study. The summarizer application is not in this website repository.",
    items: ["Python 3.11", "MCP", "Google Cloud Run", "Vertex AI", "Pydantic", "FastAPI"],
    note: "An earlier page composition also names Google ADK.",
  },
  outcomes: {
    title: "Making Document Information Easier to Work With.",
    lead: "What the study records. The documented duration is 4 weeks.",
    items: [
      {
        title: "Document processing",
        body: "A written path for reading a long PDF without dropping headings and tables.",
      },
      {
        title: "A short brief",
        body: "The proof of concept is aimed at a brief a person can act on.",
      },
      {
        title: "Structured output",
        body: "The answer has a fixed shape and is compared with the source text.",
      },
      {
        title: "A governed path",
        body: "Requests stay inside a checked connection, with two checks and limited access.",
      },
    ],
  },
  cta: {
    title: "Let's Make Complex Business Work Simpler.",
    body: "Commiters builds practical AI solutions that turn information into useful business outcomes.",
    label: "Start a Project With Commiters",
    to: ROUTES.projectReadiness,
  },
} as const;
