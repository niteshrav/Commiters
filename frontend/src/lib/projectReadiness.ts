export type ReadinessCategoryId = "clarity" | "functional" | "technical" | "business";
export type GapPriority = "critical" | "important" | "optional";
export type GapTiming = "blocks" | "discovery";
export type AnswerValue = string | string[];
export type ReadinessAnswers = Record<string, AnswerValue | undefined>;

export type ReadinessOption = { id: string; label: string };

export type ReadinessGap = {
  id: string;
  priority: GapPriority;
  missing: string;
  why: string;
  prepare: string;
  timing: GapTiming;
};

export type ReadinessQuestion = {
  id: string;
  step: number;
  prompt: string;
  kind: "single" | "multi" | "text" | "textarea";
  options?: readonly ReadinessOption[];
  placeholder?: string;
  required?: boolean | ((answers: ReadinessAnswers) => boolean);
  visible?: (answers: ReadinessAnswers) => boolean;
  maxLength?: number;
  category: ReadinessCategoryId;
  max: number;
  applicable?: (answers: ReadinessAnswers) => boolean;
  points: (answers: ReadinessAnswers) => number;
  strength?: string;
  gap?: (answers: ReadinessAnswers, earned: number) => ReadinessGap | null;
};

export const READINESS_STEPS = [
  {
    id: "overview",
    title: "Project overview",
    description: "Name the product, the problem, and the industry so the brief has a clear subject.",
  },
  {
    id: "functional",
    title: "Functional requirements",
    description: "Capture who uses the product, which features matter, and which systems it must meet.",
  },
  {
    id: "technical",
    title: "Design and technical readiness",
    description: "Record designs, brand material, infrastructure, and any security constraints.",
  },
  {
    id: "business",
    title: "Business and delivery readiness",
    description: "Set the budget range, timing, and who can decide and test.",
  },
] as const;

export const READINESS_CATEGORIES: readonly { id: ReadinessCategoryId; label: string; max: number }[] = [
  { id: "clarity", label: "Project clarity", max: 25 },
  { id: "functional", label: "Functional requirements", max: 30 },
  { id: "technical", label: "Technical readiness", max: 25 },
  { id: "business", label: "Business readiness", max: 20 },
];

export const READINESS_BANDS = [
  {
    id: "idea",
    min: 0,
    max: 39,
    label: "Idea Stage",
    headline: "The idea needs further definition before development planning.",
  },
  {
    id: "early",
    min: 40,
    max: 59,
    label: "Early Planning",
    headline: "The project has direction, and important requirements are still missing.",
  },
  {
    id: "almost",
    min: 60,
    max: 79,
    label: "Almost Ready",
    headline: "Your project is almost ready for development.",
  },
  {
    id: "ready",
    min: 80,
    max: 100,
    label: "Development Ready",
    headline: "The project brief is sufficiently defined to begin a detailed discovery and estimation process.",
  },
] as const;

export const READINESS_DISCLAIMER =
  "This score does not approve the project or start development. It shows how complete the brief is before a discovery conversation.";

const BUILD_TYPES: readonly ReadinessOption[] = [
  { id: "website", label: "Business Website" },
  { id: "ecommerce", label: "E-commerce Platform" },
  { id: "web-app", label: "Custom Web Application" },
  { id: "mobile", label: "Mobile Application" },
  { id: "saas", label: "SaaS Product" },
  { id: "ai", label: "AI Application / Automation" },
  { id: "enterprise", label: "Enterprise Software" },
  { id: "improvement", label: "Existing Product Improvement" },
  { id: "other", label: "Other" },
];

const INDUSTRIES: readonly ReadinessOption[] = [
  { id: "education", label: "Education" },
  { id: "healthcare", label: "Healthcare" },
  { id: "retail", label: "Retail" },
  { id: "hospitality", label: "Hospitality" },
  { id: "travel", label: "Travel & Tourism" },
  { id: "finance", label: "Finance" },
  { id: "insurance", label: "Insurance" },
  { id: "manufacturing", label: "Manufacturing" },
  { id: "logistics", label: "Logistics" },
  { id: "real-estate", label: "Real Estate" },
  { id: "other", label: "Other" },
];

export function answerText(answers: ReadinessAnswers, id: string): string {
  const value = answers[id];
  return typeof value === "string" ? value.trim() : "";
}

export function answerList(answers: ReadinessAnswers, id: string): string[] {
  const value = answers[id];
  return Array.isArray(value) ? value.filter((item) => item.trim()) : [];
}

export function optionLabel(questionId: string, optionId: string): string {
  const question = READINESS_QUESTIONS.find((item) => item.id === questionId);
  return question?.options?.find((option) => option.id === optionId)?.label ?? optionId;
}

