import { useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createLead } from "../lib/api";
import {
  AI_SOLUTIONS_ARCHITECTURE,
  AI_SOLUTIONS_ARCHITECTURE_TITLE,
  AI_SOLUTIONS_AUDIT_CTA,
  AI_SOLUTIONS_AUDIT_HREF,
  AI_SOLUTIONS_CONTROL,
  AI_SOLUTIONS_CTA_LABEL,
  AI_SOLUTIONS_DEMO,
  AI_SOLUTIONS_FINAL,
  AI_SOLUTIONS_FIT,
  AI_SOLUTIONS_FORM,
  AI_SOLUTIONS_HERO,
  AI_SOLUTIONS_OFFERINGS,
  AI_SOLUTIONS_PROBLEMS,
  AI_SOLUTIONS_PROCESS,
  AI_SOLUTIONS_SECONDARY_CTA,
  AI_SOLUTIONS_STACK,
} from "../lib/aiSolutionsPageContent";
import {
  AISOL_ARCH_CLASS,
  AISOL_ARCH_GRID_CLASS,
  AISOL_CARD_CLASS,
  AISOL_ENGAGE_CLASS,
  AISOL_EYEBROW_CLASS,
  AISOL_FIELD_CLASS,
  AISOL_FORM_CLASS,
  AISOL_HEADLINE_CLASS,
  AISOL_HERO_CLASS,
  AISOL_HERO_COPY_CLASS,
  AISOL_HERO_VISUAL_CLASS,
  AISOL_INNER_CLASS,
  AISOL_SECTION_CLASS,
  AISOL_STACK_CLASS,
  AISOL_SUBHEAD_CLASS,
} from "../lib/aiSolutionsPageLayout";
import { sanitizeNameInput } from "../lib/contactValidation";
import { resolveTechIconUrl } from "../lib/homeTechStack";
import { ROUTES } from "../lib/routes";
import { validateWebApplicationsLead } from "../lib/webApplicationsLeadGate";
import { IconCheckCircle, IconDocument, IconLayers, IconLock, IconShieldCheck } from "./icons";

const HERO_STAGES = ["Invoice in", "Reading", "Record", "Review", "Approval", "Done"] as const;

function OfferingIcon({ id }: { id: string }) {
  if (id === "approval-workflows") return <IconCheckCircle width={22} height={22} />;
  if (id === "daily-tasks") return <IconLayers width={22} height={22} />;
  if (id === "document-management") return <IconShieldCheck width={22} height={22} />;
  return <IconDocument width={22} height={22} />;
}

function RuleIcon({ id }: { id: string }) {
  if (id === "row-level-security-rls") return <IconLock width={22} height={22} />;
  if (id === "zero-vendor-lock-in") return <IconShieldCheck width={22} height={22} />;
  if (id === "cloud-run") return <IconLayers width={22} height={22} />;
  return <IconCheckCircle width={22} height={22} />;
}

function SampleInvoice({ showFields }: { showFields: boolean }) {
  return (
    <div className="aisol-invoice">
      <p className="aisol-invoice-kicker">{AI_SOLUTIONS_DEMO.sampleLabel}</p>
      <strong>{AI_SOLUTIONS_DEMO.supplier}</strong>
      <dl>
        <div>
          <dt>Invoice</dt>
          <dd>{AI_SOLUTIONS_DEMO.number}</dd>
        </div>
        <div>
          <dt>Date</dt>
          <dd>{AI_SOLUTIONS_DEMO.date}</dd>
        </div>
        <div>
          <dt>Amount</dt>
          <dd>{AI_SOLUTIONS_DEMO.amount}</dd>
        </div>
        <div>
          <dt>Tax</dt>
          <dd>{AI_SOLUTIONS_DEMO.tax}</dd>
        </div>
      </dl>
      {showFields ? (
        <p className="aisol-extracted">
          Extracted: {AI_SOLUTIONS_DEMO.supplier}, {AI_SOLUTIONS_DEMO.number}, {AI_SOLUTIONS_DEMO.date},{" "}
          {AI_SOLUTIONS_DEMO.amount}
        </p>
      ) : null}
    </div>
  );
}

