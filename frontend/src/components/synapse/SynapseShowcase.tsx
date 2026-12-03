import { useState } from "react";
import { Link } from "react-router-dom";
import { SYNAPSE_SHOWCASE as copy } from "../../lib/synapseShowcase";
import "../../styles/synapseShowcase.css";

type SynapseShowcaseProps = { className?: string };

export default function SynapseShowcase({ className }: SynapseShowcaseProps) {
  const [areaId, setAreaId] = useState(copy.solution.sections[0].id);
  const [stepId, setStepId] = useState(copy.workflow.steps[0].id);
  const [tabId, setTabId] = useState(copy.inside.tabs[0].id);
  const area = copy.solution.sections.find((item) => item.id === areaId) ?? copy.solution.sections[0];
  const step = copy.workflow.steps.find((item) => item.id === stepId) ?? copy.workflow.steps[0];
  const tab = copy.inside.tabs.find((item) => item.id === tabId) ?? copy.inside.tabs[0];

  return (
    <article className={["sy-study", className].filter(Boolean).join(" ")} data-testid="synapse-case-study-page">
      <header className="sy-hero">
        <div className="sy-wrap sy-hero-grid">
          <div>
            <p className="sy-kicker">{copy.hero.kicker}</p>
            <h1>{copy.hero.title}</h1>
            <p className="sy-lead">{copy.hero.subtitle}</p>
            <div className="sy-actions">
              <Link className="sy-button" to={copy.hero.primary.to}>{copy.hero.primary.label}</Link>
              <a className="sy-text-link" href={copy.hero.secondary.href} target="_blank" rel="noreferrer">{copy.hero.secondary.label}</a>
            </div>
          </div>
          <div className="sy-stage">
            <figure className="sy-browser">
              <img src={copy.loginShot.src} alt={copy.loginShot.alt} width={1440} height={900} />
            </figure>
            <ul className="sy-float">
              {copy.areas.map((item) => (
                <li key={item.id}><strong>{item.title}</strong><span>{item.line}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <section className="sy-section sy-paper">
        <div className="sy-wrap sy-split">
          <div>
            <h2>{copy.challenge.title}</h2>
            <p className="sy-lead">{copy.challenge.lead}</p>
            <ol className="sy-list">
              {copy.challenge.points.map((point) => (
                <li key={point.title}><h3>{point.title}</h3><p>{point.body}</p></li>
              ))}
            </ol>
          </div>
          <figure className="sy-browser">
            <img src={copy.challenge.image.src} alt={copy.challenge.image.alt} width={1440} height={900} />
          </figure>
        </div>
      </section>

      <section className="sy-section">
        <div className="sy-wrap">
          <h2>{copy.solution.title}</h2>
          <p className="sy-lead">{copy.solution.lead}</p>
          <div className="sy-areas" role="tablist" aria-label="Four business areas">
            {copy.solution.sections.map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={item.id === area.id} className={item.id === area.id ? "is-active" : undefined} onClick={() => setAreaId(item.id)}>
                {item.title}
              </button>
            ))}
          </div>
          <div className="sy-area" role="tabpanel" key={area.id}>
            <figure className="sy-browser">
              <img src={area.image.src} alt={area.image.alt} width={1440} height={900} />
            </figure>
            <div>
              <ul className="sy-pills">{area.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <p>{area.body}</p>
              <p><strong>What this helps manage.</strong> {area.helps}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sy-section sy-slate">
        <div className="sy-wrap sy-flow">
          <div>
            <h2>{copy.workflow.title}</h2>
            <p className="sy-lead">{copy.workflow.lead}</p>
            <p className="sy-step-copy">{step.body}</p>
          </div>
          <ol>
            {copy.workflow.steps.map((item, index) => (
              <li key={item.id}>
                <button type="button" className={item.id === step.id ? "is-active" : undefined} onClick={() => setStepId(item.id)} onMouseEnter={() => setStepId(item.id)} onFocus={() => setStepId(item.id)}>
                  <span>0{index + 1}</span>{item.title}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sy-section sy-paper">
        <div className="sy-wrap">
          <h2>{copy.inside.title}</h2>
          <p className="sy-lead">{copy.inside.lead}</p>
          <div className="sy-tabs" role="tablist" aria-label="Inside Synapse">
            {copy.inside.tabs.map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={item.id === tab.id} className={item.id === tab.id ? "is-active" : undefined} onClick={() => setTabId(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="sy-panel" role="tabpanel" key={tab.id}>
            <figure className="sy-browser">
              <img src={tab.image.src} alt={tab.image.alt} width={1440} height={900} />
            </figure>
            <p>{tab.body}</p>
          </div>
        </div>
      </section>

      <section className="sy-section">
        <div className="sy-wrap sy-split">
          <div>
            <h2>{copy.access.title}</h2>
            <p className="sy-lead">{copy.access.lead}</p>
            <ul className="sy-roles">
              {copy.access.roles.map((role) => (
                <li key={role.title}><h3>{role.title}</h3><p>{role.body}</p></li>
              ))}
            </ul>
          </div>
          <figure className="sy-browser">
            <img src={copy.access.image.src} alt={copy.access.image.alt} width={1440} height={900} />
          </figure>
        </div>
      </section>

      <section className="sy-section sy-paper">
        <div className="sy-wrap">
          <h2>{copy.architecture.title}</h2>
          <p className="sy-lead">{copy.architecture.lead}</p>
          <div className="sy-arch">
            <p>{copy.architecture.center}</p>
            <ul>
              {copy.areas.map((item) => (
                <li key={item.id}><strong>{item.title}</strong><span>{item.line}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sy-section">
        <div className="sy-wrap sy-value">
          <h2>{copy.value.title}</h2>
          <ul>
            {copy.value.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </section>

      <section className="sy-section sy-tech">
        <div className="sy-wrap">
          <h2>{copy.technology.title}</h2>
          <p className="sy-lead">{copy.technology.lead}</p>
          <ul>
            {copy.technology.items.map((item) => (
              <li key={item.name}><strong>{item.name}</strong><span>{item.detail}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sy-cta">
        <div className="sy-wrap">
          <h2>{copy.cta.title}</h2>
          <p>{copy.cta.subtitle}</p>
          <Link className="sy-button" to={copy.cta.to}>{copy.cta.label}</Link>
        </div>
      </section>
    </article>
  );
}