function lengthPoints(value: string, fullAt: number, partialAt: number, full: number, partial: number): number {
  if (value.length >= fullAt) return full;
  if (value.length >= partialAt) return partial;
  return 0;
}

function isVisible(question: ReadinessQuestion, answers: ReadinessAnswers): boolean {
  return question.visible ? question.visible(answers) : true;
}

function isRequired(question: ReadinessQuestion, answers: ReadinessAnswers): boolean {
  if (!isVisible(question, answers)) return false;
  if (typeof question.required === "function") return question.required(answers);
  return Boolean(question.required);
}

export function questionAnswered(question: ReadinessQuestion, answers: ReadinessAnswers): boolean {
  if (question.kind === "multi") return answerList(answers, question.id).length > 0;
  return answerText(answers, question.id).length > 0;
}

export function validateStep(answers: ReadinessAnswers, step: number): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const question of READINESS_QUESTIONS) {
    if (question.step !== step || !isRequired(question, answers)) continue;
    if (!questionAnswered(question, answers)) errors[question.id] = "This answer is required.";
  }
  return errors;
}

function gapWhenShort(
  earned: number,
  max: number,
  gap: Omit<ReadinessGap, "id"> & { id?: string },
  id: string,
): ReadinessGap | null {
  if (earned >= max) return null;
  return { id, ...gap };
}

