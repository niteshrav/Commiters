import { useState } from "react";
import { Link } from "react-router-dom";
import { COMMITERS_SHOWCASE as copy } from "../../lib/commitersShowcase";
import "../../styles/commitersShowcase.css";

type CommitersShowcaseProps = {
  className?: string;
};

export default function CommitersShowcase({ className }: CommitersShowcaseProps) {
  const [stepId, setStepId] = useState(copy.approach.steps[0].id);
  const [tabId, setTabId] = useState(copy.explore.tabs[0].id);
  const [problemId, setProblemId] = useState(copy.problems.items[0].id);
  const [nodeId, setNodeId] = useState(copy.structure.nodes[0].id);
  const step = copy.approach.steps.find((item) => item.id === stepId) ?? copy.approach.steps[0];
  const tab = copy.explore.tabs.find((item) => item.id === tabId) ?? copy.explore.tabs[0];
  const problem = copy.problems.items.find((item) => item.id === problemId) ?? copy.problems.items[0];
  const node = copy.structure.nodes.find((item) => item.id === nodeId) ?? copy.structure.nodes[0];

  return (
    <article className={["cms-study", className].filter(Boolean).join(" ")}>
      <header className="cms-hero">
        <div className="cms-wrap cms-hero-grid">
          <div className="cms-hero-copy">
            <p className="cms-kicker">{copy.hero.kicker}</p>
            <h1>{copy.hero.title}</h1>
            <p>{copy.hero.subtitle}</p>
            <div className="cms-actions">
              <Link className="cms-button" to={copy.hero.ctaTo}>
                {copy.hero.cta}
              </Link>
              <Link className="cms-text-link" to={copy.hero.liveTo}>
                {copy.hero.liveLabel}
              </Link>
            </div>
          </div>
          <div className="cms-stage">
            <p className="cms-float cms-float-a">Services, projects, enquiries</p>
            <figure className="cms-browser">
              <div className="cms-browser-bar" aria-hidden="true">
                <span />
                <span />
                <span />
                <strong>commiters.com</strong>
              </div>
              <img src={copy.hero.image} alt={copy.hero.imageAlt} />
            </figure>
            <p className="cms-float cms-float-b">Start a project</p>
          </div>
        </div>
      </header>

      <section className="cms-section" aria-labelledby="cms-challenge">
        <div className="cms-wrap cms-split">
          <div>
            <h2 id="cms-challenge">{copy.challenge.title}</h2>
            <p className="cms-lead">{copy.challenge.lead}</p>
            <ul className="cms-points">
              {copy.challenge.points.map((point) => (
                <li key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <figure className="cms-shot cms-browser">
            <img src={copy.challenge.image} alt={copy.challenge.imageAlt} loading="lazy" />
          </figure>
        </div>
      </section>

      <section className="cms-section cms-section-alt" aria-labelledby="cms-approach">
        <div className="cms-wrap">
          <h2 id="cms-approach">{copy.approach.title}</h2>
          <p className="cms-lead">{copy.approach.lead}</p>
          <div className="cms-steps" role="list">
            {copy.approach.steps.map((item, index) => (
              <button
                className="cms-step"
                type="button"
                key={item.id}
                aria-pressed={item.id === step.id}
                onClick={() => setStepId(item.id)}
              >
                <span>{index + 1}</span>
                <strong>{item.title}</strong>
              </button>
            ))}
          </div>
          <div className="cms-panel">
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        </div>
      </section>

      <section className="cms-section" aria-labelledby="cms-explore">
        <div className="cms-wrap cms-explore">
          <div>
            <h2 id="cms-explore">{copy.explore.title}</h2>
            <p className="cms-lead">{copy.explore.lead}</p>
            <div className="cms-tabs" role="tablist" aria-label="Website sections">
              {copy.explore.tabs.map((item) => (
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
          </div>
          <figure className="cms-browser">
            <div className="cms-browser-bar" aria-hidden="true">
              <span />
              <span />
              <span />
              <strong>commiters.com</strong>
            </div>
            <img src={tab.image} alt={tab.alt} />
            <figcaption className="cms-panel">{tab.body}</figcaption>
          </figure>
        </div>
      </section>

      <section className="cms-section cms-section-alt" aria-labelledby="cms-problem">
        <div className="cms-wrap cms-problem">
          <div>
            <h2 id="cms-problem">{copy.problems.title}</h2>
            <p className="cms-lead">{copy.problems.lead}</p>
            <div className="cms-problems">
              {copy.problems.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === problem.id}
                  onClick={() => setProblemId(item.id)}
                >
                  {item.problem}
                </button>
              ))}
            </div>
          </div>
          <div className="cms-solution">
            <p>The matching solution</p>
            <h3>{problem.solution}</h3>
            <p>{problem.body}</p>
          </div>
        </div>
      </section>

      <section className="cms-section" aria-labelledby="cms-structure">
        <div className="cms-wrap">
          <h2 id="cms-structure">{copy.structure.title}</h2>
          <p className="cms-lead">{copy.structure.lead}</p>
          <div className="cms-flow">
            {copy.structure.nodes.map((item) => (
              <button
                className="cms-node"
                type="button"
                key={item.id}
                aria-pressed={item.id === node.id}
                onClick={() => setNodeId(item.id)}
              >
                <span aria-hidden="true">→</span>
                <strong>{item.title}</strong>
              </button>
            ))}
          </div>
          <div className="cms-panel">
            <h3>{node.title}</h3>
            <p>{node.body}</p>
          </div>
        </div>
      </section>

      <section className="cms-section cms-section-alt" aria-labelledby="cms-features">
        <div className="cms-wrap">
          <h2 id="cms-features">{copy.features.title}</h2>
          <p className="cms-lead">{copy.features.lead}</p>
          <div className="cms-features">
            {copy.features.items.map((item) => (
              <article className="cms-feature" key={item.title}>
                <figure className="cms-shot cms-browser">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                </figure>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <span className="cms-value-label">Business value</span>
                  <p>{item.value}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cms-section" aria-labelledby="cms-value">
        <div className="cms-wrap">
          <h2 id="cms-value">{copy.value.title}</h2>
          <div className="cms-values">
            {copy.value.items.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cms-section cms-tech" aria-labelledby="cms-tech">
        <div className="cms-wrap">
          <h2 id="cms-tech">{copy.technology.title}</h2>
          <p className="cms-lead">{copy.technology.lead}</p>
          <ul className="cms-chips">
            {copy.technology.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cms-cta" aria-labelledby="cms-cta">
        <div className="cms-wrap">
          <div className="cms-cta-panel">
            <h2 id="cms-cta">{copy.cta.title}</h2>
            <p>{copy.cta.subtitle}</p>
            <Link className="cms-button" to={copy.cta.to}>
              {copy.cta.label}
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
