import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { createLead } from "../lib/api";
import { withSiteCloudTheme } from "../lib/homeCloudTheme";
import { getRecaptchaSiteKey, getRecaptchaToken, loadRecaptcha } from "../lib/recaptcha";
import { usePageSeo } from "../hooks/usePageSeo";
import { ROUTES } from "../lib/routes";
import {
  READINESS_DISCLAIMER,
  READINESS_STEPS,
  READINESS_STORAGE_KEY,
  answerList,
  answerSummary,
  answerText,
  buildReadinessLeadMessage,
  questionsForStep,
  scoreAssessment,
  validateReadinessContact,
  validateStep,
  type ReadinessAnswers,
  type ReadinessContact,
  type ReadinessQuestion,
} from "../lib/projectReadiness";
import { downloadReadinessPdf } from "../lib/projectReadinessPdf";
import "../styles/projectReadiness.css";

const EMPTY_CONTACT: ReadinessContact = { name: "", business: "", email: "", phone: "", website: "" };

function loadDraft(): ReadinessAnswers {
  try {
    const raw = localStorage.getItem(READINESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as { answers?: ReadinessAnswers };
    return parsed.answers ?? {};
  } catch {
    return {};
  }
}

export default function ProjectReadinessPage() {
  usePageSeo({
    title: "Project Readiness Checker",
    description:
      "Evaluate your software requirements, identify missing information, and see the next step before development begins.",
    path: ROUTES.projectReadiness,
  });

  const [answers, setAnswers] = useState<ReadinessAnswers>(loadDraft);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [contact, setContact] = useState<ReadinessContact>(EMPTY_CONTACT);
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const onReport = step >= READINESS_STEPS.length;
  const report = useMemo(() => (onReport ? scoreAssessment(answers) : null), [answers, onReport]);
  const questions = questionsForStep(Math.min(step, READINESS_STEPS.length - 1), answers);

  useEffect(() => {
    localStorage.setItem(READINESS_STORAGE_KEY, JSON.stringify({ answers }));
  }, [answers]);

  useEffect(() => {
    if (!getRecaptchaSiteKey()) return;
    void loadRecaptcha().catch(() => undefined);
  }, []);

  function updateAnswer(question: ReadinessQuestion, value: string | string[]) {
    setAnswers((current) => ({ ...current, [question.id]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[question.id];
      return next;
    });
  }

  function toggleMulti(question: ReadinessQuestion, optionId: string) {
    const current = answerList(answers, question.id);
    const next = current.includes(optionId) ? current.filter((id) => id !== optionId) : [...current, optionId];
    updateAnswer(question, next);
  }

  function continueStep() {
    if (onReport) return;
    const nextErrors = validateStep(answers, step);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setStep((current) => current + 1);
  }

  async function copySummary() {
    if (!report) return;
    const text = [
      `${report.projectName} — ${report.score}/100 ${report.band.label}`,
      report.band.headline,
      READINESS_DISCLAIMER,
      "",
      ...report.categories.map((category) => `${category.label}: ${category.percent}%`),
      "",
      "Strengths:",
      ...report.strengths.map((item) => `- ${item}`),
      "",
      "Missing:",
      ...report.gaps.map((gap) => `- ${gap.missing}: ${gap.prepare}`),
      "",
      report.nextStep,
    ].join("\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
  }

  async function shareReport(event: FormEvent) {
    event.preventDefault();
    if (!report || submitting || submittedId) return;
    const nextErrors = validateReadinessContact(contact);
    setContactErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const recaptchaToken = await getRecaptchaToken();
      const result = await createLead({
        name: contact.name.trim(),
        email: contact.email.trim(),
        serviceNeeded: "Project Readiness Checker",
        referenceLinks: contact.website.trim(),
        timeline: "Not specified",
        message: buildReadinessLeadMessage(answers, report, contact),
        website: honeypot,
        recaptchaToken,
      });
      const id = result && typeof result === "object" && "id" in result && typeof result.id === "string" ? result.id : "submitted";
      setSubmittedId(id);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "The enquiry could not be sent.");
    } finally {
      setSubmitting(false);
    }
  }

  const progress = onReport ? 100 : Math.round((step / READINESS_STEPS.length) * 100);

  return (
    <div className={withSiteCloudTheme("prc")} data-testid="project-readiness-page">
      <section className="prc-hero section">
        <p className="prc-kicker">Start a project</p>
        <h1>Is Your Project Ready for Development?</h1>
        <p className="prc-lead">
          Turn your idea into a development-ready brief. Evaluate your requirements, identify missing information, and
          discover your next steps before development begins.
        </p>
      </section>

      <section className="prc-panel section" aria-labelledby="prc-step-title">
        <div className="prc-progress">
          <div className="prc-progress-meta">
            <span>{onReport ? "Report" : `Step ${step + 1} of ${READINESS_STEPS.length}`}</span>
            <span>{progress}%</span>
          </div>
          <div
            className="prc-progress-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-label="Assessment progress"
          >
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>

        {!onReport ? (
          <div className="prc-step">
            <h2 id="prc-step-title">{READINESS_STEPS[step].title}</h2>
            <p>{READINESS_STEPS[step].description}</p>
            <div className="prc-questions">
              {questions.map((question) => (
                <fieldset key={question.id} className="prc-question">
                  <legend>
                    {question.prompt}
                    {question.required ? <span className="prc-required"> Required</span> : null}
                  </legend>
                  {question.kind === "single" || question.kind === "multi" ? (
                    <div className="prc-choices" role={question.kind === "single" ? "radiogroup" : "group"}>
                      {question.options?.map((option) => {
                        const selected =
                          question.kind === "multi"
                            ? answerList(answers, question.id).includes(option.id)
                            : answerText(answers, question.id) === option.id;
                        return (
                          <label key={option.id} className={selected ? "prc-choice is-selected" : "prc-choice"}>
                            <input
                              type={question.kind === "multi" ? "checkbox" : "radio"}
                              name={question.id}
                              value={option.id}
                              checked={selected}
                              onChange={() =>
                                question.kind === "multi"
                                  ? toggleMulti(question, option.id)
                                  : updateAnswer(question, option.id)
                              }
                            />
                            <span>{option.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  ) : (
                    question.kind === "text" ? (
                      <input
                        className="prc-input"
                        value={answerText(answers, question.id)}
                        maxLength={question.maxLength}
                        placeholder={question.placeholder}
                        aria-invalid={Boolean(errors[question.id])}
                        onChange={(event) => updateAnswer(question, event.target.value)}
                      />
                    ) : (
                      <textarea
                        className="prc-input"
                        value={answerText(answers, question.id)}
                        maxLength={question.maxLength}
                        placeholder={question.placeholder}
                        rows={4}
                        aria-invalid={Boolean(errors[question.id])}
                        onChange={(event) => updateAnswer(question, event.target.value)}
                      />
                    )
                  )}
                  {errors[question.id] ? <p className="prc-error">{errors[question.id]}</p> : null}
                </fieldset>
              ))}
            </div>
            <div className="prc-nav">
              <button type="button" className="prc-button prc-button-quiet" onClick={() => setStep((current) => current - 1)} disabled={step === 0}>
                Back
              </button>
              <button type="button" className="prc-button" onClick={continueStep}>
                {step === READINESS_STEPS.length - 1 ? "See readiness report" : "Continue"}
              </button>
            </div>
          </div>
        ) : report ? (
          <div className="prc-report" data-testid="project-readiness-report">
            <h2 id="prc-step-title">{report.band.headline}</h2>
            <p className="prc-disclaimer">{READINESS_DISCLAIMER}</p>
            <dl className="prc-overview">
              <div>
                <dt>Project</dt>
                <dd>{report.projectName}</dd>
              </div>
              <div>
                <dt>Type</dt>
                <dd>{report.projectType}</dd>
              </div>
              <div>
                <dt>Industry</dt>
                <dd>{report.industry}</dd>
              </div>
              <div>
                <dt>Score</dt>
                <dd>
                  {report.score}/100 · {report.band.label}
                </dd>
              </div>
            </dl>
            <h3>Category scores</h3>
            <ul className="prc-scores">
              {report.categories.map((category) => (
                <li key={category.id}>
                  <span>{category.label}</span>
                  <strong>
                    {category.earned}/{category.applicableMax}
                  </strong>
                  <small>{category.percent}%</small>
                </li>
              ))}
            </ul>
            <h3>Strengths</h3>
            <ul>
              {report.strengths.length ? report.strengths.map((item) => <li key={item}>{item}</li>) : <li>No full-strength items were recorded.</li>}
            </ul>
            <h3>Missing information</h3>
            {report.gaps.length === 0 ? (
              <p>The completed answers did not leave a scored requirement open.</p>
            ) : (
              <ul className="prc-gaps">
                {report.gaps.map((gap) => (
                  <li key={gap.id} data-priority={gap.priority}>
                    <p className="prc-gap-title">
                      <span>{gap.priority}</span>
                      {gap.missing}
                    </p>
                    <p>
                      <strong>Why it matters. </strong>
                      {gap.why}
                    </p>
                    <p>
                      <strong>What to prepare. </strong>
                      {gap.prepare}
                    </p>
                    <p>{gap.timing === "blocks" ? "This blocks development planning." : "This can be decided during discovery."}</p>
                  </li>
                ))}
              </ul>
            )}
            <h3>Recommended next steps</h3>
            <ol>
              {report.actions.map((action) => (
                <li key={action}>{action.replace(/^\d+\.\s*/, "")}</li>
              ))}
            </ol>
            <p>
              <strong>Suggested next step. </strong>
              {report.nextStep}
            </p>
            <div className="prc-actions">
              <button type="button" className="prc-button" onClick={() => downloadReadinessPdf(report, answerSummary(answers))}>
                Download Project Readiness Report
              </button>
              <button type="button" className="prc-button prc-button-quiet" onClick={() => void copySummary()}>
                {copied ? "Summary copied" : "Copy Project Summary"}
              </button>
              <button type="button" className="prc-button prc-button-quiet" onClick={() => setStep(step - 1)}>
                Back
              </button>
            </div>

            <form className="prc-share" onSubmit={shareReport} aria-label="Share project details with Commiters">
              <h3>Share Project Details with Commiters</h3>
              <p>The score, missing items, and your answers are sent with this enquiry. They are not published.</p>
              <label>
                Name
                <input value={contact.name} autoComplete="name" onChange={(event) => setContact({ ...contact, name: event.target.value })} />
                {contactErrors.name ? <span className="prc-error">{contactErrors.name}</span> : null}
              </label>
              <label>
                Business name
                <input value={contact.business} autoComplete="organization" onChange={(event) => setContact({ ...contact, business: event.target.value })} />
                {contactErrors.business ? <span className="prc-error">{contactErrors.business}</span> : null}
              </label>
              <label>
                Email
                <input type="email" value={contact.email} autoComplete="email" onChange={(event) => setContact({ ...contact, email: event.target.value })} />
                {contactErrors.email ? <span className="prc-error">{contactErrors.email}</span> : null}
              </label>
              <label>
                Phone number
                <input value={contact.phone} autoComplete="tel" onChange={(event) => setContact({ ...contact, phone: event.target.value })} />
                {contactErrors.phone ? <span className="prc-error">{contactErrors.phone}</span> : null}
              </label>
              <label>
                Company website
                <input value={contact.website} autoComplete="url" placeholder="Optional" onChange={(event) => setContact({ ...contact, website: event.target.value })} />
                {contactErrors.website ? <span className="prc-error">{contactErrors.website}</span> : null}
              </label>
              <label className="prc-honeypot" aria-hidden="true">
                Website
                <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
              </label>
              {submitError ? <p className="prc-error">{submitError}</p> : null}
              {submittedId ? (
                <p className="prc-success" role="status">
                  The enquiry was received. A member of the team can use this brief in the next conversation.
                </p>
              ) : (
                <button type="submit" className="prc-button" disabled={submitting}>
                  {submitting ? "Sending" : "Share Project Details with Commiters"}
                </button>
              )}
              <Link className="prc-text-link" to={ROUTES.contact}>
                Start a Project Enquiry
              </Link>
            </form>
          </div>
        ) : null}
      </section>
    </div>
  );
}
