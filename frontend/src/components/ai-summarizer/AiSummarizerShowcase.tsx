import { useState } from "react";
import { Link } from "react-router-dom";
import { AI_SUMMARIZER_SHOWCASE as copy } from "../../lib/aiSummarizerShowcase";
import { getWorkCaseStudy, relatedWorkCaseStudies } from "../../lib/workCaseStudyProjects";
import "../../styles/aiSummarizerShowcase.css";

type AiSummarizerShowcaseProps = { className?: string };

export default function AiSummarizerShowcase({ className }: AiSummarizerShowcaseProps) {
  const [stageId, setStageId] = useState(copy.transform.stages[0].id);
  const [tabId, setTabId] = useState(copy.inside.tabs[0].id);
  const [stepId, setStepId] = useState(copy.journey.steps[0].id);
  const stage = copy.transform.stages.find((item) => item.id === stageId) ?? copy.transform.stages[0];
  const tab = copy.inside.tabs.find((item) => item.id === tabId) ?? copy.inside.tabs[0];
  const step = copy.journey.steps.find((item) => item.id === stepId) ?? copy.journey.steps[0];
  const related = relatedWorkCaseStudies(getWorkCaseStudy("ai-summarizer"));
  const showFields = stage.id === "structured" || stage.id === "summary";

  return (
    <article className={["sum-study", className].filter(Boolean).join(" ")} data-testid="ai-summarizer-case-study-page">
      <header className="sum-hero">
        <div className="sum-wrap sum-hero-grid">
          <div>
            <p className="sum-kicker">{copy.hero.kicker}</p>
            <h1>{copy.hero.title}</h1>
            <p className="sum-lead">{copy.hero.subtitle}</p>
            <p className="sum-note">{copy.hero.note}</p>
          </div>
          <figure className="sum-stage">
            <img src={copy.image.src} alt={copy.image.alt} />
            <figcaption>Project diagram</figcaption>
          </figure>
        </div>
      </header>

      <section className="sum-section sum-soft">
        <div className="sum-wrap">
          <h2>{copy.challenge.title}</h2>
          <p className="sum-lead">{copy.challenge.lead}</p>
          <ol className="sum-cards">
            {copy.challenge.items.map((item, index) => (
              <li key={item.title}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sum-section">
        <div className="sum-wrap">
          <h2>{copy.solution.title}</h2>
          <ul className="sum-cards sum-three">
            {copy.solution.sections.map((item) => (
              <li key={item.id}>
                <p className="sum-kicker">{item.kicker}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sum-section sum-soft">
        <div className="sum-wrap">
          <h2>{copy.transform.title}</h2>
          <p className="sum-lead">{copy.transform.lead}</p>
          <div className="sum-tabs" role="tablist" aria-label="Document demonstration">
            {copy.transform.stages.map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={item.id === stage.id} onClick={() => setStageId(item.id)}>
                {item.title}
              </button>
            ))}
          </div>
          <div className="sum-panel" role="tabpanel">
            <article className="sum-doc">
              <p className="sum-kicker">{copy.transform.document.label}</p>
              <h3>{copy.transform.document.title}</h3>
              <dl>
                <div>
                  <dt>Supplier</dt>
                  <dd>{copy.transform.document.supplier}</dd>
                </div>
                <div>
                  <dt>Number</dt>
                  <dd>{copy.transform.document.number}</dd>
                </div>
                <div>
                  <dt>Date</dt>
                  <dd>{copy.transform.document.date}</dd>
                </div>
                <div>
                  <dt>Amount</dt>
                  <dd>{copy.transform.document.amount}</dd>
                </div>
              </dl>
            </article>
            <article>
              <h3>{stage.title}</h3>
              <p>{stage.body}</p>
              {showFields ? (
                <ul className="sum-fields">
                  <li>Supplier · {copy.transform.document.supplier}</li>
                  <li>Number · {copy.transform.document.number}</li>
                  <li>Date · {copy.transform.document.date}</li>
                  <li>Amount · {copy.transform.document.amount}</li>
                </ul>
              ) : null}
            </article>
          </div>
        </div>
      </section>

      <section className="sum-section">
        <div className="sum-wrap">
          <h2>{copy.inside.title}</h2>
          <p className="sum-lead">{copy.inside.lead}</p>
          <div className="sum-tabs" role="tablist" aria-label="Study notes">
            {copy.inside.tabs.map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={item.id === tab.id} onClick={() => setTabId(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="sum-step-copy" role="tabpanel">
            <h3>{tab.label}</h3>
            <p>{tab.body}</p>
          </div>
        </div>
      </section>

      <section className="sum-section sum-soft">
        <div className="sum-wrap">
          <h2>{copy.journey.title}</h2>
          <p className="sum-lead">{copy.journey.lead}</p>
          <div className="sum-steps">
            {copy.journey.steps.map((item, index) => (
              <button key={item.id} type="button" className={item.id === step.id ? "is-active" : undefined} onClick={() => setStepId(item.id)}>
                <span>0{index + 1}</span>
                {item.title}
              </button>
            ))}
          </div>
          <p className="sum-step-copy">{step.body}</p>
        </div>
      </section>

      <section className="sum-section">
        <div className="sum-wrap">
          <h2>{copy.architecture.title}</h2>
          <ul className="sum-cards">
            {copy.architecture.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sum-section sum-soft">
        <div className="sum-wrap">
          <h2>{copy.tech.title}</h2>
          <p className="sum-lead">{copy.tech.lead}</p>
          <ul className="sum-chips">
            {copy.tech.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="sum-note">{copy.tech.note}</p>
        </div>
      </section>

      <section className="sum-section">
        <div className="sum-wrap">
          <h2>{copy.outcomes.title}</h2>
          <p className="sum-lead">{copy.outcomes.lead}</p>
          <ul className="sum-cards">
            {copy.outcomes.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sum-section sum-soft">
        <div className="sum-wrap">
          <h2>More Commiters work</h2>
          <ul className="sum-related">
            {related.map((study) => (
              <li key={study.id}>
                <Link to={study.route}>{study.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sum-cta">
        <div className="sum-wrap">
          <h2>{copy.cta.title}</h2>
          <p>{copy.cta.body}</p>
          <Link className="sum-button" to={copy.cta.to}>
            {copy.cta.label}
          </Link>
        </div>
      </section>
    </article>
  );
}
