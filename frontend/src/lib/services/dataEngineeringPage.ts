import type { ServiceFeature } from "./types";

export const DATA_ENGINEERING_FEATURES: ServiceFeature[] = [
  {
    title: "Data Pipeline Development",
    description: "A scheduled job that moves records from one tool to another, without someone exporting a file.",
    icon: "automation",
  },
  {
    title: "Data Warehousing",
    description: "One place the team can look up the numbers, instead of a new spreadsheet each month.",
    icon: "scale",
  },
  {
    title: "Big Data Engineering",
    description: "Handling volumes that are too large for one ordinary database job.",
    icon: "performance",
  },
  {
    title: "Data Integration",
    description: "Records from different tools, brought onto one shared definition.",
    icon: "maintain",
  },
  {
    title: "Data Quality & Governance",
    description: "Checks, access rules, and a named owner before a bad record spreads.",
    icon: "secure",
  },
  {
    title: "Cloud Data Engineering",
    description: "The same work on AWS, Azure, or Google Cloud, including a move from the current setup.",
    icon: "mvp",
  },
  {
    title: "Data Analytics & BI",
    description: "Numbers prepared for the reports people already open in Power BI, Tableau, or Looker.",
    icon: "seo",
  },
  {
    title: "AI & ML Data Infrastructure",
    description: "A clean set of records prepared for an AI or a prediction model.",
    icon: "ai",
  },
];