export const READINESS_QUESTIONS: readonly ReadinessQuestion[] = [
  {
    id: "buildType",
    step: 0,
    prompt: "What do you want to build?",
    kind: "single",
    options: BUILD_TYPES,
    required: true,
    category: "clarity",
    max: 5,
    points: (answers) => (answerText(answers, "buildType") ? 5 : 0),
    strength: "The type of product is named.",
    gap: (answers, earned) =>
      gapWhenShort(earned, 5, {
        priority: "critical",
        missing: "Project type",
        why: "The product type decides the first architecture, team shape, and discovery questions.",
        prepare: "Choose the closest type, or describe the other form in one sentence.",
        timing: "blocks",
      }, "buildType"),
  },
  {
    id: "buildTypeOther",
    step: 0,
    prompt: "Describe the other type of product.",
    kind: "text",
    placeholder: "What should be built?",
    maxLength: 120,
    required: true,
    visible: (answers) => answerText(answers, "buildType") === "other",
    category: "clarity",
    max: 0,
    points: () => 0,
  },
  {
    id: "projectName",
    step: 0,
    prompt: "What is your project name?",
    kind: "text",
    placeholder: "Project or product name",
    maxLength: 80,
    required: true,
    category: "clarity",
    max: 4,
    points: (answers) => (answerText(answers, "projectName").length > 2 ? 4 : 0),
    strength: "The project has a name the team can refer to.",
    gap: (answers, earned) =>
      gapWhenShort(earned, 4, {
        priority: "important",
        missing: "Project name",
        why: "A stable name keeps the brief, estimate, and conversation attached to one product.",
        prepare: "A working name is enough. It can change later.",
        timing: "discovery",
      }, "projectName"),
  },
  {
    id: "idea",
    step: 0,
    prompt: "Describe your project idea.",
    kind: "textarea",
    placeholder: "What should the product do for the people who use it?",
    maxLength: 800,
    required: true,
    category: "clarity",
    max: 8,
    points: (answers) => lengthPoints(answerText(answers, "idea"), 80, 20, 8, 4),
    strength: "The product idea is described in enough detail to discuss.",
    gap: (answers, earned) =>
      gapWhenShort(earned, 8, {
        priority: "critical",
        missing: "Project idea",
        why: "Discovery needs a plain description of what the product does before features can be scoped.",
        prepare: "Write who it is for and what they should be able to finish in the product.",
        timing: "blocks",
      }, "idea"),
  },
  {
    id: "problem",
    step: 0,
    prompt: "What problem are you trying to solve?",
    kind: "textarea",
    placeholder: "What is slow, manual, or unreliable today?",
    maxLength: 800,
    required: true,
    category: "clarity",
    max: 5,
    points: (answers) => lengthPoints(answerText(answers, "problem"), 40, 15, 5, 2),
    strength: "The business problem is stated.",
    gap: (answers, earned) =>
      gapWhenShort(earned, 5, {
        priority: "critical",
        missing: "Problem statement",
        why: "A feature list without the problem makes it hard to decide what belongs in the first release.",
        prepare: "Describe the current workaround and the outcome that would make the project worth building.",
        timing: "blocks",
      }, "problem"),
  },
  {
    id: "industry",
    step: 0,
    prompt: "Which industry does your project belong to?",
    kind: "single",
    options: INDUSTRIES,
    required: true,
    category: "clarity",
    max: 3,
    points: (answers) => (answerText(answers, "industry") ? 3 : 0),
    strength: "The industry is identified.",
    gap: (_answers, earned) =>
      gapWhenShort(earned, 3, {
        priority: "important",
        missing: "Industry",
        why: "Industry context changes compliance, language, and the examples used in discovery.",
        prepare: "Pick the closest industry, even if the product also serves a second audience.",
        timing: "discovery",
      }, "industry"),
  },
  {
    id: "industryOther",
    step: 0,
    prompt: "Name the other industry.",
    kind: "text",
    placeholder: "Industry",
    maxLength: 80,
    required: true,
    visible: (answers) => answerText(answers, "industry") === "other",
    category: "clarity",
    max: 0,
    points: () => 0,
  },
  {
    id: "featuresDefined",
    step: 1,
    prompt: "Have you defined the features required?",
    kind: "single",
    options: [
      { id: "complete", label: "Completely defined" },
      { id: "partial", label: "Partially defined" },
      { id: "undefined", label: "Not yet defined" },
    ],
    required: true,
    category: "functional",
    max: 8,
    points: (answers) => {
      const value = answerText(answers, "featuresDefined");
      if (value === "complete") return 8;
      if (value === "partial") return 4;
      return 0;
    },
    strength: "The feature set is defined.",
    gap: (answers, earned) =>
      gapWhenShort(earned, 8, {
        priority: answerText(answers, "featuresDefined") === "partial" ? "important" : "critical",
        missing: "Feature definition",
        why: "Undefined features leave scope, estimate, and the first release open.",
        prepare: "List the tasks a user must complete in the first release, and mark later ideas separately.",
        timing: answerText(answers, "featuresDefined") === "undefined" ? "blocks" : "discovery",
      }, "featuresDefined"),
  },
  {
    id: "mainFeatures",
    step: 1,
    prompt: "What are the main features?",
    kind: "textarea",
    placeholder: "List the features that must exist in the first release.",
    maxLength: 1000,
    required: (answers) => answerText(answers, "featuresDefined") !== "undefined",
    visible: (answers) => ["complete", "partial"].includes(answerText(answers, "featuresDefined")),
    category: "functional",
    max: 6,
    applicable: (answers) => ["complete", "partial"].includes(answerText(answers, "featuresDefined")),
    points: (answers) => lengthPoints(answerText(answers, "mainFeatures"), 40, 12, 6, 3),
    strength: "Core features are identified.",
    gap: (_answers, earned) =>
      gapWhenShort(earned, 6, {
        priority: "critical",
        missing: "Main feature list",
        why: "Named features are what discovery turns into screens, roles, and an estimate.",
        prepare: "Write the first-release features as short outcomes, not a full specification.",
        timing: "blocks",
      }, "mainFeatures"),
  },
  {
    id: "users",
    step: 1,
    prompt: "Who will use this application?",
    kind: "multi",
    options: [
      { id: "customers", label: "Customers" },
      { id: "admin", label: "Admin" },
      { id: "employees", label: "Employees" },
      { id: "vendors", label: "Vendors" },
      { id: "multiple", label: "Multiple user roles" },
      { id: "other", label: "Other" },
    ],
    required: true,
    category: "functional",
    max: 4,
    points: (answers) => (answerList(answers, "users").length > 0 ? 4 : 0),
    strength: "Target users are known.",
    gap: (_answers, earned) =>
      gapWhenShort(earned, 4, {
        priority: "critical",
        missing: "Users",
        why: "Roles decide accounts, permissions, and which screens belong in the first release.",
        prepare: "Name each group that signs in or receives output from the product.",
        timing: "blocks",
      }, "users"),
  },
  {
    id: "usersOther",
    step: 1,
    prompt: "Who else will use it?",
    kind: "text",
    maxLength: 120,
    required: true,
    visible: (answers) => answerList(answers, "users").includes("other"),
    category: "functional",
    max: 0,
    points: () => 0,
  },
  {
    id: "auth",
    step: 1,
    prompt: "Do you need authentication and role-based access?",
    kind: "single",
    options: [
      { id: "yes", label: "Yes" },
      { id: "no", label: "No" },
      { id: "unsure", label: "Not sure" },
    ],
    required: true,
    category: "functional",
    max: 4,
    points: (answers) => {
      const value = answerText(answers, "auth");
      if (value === "yes" || value === "no") return 4;
      if (value === "unsure") return 1;
      return 0;
    },
    strength: "Authentication and access needs are decided.",
    gap: (answers, earned) =>
      gapWhenShort(earned, 4, {
        priority: "important",
        missing: "Authentication and role access",
        why: "Sign-in and permissions affect the data model and what each user is allowed to see.",
        prepare: "Say whether people sign in, and whether admins, staff, and customers see different areas.",
        timing: answerText(answers, "auth") === "unsure" ? "discovery" : "blocks",
      }, "auth"),
  },
  {
    id: "integrations",
    step: 1,
    prompt: "Do you need third-party integrations?",
    kind: "multi",
    options: [
      { id: "payments", label: "Payment gateways" },
      { id: "whatsapp", label: "WhatsApp API" },
      { id: "crm", label: "CRM" },
      { id: "erp", label: "ERP" },
      { id: "maps", label: "Maps" },
      { id: "apis", label: "External APIs" },
      { id: "other", label: "Other" },
      { id: "unsure", label: "Not sure" },
    ],
    required: true,
    category: "functional",
    max: 5,
    points: (answers) => {
      const selected = answerList(answers, "integrations");
      if (selected.length === 0) return 0;
      const named = selected.filter((item) => item !== "unsure");
      return named.length > 0 ? 5 : 1;
    },
    strength: "Integration needs are identified.",
    gap: (answers, earned) => {
      const selected = answerList(answers, "integrations");
      if (earned >= 5) return null;
      const payments = selected.includes("payments");
      return {
        id: "integrations",
        priority: selected.includes("unsure") || selected.length === 0 ? "important" : "important",
        missing: payments ? "Payment gateway details" : "Third-party integrations",
        why: payments
          ? "Payment integration affects transaction workflows, security requirements, and backend architecture."
          : "Each external system changes data flow, credentials, and the order of the build.",
        prepare: payments
          ? "Preferred payment provider, transaction types, settlement requirements, and any existing merchant account."
          : "Name the systems to connect, what data moves, and whether an account or API already exists.",
        timing: "discovery",
      };
    },
  },
  {
    id: "integrationsOther",
    step: 1,
    prompt: "Which other integration is required?",
    kind: "text",
    maxLength: 160,
    required: true,
    visible: (answers) => answerList(answers, "integrations").includes("other"),
    category: "functional",
    max: 0,
    points: () => 0,
  },
  {
    id: "workflows",
    step: 1,
    prompt: "Have you documented your workflows?",
    kind: "single",
    options: [
      { id: "yes", label: "Yes" },
      { id: "partial", label: "Partially" },
      { id: "no", label: "No" },
    ],
    required: true,
    category: "functional",
    max: 3,
    points: (answers) => {
      const value = answerText(answers, "workflows");
      if (value === "yes") return 3;
      if (value === "partial") return 1.5;
      return 0;
    },
    strength: "User workflows are documented.",
    gap: (answers, earned) =>
      gapWhenShort(earned, 3, {
        priority: "important",
        missing: "Documented workflows",
        why: "Workflows show the handoffs, approvals, and exceptions that a feature list leaves out.",
        prepare: "Sketch the main path from the first user action to the finished outcome, including who approves it.",
        timing: answerText(answers, "workflows") === "no" ? "discovery" : "discovery",
      }, "workflows"),
  },
  {
    id: "designs",
    step: 2,
    prompt: "Do you have UI/UX designs?",
    kind: "single",
    options: [
      { id: "figma", label: "Complete Figma designs" },
      { id: "wireframes", label: "Basic wireframes" },
      { id: "references", label: "Reference websites" },
      { id: "none", label: "No designs yet" },
    ],
    required: true,
    category: "technical",
    max: 7,
    points: (answers) => {
      const value = answerText(answers, "designs");
      if (value === "figma") return 7;
      if (value === "wireframes") return 4;
      if (value === "references") return 2;
      return 0;
    },
    strength: "A design direction already exists.",
    gap: (answers, earned) =>
      gapWhenShort(earned, 7, {
        priority: answerText(answers, "designs") === "none" ? "important" : "optional",
        missing: "UI/UX design",
        why: "Approved screens reduce rework. References and wireframes are enough to start discovery.",
        prepare: "Share Figma, wireframes, or two or three reference sites and the parts you want to keep.",
        timing: "discovery",
      }, "designs"),
  },
  {
    id: "branding",
    step: 2,
    prompt: "Do you have branding assets?",
    kind: "multi",
    options: [
      { id: "logo", label: "Logo" },
      { id: "colors", label: "Brand colors" },
      { id: "type", label: "Typography" },
      { id: "content", label: "Content and images" },
      { id: "none", label: "Not available" },
    ],
    required: true,
    category: "technical",
    max: 4,
    points: (answers) => {
      const real = answerList(answers, "branding").filter((item) => item !== "none");
      if (real.length >= 2) return 4;
      if (real.length === 1) return 2;
      return 0;
    },
    strength: "Brand assets are available.",
    gap: (_answers, earned) =>
      gapWhenShort(earned, 4, {
        priority: "optional",
        missing: "Branding assets",
        why: "Logo, color, and content keep the interface from being redesigned after the structure is set.",
        prepare: "Collect the logo, colors, and any copy or images that should appear in the first release.",
        timing: "discovery",
      }, "branding"),
  },
  {
    id: "projectState",
    step: 2,
    prompt: "Is this a new project or an existing application?",
    kind: "single",
    options: [
      { id: "new", label: "New project" },
      { id: "existing", label: "Existing application" },
    ],
    required: true,
    category: "technical",
    max: 3,
    points: (answers) => (answerText(answers, "projectState") ? 3 : 0),
    strength: "The starting point, new or existing, is clear.",
    gap: (_answers, earned) =>
      gapWhenShort(earned, 3, {
        priority: "important",
        missing: "New or existing product",
        why: "An existing codebase changes access, migration, and what can be estimated.",
        prepare: "Say whether this starts from nothing or continues a product that already runs.",
        timing: "blocks",
      }, "projectState"),
  },
  {
    id: "stack",
    step: 2,
    prompt: "Do you have a preferred technology stack?",
    kind: "single",
    options: [
      { id: "defined", label: "Yes, defined" },
      { id: "guidance", label: "Need technical guidance" },
      { id: "undecided", label: "Not decided" },
    ],
    required: true,
    category: "technical",
    max: 4,
    applicable: (answers) => answerText(answers, "stack") === "defined",
    points: (answers) => (answerText(answers, "stack") === "defined" ? 4 : 0),
    strength: "A technology preference is already defined.",
    gap: (answers) => {
      const value = answerText(answers, "stack");
      if (value === "defined" || !value) return null;
      return {
        id: "stack",
        priority: "optional",
        missing: "Technology preference",
        why: "An open stack does not block discovery. It means the approach is confirmed in conversation.",
        prepare: "Note any systems that must stay, such as an existing database, host, or language.",
        timing: "discovery",
      };
    },
  },
  {
    id: "assets",
    step: 2,
    prompt: "Do you already have any of these?",
    kind: "multi",
    options: [
      { id: "domain", label: "Domain" },
      { id: "hosting", label: "Hosting / Cloud infrastructure" },
      { id: "database", label: "Database" },
      { id: "api-docs", label: "API documentation" },
      { id: "source", label: "Existing source code (for existing projects)" },
    ],
    required: false,
    category: "technical",
    max: 4,
    applicable: (answers) => assetIds(answers).length > 0,
    points: (answers) => {
      const applicable = assetIds(answers);
      if (applicable.length === 0) return 0;
      const owned = answerList(answers, "assets").filter((item) => applicable.includes(item));
      return (owned.length / applicable.length) * 4;
    },
    strength: "Domain, hosting, or existing technical material is already in place.",
    gap: (answers, earned) => {
      if (!assetIds(answers).length || earned >= 4) return null;
      const existing = answerText(answers, "projectState") === "existing";
      return {
        id: "assets",
        priority: existing ? "important" : "optional",
        missing: existing ? "Existing technical access" : "Domain and hosting",
        why: existing
          ? "Source, database, and API notes decide how much of the current product can be continued."
          : "A domain and host can be chosen during discovery. They do not have to exist before the first conversation.",
        prepare: existing
          ? "Repository access, a short architecture note, and any API documentation you already have."
          : "The domain you prefer, and whether hosting is already paid for.",
        timing: existing ? "blocks" : "discovery",
      };
    },
  },
  {
    id: "security",
    step: 2,
    prompt: "Are there security, compliance, or data privacy requirements?",
    kind: "single",
    options: [
      { id: "yes", label: "Yes" },
      { id: "no", label: "No" },
      { id: "unsure", label: "Not sure" },
    ],
    required: true,
    category: "technical",
    max: 3,
    points: (answers) => {
      const value = answerText(answers, "security");
      if (value === "no") return 3;
      if (value === "yes") return answerText(answers, "securityNotes").length >= 12 ? 3 : 1;
      if (value === "unsure") return 1;
      return 0;
    },
    strength: "Security and privacy expectations are stated.",
    gap: (answers, earned) =>
      gapWhenShort(earned, 3, {
        priority: answerText(answers, "security") === "yes" ? "critical" : "important",
        missing: "Security, compliance, or privacy requirements",
        why: "Privacy and compliance rules change where data is stored and which actions need an audit trail.",
        prepare: "Name the rule or the data that must stay private, such as health, payment, or customer records.",
        timing: answerText(answers, "security") === "yes" ? "blocks" : "discovery",
      }, "security"),
  },
  {
    id: "securityNotes",
    step: 2,
    prompt: "Which security, compliance, or privacy requirements apply?",
    kind: "textarea",
    maxLength: 500,
    required: true,
    visible: (answers) => answerText(answers, "security") === "yes",
    category: "technical",
    max: 0,
    points: () => 0,
  },
  {
    id: "budget",
    step: 3,
    prompt: "What is your expected project budget?",
    kind: "single",
    options: [
      { id: "under-50", label: "Under ₹50,000" },
      { id: "50-100", label: "₹50,000–₹1,00,000" },
      { id: "100-300", label: "₹1,00,000–₹3,00,000" },
      { id: "300-500", label: "₹3,00,000–₹5,00,000" },
      { id: "500-plus", label: "₹5,00,000+" },
      { id: "consult", label: "Need consultation" },
    ],
    required: true,
    category: "business",
    max: 4,
    points: (answers) => {
      const value = answerText(answers, "budget");
      if (!value) return 0;
      if (value === "consult") return 2;
      return 4;
    },
    strength: "A budget range is known.",
    gap: (answers, earned) =>
      gapWhenShort(earned, 4, {
        priority: "important",
        missing: "Budget range",
        why: "A range, including a request for consultation, keeps the first release inside a realistic scope.",
        prepare: "Choose a range or say that the budget should be set during consultation. The amount itself does not raise the score.",
        timing: "discovery",
      }, "budget"),
  },
  {
    id: "startWhen",
    step: 3,
    prompt: "When do you want to start?",
    kind: "single",
    options: [
      { id: "now", label: "Immediately" },
      { id: "2-4-weeks", label: "Within 2–4 weeks" },
      { id: "1-3-months", label: "Within 1–3 months" },
      { id: "flexible", label: "Flexible" },
    ],
    required: true,
    category: "business",
    max: 4,
    points: (answers) => (answerText(answers, "startWhen") ? 4 : 0),
    strength: "A start window is known.",
    gap: (_answers, earned) =>
      gapWhenShort(earned, 4, {
        priority: "important",
        missing: "Start window",
        why: "The start window decides whether discovery can be scheduled and who needs to be available.",
        prepare: "Pick the closest window, including Flexible if the date is open.",
        timing: "discovery",
      }, "startWhen"),
  },
  {
    id: "launch",
    step: 3,
    prompt: "What is your expected launch timeline?",
    kind: "single",
    options: [
      { id: "under-1", label: "Less than 1 month" },
      { id: "1-3", label: "1–3 months" },
      { id: "3-6", label: "3–6 months" },
      { id: "6-plus", label: "6+ months" },
      { id: "undecided", label: "Not decided" },
    ],
    required: true,
    category: "business",
    max: 4,
    points: (answers) => {
      const value = answerText(answers, "launch");
      if (!value) return 0;
      if (value === "undecided") return 1;
      return 4;
    },
    strength: "A launch window is expected.",
    gap: (answers, earned) =>
      gapWhenShort(earned, 4, {
        priority: "optional",
        missing: "Launch timeline",
        why: "A target window helps sequence the first release. An open date can be set during discovery.",
        prepare: "Choose a window or leave it as Not decided if the date depends on the estimate.",
        timing: "discovery",
      }, "launch"),
  },
  {
    id: "decisionMaker",
    step: 3,
    prompt: "Is the project decision-maker involved?",
    kind: "single",
    options: [
      { id: "yes", label: "Yes" },
      { id: "no", label: "No" },
      { id: "partial", label: "Partially" },
    ],
    required: true,
    category: "business",
    max: 4,
    points: (answers) => {
      const value = answerText(answers, "decisionMaker");
      if (value === "yes") return 4;
      if (value === "partial") return 2;
      return 0;
    },
    strength: "The decision-maker is involved.",
    gap: (answers, earned) =>
      gapWhenShort(earned, 4, {
        priority: answerText(answers, "decisionMaker") === "no" ? "critical" : "important",
        missing: "Decision-maker involvement",
        why: "Scope and budget need someone who can confirm them, or the brief stays provisional.",
        prepare: "Name who can approve the scope, and whether they can join the discovery call.",
        timing: answerText(answers, "decisionMaker") === "no" ? "blocks" : "discovery",
      }, "decisionMaker"),
  },
  {
    id: "testTeam",
    step: 3,
    prompt: "Do you have a team available for testing and feedback?",
    kind: "single",
    options: [
      { id: "yes", label: "Yes" },
      { id: "no", label: "No" },
      { id: "support", label: "Need support" },
    ],
    required: true,
    category: "business",
    max: 4,
    points: (answers) => {
      const value = answerText(answers, "testTeam");
      if (value === "yes") return 4;
      if (value === "support") return 2;
      return 0;
    },
    strength: "A feedback team is available.",
    gap: (_answers, earned) =>
      gapWhenShort(earned, 4, {
        priority: "important",
        missing: "Testing and feedback capacity",
        why: "Someone needs to review working increments, or decisions wait until late in the build.",
        prepare: "Name who can review releases, or say that review support is needed.",
        timing: "discovery",
      }, "testTeam"),
  },
  {
    id: "notes",
    step: 3,
    prompt: "Any additional information?",
    kind: "textarea",
    placeholder: "Constraints, deadlines, or context that did not fit above.",
    maxLength: 800,
    required: false,
    category: "business",
    max: 0,
    points: () => 0,
  },
];

