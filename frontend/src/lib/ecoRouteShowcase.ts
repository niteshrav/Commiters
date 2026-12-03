import { ECOROUTE_LIVE_URL } from "./ecoRouteCaseStudyContent";
import { ROUTES } from "./routes";

const shot = "/assets/case-studies/ecoroute";

export const ECOROUTE_SHOWCASE = {
  hero: {
    kicker: "EcoRoute Intelligence · Transportation decisions",
    title: "Smarter Routes. More Informed Journeys.",
    subtitle:
      "Discover how Commiters developed a planning view that makes congestion, emissions, and route priority easier to read.",
    note: "The hosted page studies a sample of 15 traffic routes. It does not plan a personal trip, and it does not claim a measured saving in fuel or time.",
  },
  images: {
    dashboard: {
      src: `${shot}/dashboard.jpg?v=eco1`,
      alt: "EcoRoute summary for 15 sample routes, with ROUTE_9 marked highest risk and a congestion chart",
    },
    charts: {
      src: `${shot}/charts.jpg?v=eco1`,
      alt: "EcoRoute charts comparing congestion score and CO2 emissions across the sample routes",
    },
    decision: {
      src: `${shot}/decision.jpg?v=eco1`,
      alt: "EcoRoute critical routes, the ROUTE_9 recommendation, and the agent flow",
    },
    mobile: {
      src: `${shot}/mobile.jpg?v=eco1`,
      alt: "EcoRoute decision summary on a narrow screen, showing 15 routes and ROUTE_9",
    },
  },
  floats: [
    { label: "Routes in the sample", value: "15" },
    { label: "Critical routes", value: "6" },
    { label: "Peak CO2", value: "740 kg/h" },
  ],
  challenge: {
    title: "Better Travel Decisions Need More Than Basic Directions.",
    lead: "This prototype is for planners looking at a traffic sample, not a turn-by-turn map.",
    points: [
      { title: "A route list is hard to prioritise.", body: "Fifteen sample routes each carry speed, vehicles per hour, a congestion score, and CO2." },
      { title: "Congestion and emissions sit apart.", body: "The page puts both on charts so a corridor can be compared with the others." },
      { title: "A few corridors need attention first.", body: "The page marks six routes as critical. ROUTE_9, Highway Junction, is the highest risk, at 95 congestion and 740 kg of CO2 per hour." },
    ],
  },
  solution: {
    title: "Bringing Route Information Together.",
    sections: [
      { id: "data", title: "Route Information", body: "Each sample route has an area, average speed, vehicles per hour, a congestion score, and CO2 per hour." },
      { id: "compare", title: "Route Comparison", body: "Bar charts compare congestion and CO2 across all 15 routes." },
      { id: "critical", title: "Critical Corridors", body: "Six routes are listed first: Highway Junction, Industrial Area, Collectorate Circle, Bus Stand, Old City, and Railway Station." },
      { id: "advice", title: "A Written Recommendation", body: "The page asks planners to prioritise ROUTE_9, and names signal timing, peak-hour diversion, public transport routing, and congestion management." },
    ],
  },
  routes: [
    { id: "ROUTE_9", area: "Highway Junction", speed: 12, vehicles: 4700, congestion: 95, co2: 740, critical: true },
    { id: "ROUTE_4", area: "Industrial Area", speed: 14, vehicles: 4300, congestion: 91, co2: 690, critical: true },
    { id: "ROUTE_12", area: "Collectorate Circle", speed: 18, vehicles: 3500, congestion: 88, co2: 590, critical: true },
    { id: "ROUTE_5", area: "Bus Stand", speed: 19, vehicles: 3800, congestion: 86, co2: 610, critical: true },
    { id: "ROUTE_8", area: "Old City", speed: 17, vehicles: 3200, congestion: 84, co2: 560, critical: true },
    { id: "ROUTE_13", area: "Railway Station", speed: 21, vehicles: 3300, congestion: 82, co2: 540, critical: true },
    { id: "ROUTE_2", area: "School Zone", speed: 22, vehicles: 2600, congestion: 78, co2: 420, critical: false },
    { id: "ROUTE_15", area: "University Gate", speed: 24, vehicles: 2700, congestion: 76, co2: 430, critical: false },
    { id: "ROUTE_7", area: "University Road", speed: 25, vehicles: 2400, congestion: 72, co2: 390, critical: false },
    { id: "ROUTE_3", area: "Hospital Road", speed: 28, vehicles: 2100, congestion: 68, co2: 350, critical: false },
    { id: "ROUTE_14", area: "Tech Park Road", speed: 29, vehicles: 1900, congestion: 65, co2: 310, critical: false },
    { id: "ROUTE_11", area: "Airport Road", speed: 31, vehicles: 1600, congestion: 61, co2: 260, critical: false },
    { id: "ROUTE_1", area: "Central Market", speed: 38, vehicles: 1200, congestion: 52, co2: 180, critical: false },
    { id: "ROUTE_6", area: "Residential Block A", speed: 42, vehicles: 900, congestion: 40, co2: 130, critical: false },
    { id: "ROUTE_10", area: "Lake Road", speed: 46, vehicles: 700, congestion: 34, co2: 95, critical: false },
  ],
  inside: {
    title: "Inside EcoRoute",
    tabs: [
      { id: "summary", label: "Decision Summary", image: "dashboard", body: "Fifteen routes, six critical, highest risk on ROUTE_9, and a peak of 740 kg of CO2 per hour. These are figures from the sample dataset." },
      { id: "charts", label: "Route Comparison", image: "charts", body: "Congestion and CO2 are charted for every route in the sample, so a corridor can be seen against the rest." },
      { id: "decision", label: "Critical Routes", image: "decision", body: "The six critical rows sit above a written recommendation for Highway Junction, then the agent flow that produces it." },
      { id: "mobile", label: "Mobile", image: "mobile", phone: true, body: "The same summary stacks on a narrow screen: route count, critical count, ROUTE_9, and the 740 kg/hour peak." },
    ],
  },
  journey: {
    title: "How a corridor is reviewed",
    steps: [
      { id: "data", title: "Read the sample", body: "Start from the 15-route table: area, speed, vehicles, congestion, and CO2." },
      { id: "process", title: "Score the routes", body: "TransitAnalyst reads the dataset. The Traffic Analysis Tool pulls out route-level metrics and bottlenecks." },
      { id: "compare", title: "Compare the corridors", body: "Charts and the critical-route table put the busiest corridors next to each other." },
      { id: "recommend", title: "Read the recommendation", body: "EcoRouteDirector writes the planning note. On this page, that note prioritises ROUTE_9." },
      { id: "decide", title: "Decide with a person", body: "The dashboard is there so a planner can compare routes. It does not dispatch vehicles or close a road." },
    ],
  },
  architecture: {
    title: "How the page is organised",
    lead: "The flow drawn on the hosted page. No extra map or emissions service is shown.",
    nodes: [
      { title: "User", body: "A planner opens the dashboard." },
      { title: "TransitAnalyst", body: "Reads the transportation sample and marks congestion hotspots." },
      { title: "Traffic Analysis Tool", body: "Extracts speed, volume, congestion, and CO2 for each route." },
      { title: "EcoRouteDirector", body: "Writes the planning recommendation." },
      { title: "Dashboards", body: "Charts and tables so routes can be compared." },
    ],
  },
  value: {
    title: "Making Better Journey Decisions Easier.",
    points: [
      "Speed, volume, congestion, and CO2 on one route row.",
      "A chart for congestion and a chart for CO2.",
      "Six critical corridors called out from the sample.",
      "A written next step for the highest-risk route.",
      "The same summary on a narrow screen.",
    ],
  },
  technology: {
    title: "Technology",
    lead: "The hosted page is a Streamlit dashboard. The dataset step names pandas.",
    items: ["Streamlit", "Pandas"],
  },
  cta: {
    title: "Let's Build Smarter Digital Experiences.",
    subtitle: "Commiters turns complex business and technology requirements into practical digital solutions.",
    label: "Start a Project With Commiters",
    to: ROUTES.projectReadiness,
    secondary: "Open the live app",
    secondaryHref: ECOROUTE_LIVE_URL,
  },
} as const;
