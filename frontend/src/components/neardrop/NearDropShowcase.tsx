import { useState } from "react";
import { Link } from "react-router-dom";
import { NEARDROP_SHOWCASE as copy } from "../../lib/neardropShowcase";
import { getWorkCaseStudy, relatedWorkCaseStudies } from "../../lib/workCaseStudyProjects";
import "../../styles/neardropShowcase.css";

type NearDropShowcaseProps = { className?: string };

export default function NearDropShowcase({ className }: NearDropShowcaseProps) {
  const [tabId, setTabId] = useState(copy.inside.tabs[0].id);
  const [stepId, setStepId] = useState(copy.journey.steps[0].id);
  const tab = copy.inside.tabs.find((item) => item.id === tabId) ?? copy.inside.tabs[0];
  const step = copy.journey.steps.find((item) => item.id === stepId) ?? copy.journey.steps[0];
  const related = relatedWorkCaseStudies(getWorkCaseStudy("neardrop-mvp"));

  return (
    <article className={["nd-study", className].filter(Boolean).join(" ")} data-testid="neardrop-case-study-page">
      <header className="nd-hero">
        <div className="nd-wrap nd-hero-grid">
          <div>
            <p className="nd-kicker">{copy.hero.kicker}</p>
            <h1>{copy.hero.title}</h1>
            <p className="nd-lead">{copy.hero.subtitle}</p>
            <p className="nd-note">{copy.hero.note}</p>
          </div>
          <figure className="nd-stage">
            <img src={copy.image.src} alt={copy.image.alt} />
            <figcaption>Concept preview</figcaption>
          </figure>
        </div>
      </header>

      <section className="nd-section nd-soft">
        <div className="nd-wrap">
          <h2>{copy.problem.title}</h2>
          <p className="nd-lead">{copy.problem.lead}</p>
          <ol className="nd-cards">
            {copy.problem.items.map((item, index) => (
              <li key={item.title}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="nd-section">
        <div className="nd-wrap">
          <h2>{copy.solution.title}</h2>
          <p className="nd-lead">{copy.solution.lead}</p>
          <div className="nd-split">
            <div>
              <p className="nd-kicker">Shown in the preview</p>
              <ul className="nd-cards">
                {copy.solution.shown.map((item) => (
                  <li key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="nd-kicker">Written in the brief</p>
              <ul className="nd-cards">
                {copy.solution.planned.map((item) => (
                  <li key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="nd-section nd-soft">
        <div className="nd-wrap">
          <h2>{copy.inside.title}</h2>
          <p className="nd-lead">{copy.inside.lead}</p>
          <div className="nd-tabs" role="tablist" aria-label="Concept preview">
            {copy.inside.tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === tab.id}
                onClick={() => setTabId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="nd-panel" role="tabpanel">
            <figure className="nd-frame" data-focus={tab.focus}>
              <img src={copy.image.src} alt="" />
            </figure>
            <div>
              <h3>{tab.label}</h3>
              <p>{tab.body}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="nd-section">
        <div className="nd-wrap">
          <h2>{copy.journey.title}</h2>
          <p className="nd-lead">{copy.journey.lead}</p>
          <div className="nd-steps">
            {copy.journey.steps.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={item.id === step.id ? "is-active" : undefined}
                onClick={() => setStepId(item.id)}
              >
                <span>0{index + 1}</span>
                {item.title}
              </button>
            ))}
          </div>
          <p className="nd-step-copy">{step.body}</p>
        </div>
      </section>

      <section className="nd-section nd-soft">
        <div className="nd-wrap">
          <h2>{copy.usp.title}</h2>
          <ul className="nd-cards nd-three">
            {copy.usp.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="nd-section">
        <div className="nd-wrap">
          <h2>{copy.tech.title}</h2>
          <p className="nd-lead">{copy.tech.lead}</p>
          <ul className="nd-chips">
            {copy.tech.named.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <p className="nd-note">{copy.tech.also}</p>
        </div>
      </section>

      <section className="nd-section nd-soft">
        <div className="nd-wrap">
          <h2>{copy.outcomes.title}</h2>
          <p className="nd-lead">{copy.outcomes.lead}</p>
          <ul className="nd-cards nd-four">
            {copy.outcomes.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="nd-section" data-testid="neardrop-related">
        <div className="nd-wrap">
          <h2>More Commiters work</h2>
          <ul className="nd-related">
            {related.map((study) => (
              <li key={study.id}>
                <Link to={study.route}>{study.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="nd-cta">
        <div className="nd-wrap">
          <h2>{copy.cta.title}</h2>
          <p>{copy.cta.body}</p>
          <Link className="nd-button" to={copy.cta.to}>
            {copy.cta.label}
          </Link>
        </div>
      </section>
    </article>
  );
}