function assetIds(answers: ReadinessAnswers): string[] {
  const ids = ["domain", "hosting", "database"];
  const existing = answerText(answers, "projectState") === "existing";
  const integrations = answerList(answers, "integrations").some((item) => item !== "unsure");
  if (existing || integrations) ids.push("api-docs");
  if (existing) ids.push("source");
  if (!answerText(answers, "projectState")) return ["domain", "hosting", "database"];
  return ids;
}

export function questionsForStep(step: number, answers: ReadinessAnswers): ReadinessQuestion[] {
  return READINESS_QUESTIONS.filter((question) => question.step === step && isVisible(question, answers));
}

export type CategoryScore = {
  id: ReadinessCategoryId;
  label: string;
  earned: number;
  applicableMax: number;
  percent: number;
};

export type ReadinessReport = {
  projectName: string;
  projectType: string;
  industry: string;
  score: number;
  band: (typeof READINESS_BANDS)[number];
  categories: CategoryScore[];
  strengths: string[];
  gaps: ReadinessGap[];
  actions: string[];
  nextStep: string;
};

function roundScore(value: number): number {
  return Math.round(value * 10) / 10;
}

export function scoreAssessment(answers: ReadinessAnswers): ReadinessReport {
  const categories = READINESS_CATEGORIES.map((category) => {
    const questions = READINESS_QUESTIONS.filter(
      (question) => question.category === category.id && question.max > 0 && (question.applicable?.(answers) ?? true),
    );
    const earned = questions.reduce((sum, question) => sum + clamp(question.points(answers), 0, question.max), 0);
    const applicableMax = questions.reduce((sum, question) => sum + question.max, 0);
    return {
      id: category.id,
      label: category.label,
      earned: roundScore(earned),
      applicableMax,
      percent: applicableMax === 0 ? 0 : Math.round((earned / applicableMax) * 100),
    };
  });

  const earned = categories.reduce((sum, category) => sum + category.earned, 0);
  const applicableMax = categories.reduce((sum, category) => sum + category.applicableMax, 0);
  const score = applicableMax === 0 ? 0 : Math.round((earned / applicableMax) * 100);
  const band = READINESS_BANDS.find((item) => score >= item.min && score <= item.max) ?? READINESS_BANDS[0];

  const strengths: string[] = [];
  const gaps: ReadinessGap[] = [];
  for (const question of READINESS_QUESTIONS) {
    if (question.max <= 0) continue;
    const applicable = question.applicable?.(answers) ?? true;
    if (!applicable) {
      const openStack = question.gap?.(answers, 0);
      if (question.id === "stack" && openStack) gaps.push(openStack);
      continue;
    }
    const earnedPoints = clamp(question.points(answers), 0, question.max);
    if (earnedPoints >= question.max && question.strength) strengths.push(question.strength);
    const item = question.gap?.(answers, earnedPoints);
    if (item && earnedPoints < question.max) gaps.push(item);
  }

  const priorityOrder: Record<GapPriority, number> = { critical: 0, important: 1, optional: 2 };
  gaps.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  const actions = gaps.slice(0, 4).map((item, index) => `${index + 1}. ${actionFor(item)}`);
  if (actions.length === 0) {
    actions.push("1. Schedule a discovery discussion to turn this brief into an estimate.");
  }

  return {
    projectName: answerText(answers, "projectName") || "Untitled project",
    projectType: projectTypeLabel(answers),
    industry: industryLabel(answers),
    score,
    band,
    categories,
    strengths,
    gaps,
    actions,
    nextStep: nextStepFor(band.id, gaps),
  };
}