export default function AiSolutionsSection() {
  const navigate = useNavigate();
  const demoRef = useRef<HTMLElement | null>(null);
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [project, setProject] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const current = AI_SOLUTIONS_DEMO.steps[step];

  function openDemo(index: number) {
    setStep(index);
    demoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const result = validateWebApplicationsLead({ name, email, company, project });
    if (!result.ok) {
      setError(result.error);
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      await createLead({
        name: result.payload.name,
        email: result.payload.email,
        serviceNeeded: AI_SOLUTIONS_FORM.serviceNeeded,
        timeline: AI_SOLUTIONS_FORM.timeline,
        message: `Company: ${result.payload.company}\n\nScope:\n${result.payload.project}`,
      });
      navigate(ROUTES.thankYou, { state: { submissionView: "client" } });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className={AISOL_SECTION_CLASS} data-testid="ai-solutions-section">
      <div className={AISOL_INNER_CLASS}>
        <div className={AISOL_HERO_CLASS}>
          <div className={AISOL_HERO_COPY_CLASS}>
            <p className={AISOL_EYEBROW_CLASS}>{AI_SOLUTIONS_HERO.eyebrow}</p>
            <h1 className={AISOL_HEADLINE_CLASS}>{AI_SOLUTIONS_HERO.headline}</h1>
            <p className={AISOL_SUBHEAD_CLASS}>{AI_SOLUTIONS_HERO.subheadline}</p>
            <div className="aisol-actions">
              <a className="btn btn-primary aisol-hero-cta" href="#pipeline-scoping">
                {AI_SOLUTIONS_CTA_LABEL}
              </a>
              <a className="btn btn-secondary aisol-hero-cta" href="#what-we-automate">
                {AI_SOLUTIONS_SECONDARY_CTA}
              </a>
            </div>
          </div>
          <div className={AISOL_HERO_VISUAL_CLASS} aria-hidden="true">
            <ol className="aisol-flow">
              {HERO_STAGES.map((label) => (
                <li key={label}>{label}</li>
              ))}
            </ol>
          </div>
        </div>

        <section className="aisol-band" aria-labelledby="aisol-problems-title">
          <h2 id="aisol-problems-title">{AI_SOLUTIONS_PROBLEMS.title}</h2>
          <ul className="aisol-problem-grid">
            {AI_SOLUTIONS_PROBLEMS.items.map((item) => (
              <li key={item.id} className={`aisol-problem aisol-problem--${item.id}`}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="what-we-automate" aria-labelledby="aisol-offerings-title">
          <h2 id="aisol-offerings-title">Practical Automation for Everyday Business Work.</h2>
          <ul id="ai-offerings" className="aisol-service-grid" data-testid="ai-solutions-offerings">
            {AI_SOLUTIONS_OFFERINGS.map((card) => (
              <li key={card.id} className={`${AISOL_CARD_CLASS} aisol-service`}>
                <span className="aisol-card-icon" aria-hidden>
                  <OfferingIcon id={card.id} />
                </span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <p>{card.detail}</p>
                <p className="aisol-preview">{card.preview}</p>
                <button type="button" onClick={() => openDemo(card.demoStep)}>
                  See How It Works
                  <span className="aisol-sr-copy"> for {card.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section ref={demoRef} className="aisol-demo" id="workflow-demo" aria-labelledby="aisol-demo-title">
          <h2 id="aisol-demo-title">{AI_SOLUTIONS_DEMO.title}</h2>
          <p>{AI_SOLUTIONS_DEMO.lead}</p>
          <div className="aisol-demo-steps" role="tablist" aria-label="Workflow demonstration">
            {AI_SOLUTIONS_DEMO.steps.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={index === step}
                onClick={() => setStep(index)}
              >
                {index + 1}. {item.title}
              </button>
            ))}
          </div>
          <div className="aisol-demo-panel" role="tabpanel">
            <SampleInvoice showFields={step >= 1} />
            <div>
              <p className="aisol-status">{current.status}</p>
              <h3>{current.title}</h3>
              <p>{current.body}</p>
              {step >= 2 ? <p className="aisol-review">A person is the approval on this step.</p> : null}
              {step === 3 ? <p className="aisol-done">Completed in this demonstration.</p> : null}
            </div>
          </div>
        </section>

        <section className="aisol-split" aria-labelledby="aisol-control-title">
          <h2 id="aisol-control-title">{AI_SOLUTIONS_CONTROL.title}</h2>
          <div>
            <article>
              <h3>{AI_SOLUTIONS_CONTROL.aiTitle}</h3>
              <p>{AI_SOLUTIONS_CONTROL.aiBody}</p>
            </article>
            <article>
              <h3>{AI_SOLUTIONS_CONTROL.humanTitle}</h3>
              <p>{AI_SOLUTIONS_CONTROL.humanBody}</p>
            </article>
          </div>
        </section>

        <section className="aisol-compare" aria-labelledby="aisol-fit-title">
          <h2 id="aisol-fit-title">{AI_SOLUTIONS_FIT.title}</h2>
          <p>{AI_SOLUTIONS_FIT.lead}</p>
          <div>
            <article>
              <h3>{AI_SOLUTIONS_FIT.beforeTitle}</h3>
              <ul>
                {AI_SOLUTIONS_FIT.before.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article>
              <h3>{AI_SOLUTIONS_FIT.afterTitle}</h3>
              <ul>
                {AI_SOLUTIONS_FIT.after.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <div className={AISOL_ARCH_CLASS} data-testid="ai-solutions-architecture">
          <h2 className="aisol-arch-title">{AI_SOLUTIONS_ARCHITECTURE_TITLE}</h2>
          <ul className={AISOL_ARCH_GRID_CLASS}>
            {AI_SOLUTIONS_ARCHITECTURE.map((card) => (
              <li key={card.id} className={AISOL_CARD_CLASS}>
                <span className="aisol-card-icon" aria-hidden>
                  <RuleIcon id={card.id} />
                </span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </li>
            ))}
          </ul>
          <div className={AISOL_STACK_CLASS} data-testid="ai-solutions-stack">
            <p className="aisol-stack-label">Named options</p>
            <ul className="aisol-stack-list">
              {AI_SOLUTIONS_STACK.map((item) => (
                <li key={item.id} className="aisol-stack-badge">
                  <img src={resolveTechIconUrl({ slug: item.slug, alt: item.label })} alt="" />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section className="aisol-journey" aria-labelledby="aisol-process-title">
          <h2 id="aisol-process-title">{AI_SOLUTIONS_PROCESS.title}</h2>
          <ol>
            {AI_SOLUTIONS_PROCESS.steps.map((item, index) => (
              <li key={item.id}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <div className={AISOL_ENGAGE_CLASS}>
          <div className="aisol-engage-copy">
            <h2 id="aisol-final-title">{AI_SOLUTIONS_FINAL.title}</h2>
            <p className="aisol-engage-lead">{AI_SOLUTIONS_FINAL.body}</p>
            <div className="aisol-actions">
              <a className="btn btn-primary aisol-hero-cta" href="#pipeline-scoping">
                {AI_SOLUTIONS_CTA_LABEL}
              </a>
              <Link className="btn btn-secondary aisol-hero-cta" to={AI_SOLUTIONS_AUDIT_HREF}>
                {AI_SOLUTIONS_AUDIT_CTA}
              </Link>
            </div>
          </div>
          <form
            id="pipeline-scoping"
            className={AISOL_FORM_CLASS}
            onSubmit={onSubmit}
            aria-labelledby="pipeline-scoping-title"
          >
            <h2 id="pipeline-scoping-title">{AI_SOLUTIONS_FORM.title}</h2>
            <div className={AISOL_FIELD_CLASS}>
              <label htmlFor="pipeline-engagement-scope">{AI_SOLUTIONS_FORM.scopeLabel}</label>
              <input id="pipeline-engagement-scope" value={AI_SOLUTIONS_FORM.serviceNeeded} readOnly />
            </div>
            <div className={AISOL_FIELD_CLASS}>
              <label htmlFor="pipeline-name">{AI_SOLUTIONS_FORM.nameLabel}</label>
              <input
                id="pipeline-name"
                value={name}
                onChange={(event) => setName(sanitizeNameInput(event.target.value))}
                placeholder={AI_SOLUTIONS_FORM.namePlaceholder}
                autoComplete="name"
                required
              />
            </div>
            <div className={AISOL_FIELD_CLASS}>
              <label htmlFor="pipeline-email">{AI_SOLUTIONS_FORM.emailLabel}</label>
              <input
                id="pipeline-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={AI_SOLUTIONS_FORM.emailPlaceholder}
                autoComplete="email"
                required
              />
            </div>
            <div className={AISOL_FIELD_CLASS}>
              <label htmlFor="pipeline-company">{AI_SOLUTIONS_FORM.companyLabel}</label>
              <input
                id="pipeline-company"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                placeholder={AI_SOLUTIONS_FORM.companyPlaceholder}
                autoComplete="organization"
                required
              />
            </div>
            <div className={AISOL_FIELD_CLASS}>
              <label htmlFor="pipeline-scope">{AI_SOLUTIONS_FORM.projectLabel}</label>
              <textarea
                id="pipeline-scope"
                value={project}
                onChange={(event) => setProject(event.target.value)}
                placeholder={AI_SOLUTIONS_FORM.projectPlaceholder}
                required
                rows={5}
              />
            </div>
            <button className="btn btn-primary" type="submit" disabled={submitting}>
              {submitting ? "Sending…" : AI_SOLUTIONS_FORM.submitLabel}
            </button>
            {error ? (
              <p className="error" role="alert">
                {error}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
