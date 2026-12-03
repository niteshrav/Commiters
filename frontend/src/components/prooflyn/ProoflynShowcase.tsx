import { useState } from "react";
import { Link } from "react-router-dom";
import { PROOFLYN_SHOWCASE as copy } from "../../lib/prooflynShowcase";
import "../../styles/prooflynCaseStudy.css";

type ProoflynShowcaseProps = { className?: string };

export default function ProoflynShowcase({ className }: ProoflynShowcaseProps) {
  const [stepId, setStepId] = useState(copy.solution.steps[0].id);
  const [tabId, setTabId] = useState(copy.platform.tabs[0].id);
  const step = copy.solution.steps.find((item) => item.id === stepId) ?? copy.solution.steps[0];
  const tab = copy.platform.tabs.find((item) => item.id === tabId) ?? copy.platform.tabs[0];

  return (
    <article className={["pf-study", className].filter(Boolean).join(" ")} data-testid="prooflyn-case-study-page">
      <header className="pf-hero">
        <div className="pf-wrap pf-hero-grid">
          <div>
            <p className="pf-kicker">{copy.hero.kicker}</p>
            <h1>{copy.hero.title}</h1>
            <p>{copy.hero.subtitle}</p>
            <div className="pf-actions">
              <Link className="pf-button" to={copy.hero.ctaTo}>{copy.hero.cta}</Link>
              <Link className="pf-text-link" to={copy.hero.productTo}>{copy.hero.productLabel}</Link>
            </div>
          </div>
          <figure className="pf-browser">
            <img src={copy.hero.image} alt={copy.hero.imageAlt} />
          </figure>
        </div>
      </header>

      <section className="pf-section" aria-labelledby="pf-challenge">
        <div className="pf-wrap">
          <h2 id="pf-challenge">{copy.challenge.title}</h2>
          <p className="pf-lead">{copy.challenge.lead}</p>
          <ul className="pf-list">
            {copy.challenge.points.map((point) => (
              <li key={point.title}><h3>{point.title}</h3><p>{point.body}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pf-section pf-section-alt" aria-labelledby="pf-vision">
        <div className="pf-wrap pf-split">
          <div>
            <h2 id="pf-vision">{copy.vision.title}</h2>
            <p className="pf-lead">{copy.vision.lead}</p>
            <ul className="pf-list">
              {copy.vision.points.map((point) => (
                <li key={point.title}><h3>{point.title}</h3><p>{point.body}</p></li>
              ))}
            </ul>
          </div>
          <figure className="pf-browser">
            <img src={`${"/assets/trusttap/live/screen-home.jpg"}`} alt="The public Prooflyn product page." loading="lazy" />
          </figure>
        </div>
      </section>

      <section className="pf-section" aria-labelledby="pf-solution">
        <div className="pf-wrap">
          <h2 id="pf-solution">{copy.solution.title}</h2>
          <p className="pf-lead">{copy.solution.lead}</p>
          <div className="pf-steps">
            {copy.solution.steps.map((item) => (
              <button key={item.id} type="button" aria-pressed={item.id === step.id} onClick={() => setStepId(item.id)}>
                {item.title}
              </button>
            ))}
          </div>
          <div className="pf-panel"><h3>{step.title}</h3><p>{step.body}</p></div>
        </div>
      </section>

      <section className="pf-section pf-section-alt" aria-labelledby="pf-architecture">
        <div className="pf-wrap">
          <h2 id="pf-architecture">{copy.architecture.title}</h2>
          <p className="pf-lead">{copy.architecture.lead}</p>
          <ol className="pf-layers">
            {copy.architecture.layers.map((layer) => (
              <li key={layer.title}><strong>{layer.title}</strong><p>{layer.body}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pf-section" aria-labelledby="pf-platform">
        <div className="pf-wrap pf-platform">
          <div>
            <h2 id="pf-platform">{copy.platform.title}</h2>
            <p className="pf-lead">{copy.platform.lead}</p>
            <div className="pf-tabs" role="tablist" aria-label="Prooflyn platform">
              {copy.platform.tabs.map((item) => (
                <button key={item.id} type="button" role="tab" aria-selected={item.id === tab.id} onClick={() => setTabId(item.id)}>
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <figure className="pf-browser">
            <img src={tab.image} alt={tab.alt} />
            <figcaption className="pf-panel">{tab.body}</figcaption>
          </figure>
        </div>
      </section>

      <section className="pf-section pf-section-alt" aria-labelledby="pf-dinepro">
        <div className="pf-wrap">
          <h2 id="pf-dinepro">{copy.dinepro.title}</h2>
          <p className="pf-lead">{copy.dinepro.lead}</p>
          <ul className="pf-list">
            {copy.dinepro.points.map((point) => <li key={point}><p>{point}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="pf-section" aria-labelledby="pf-tech">
        <div className="pf-wrap">
          <h2 id="pf-tech">{copy.technology.title}</h2>
          <p className="pf-lead">{copy.technology.lead}</p>
          <ul className="pf-chips">{copy.technology.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="pf-cta" aria-labelledby="pf-cta">
        <div className="pf-wrap">
          <div className="pf-cta-panel">
            <h2 id="pf-cta">{copy.cta.title}</h2>
            <p>{copy.cta.subtitle}</p>
            <Link className="pf-button" to={copy.cta.to}>{copy.cta.label}</Link>
          </div>
        </div>
      </section>
    </article>
  );
}