function actionFor(gap: ReadinessGap): string {
  if (gap.id === "featuresDefined" || gap.id === "mainFeatures") return "Finalize feature priorities for the first release.";
  if (gap.id === "integrations") return "Confirm third-party integrations and the accounts already available.";
  if (gap.id === "workflows" || gap.id === "designs") return "Prepare the initial design and workflow documentation.";
  if (gap.id === "decisionMaker" || gap.id === "budget" || gap.id === "startWhen") return "Schedule a discovery discussion with the person who can confirm scope.";
  return gap.prepare;
}

function nextStepFor(bandId: string, gaps: ReadinessGap[]): string {
  if (bandId === "ready") return "Schedule a discovery discussion to review this brief and prepare an estimate.";
  if (gaps.some((gap) => gap.timing === "blocks")) return "Close the blocking items above, then schedule a discovery discussion.";
  return "Schedule a discovery discussion. The open items can be decided there.";
}

function projectTypeLabel(answers: ReadinessAnswers): string {
  const id = answerText(answers, "buildType");
  if (id === "other") return answerText(answers, "buildTypeOther") || "Other";
  return id ? optionLabel("buildType", id) : "Not selected";
}

function industryLabel(answers: ReadinessAnswers): string {
  const id = answerText(answers, "industry");
  if (id === "other") return answerText(answers, "industryOther") || "Other";
  return id ? optionLabel("industry", id) : "Not selected";
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function answerSummary(answers: ReadinessAnswers): { question: string; answer: string }[] {
  return READINESS_QUESTIONS.filter((question) => isVisible(question, answers) && questionAnswered(question, answers)).map(
    (question) => ({
      question: question.prompt,
      answer: displayAnswer(question, answers),
    }),
  );
}

function displayAnswer(question: ReadinessQuestion, answers: ReadinessAnswers): string {
  if (question.kind === "multi") {
    return answerList(answers, question.id)
      .map((id) => optionLabel(question.id, id))
      .join(", ");
  }
  const value = answerText(answers, question.id);
  if (question.options) return optionLabel(question.id, value);
  return value;
}

const LEAD_MESSAGE_LIMIT = 5900;

export function buildReadinessLeadMessage(
  answers: ReadinessAnswers,
  report: ReadinessReport,
  contact: { business: string; phone: string; website: string },
): string {
  const lines = [
    "Project Readiness Checker",
    `Project: ${report.projectName}`,
    `Type: ${report.projectType}`,
    `Industry: ${report.industry}`,
    `Score: ${report.score}/100 (${report.band.label})`,
    report.band.headline,
    READINESS_DISCLAIMER,
    "",
    `Business: ${contact.business}`,
    `Phone: ${contact.phone}`,
    contact.website ? `Website: ${contact.website}` : "",
    "",
    "Category scores:",
    ...report.categories.map(
      (category) => `${category.label}: ${category.earned}/${category.applicableMax} (${category.percent}%)`,
    ),
    "",
    "Strengths:",
    ...(report.strengths.length ? report.strengths.map((item) => `- ${item}`) : ["- None recorded."]),
    "",
    "Missing information:",
    ...(report.gaps.length
      ? report.gaps.map(
          (gap) =>
            `- [${gap.priority}] ${gap.missing}. Why: ${gap.why} Prepare: ${gap.prepare} ${
              gap.timing === "blocks" ? "This blocks development planning." : "This can be decided during discovery."
            }`,
        )
      : ["- None recorded."]),
    "",
    "Recommended actions:",
    ...report.actions,
    "",
    `Suggested next step: ${report.nextStep}`,
    "",
    "Client answers:",
    ...answerSummary(answers).map((item) => `${item.question} ${item.answer}`),
  ].filter((line) => line !== "");

  let message = lines.join("\n");
  if (message.length > LEAD_MESSAGE_LIMIT) {
    const marker = "\nClient answers:\n";
    const cut = message.indexOf(marker);
    message = `${cut === -1 ? message.slice(0, LEAD_MESSAGE_LIMIT) : message.slice(0, cut)}\nClient answers truncated to fit the enquiry limit.`;
  }
  return message.slice(0, LEAD_MESSAGE_LIMIT);
}

export const READINESS_STORAGE_KEY = "commiters.project-readiness.v1";

export type ReadinessContact = {
  name: string;
  business: string;
  email: string;
  phone: string;
  website: string;
};

export function validateReadinessContact(contact: ReadinessContact): Record<string, string> {
  const errors: Record<string, string> = {};
  const name = contact.name.trim();
  if (!name) errors.name = "Please enter your name.";
  else if (!/^[a-zA-Z\s'-]+$/.test(name)) errors.name = "Use letters only for your name.";

  const business = contact.business.trim();
  if (business.length < 2) errors.business = "Please enter the business name.";
  else if (business.length > 120) errors.business = "Business name is too long.";

  const email = contact.email.trim();
  if (!email) errors.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email.";

  const digits = contact.phone.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) errors.phone = "Please enter a phone number with 8 to 15 digits.";
  else if (!/^[+\d][\d\s()-]{7,20}$/.test(contact.phone.trim())) errors.phone = "Please enter a valid phone number.";

  const website = contact.website.trim();
  if (website && !/^[^\s]+\.[^\s]+$/.test(website)) errors.website = "Enter a website address or leave it blank.";
  return errors;
}
