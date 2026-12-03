import { useState } from "react";
import { Link } from "react-router-dom";
import { CRM_SHOWCASE as copy } from "../../lib/crmShowcase";
import "../../styles/crmShowcase.css";

type CrmShowcaseProps = { className?: string };

export default function CrmShowcase({ className }: CrmShowcaseProps) {
  const [sectionId, setSectionId] = useState(copy.solution.sections[0].id);
  const [roleId, setRoleId] = useState(copy.roles.items[0].id);
  const [stepId, setStepId] = useState(copy.journey.steps[0].id);
  const [tabId, setTabId] = useState(copy.inside.tabs[0].id);
  const section = copy.solution.sections.find((item) => item.id === sectionId) ?? copy.solution.sections[0];
  const role = copy.roles.items.find((item) => item.id === roleId) ?? copy.roles.items[0];
  const step = copy.journey.steps.find((item) => item.id === stepId) ?? copy.journey.steps[0];
  const tab = copy.inside.tabs.find((item) => item.id === tabId) ?? copy.inside.tabs[0];

  return (
    <article className={["csa-study", className].filter(Boolean).join(" ")} data-testid="multi-role-crm-case-study-page">
      <header className="csa-hero">
        <div className="csa-wrap csa-hero-grid">
          <div>
            <p className="csa-kicker">{copy.hero.kicker}</p>
            <h1>{copy.hero.title}</h1>
            <p className="csa-lead">{copy.hero.subtitle}</p>
            <div className="csa-actions">
              <Link className="csa-button" to={copy.hero.primary.to}>{copy.hero.primary.label}</Link>
              <a className="csa-text-link" href={copy.hero.secondary.href} target="_blank" rel="noreferrer">{copy.hero.secondary.label}</a>
            </div>
          </div>
          <figure className="csa-browser">
            <img src={copy.home.src} alt={copy.home.alt} width={1440} height={520} />
          </figure>
        </div>
      </header>

      <section className="csa-section csa-paper">
        <div className="csa-wrap csa-split">
          <div>
            <h2>{copy.challenge.title}</h2>
            <p className="csa-lead">{copy.challenge.lead}</p>
            <ol className="csa-list">
              {copy.challenge.points.map((point) => (
                <li key={point.title}><h3>{point.title}</h3><p>{point.body}</p></li>
              ))}
            </ol>
          </div>
          <figure className="csa-browser">
            <img src={copy.challenge.image.src} alt={copy.challenge.image.alt} width={1440} height={900} />
          </figure>
        </div>
      </section>

      <section className="csa-section">
        <div className="csa-wrap">
          <h2>{copy.solution.title}</h2>
          <p className="csa-lead">{copy.solution.lead}</p>
          <div className="csa-tabs" role="tablist" aria-label="Platform areas">
            {copy.solution.sections.map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={item.id === section.id} className={item.id === section.id ? "is-active" : undefined} onClick={() => setSectionId(item.id)}>
                {item.title}
              </button>
            ))}
          </div>
          <div className="csa-panel" role="tabpanel" key={section.id}>
            <figure className="csa-browser">
              <img src={section.image.src} alt={section.image.alt} width={1440} height={900} />
            </figure>
            <div>
              <ul className="csa-pills">{section.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <p>{section.body}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="csa-section csa-paper">
        <div className="csa-wrap">
          <h2>{copy.roles.title}</h2>
          <p className="csa-lead">{copy.roles.lead}</p>
          <div className="csa-tabs" role="tablist" aria-label="Roles">
            {copy.roles.items.map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={item.id === role.id} className={item.id === role.id ? "is-active" : undefined} onClick={() => setRoleId(item.id)}>
                {item.title}
              </button>
            ))}
          </div>
          <div className="csa-panel" key={role.id}>
            <figure className="csa-browser">
              <img src={copy.roles.image.src} alt={copy.roles.image.alt} width={1440} height={900} />
            </figure>
            <div>
              <h3>{role.title}</h3>
              <p>{role.body}</p>
              <ul className="csa-pills">{role.actions.map((action) => <li key={action}>{action}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="csa-section csa-navy">
        <div className="csa-wrap csa-journey">
          <div>
            <h2>{copy.journey.title}</h2>
            <p className="csa-lead">{copy.journey.lead}</p>
            <p className="csa-bubble" key={step.id}>{step.body}</p>
          </div>
          <ol>
            {copy.journey.steps.map((item, index) => (
              <li key={item.id}>
                <button type="button" className={item.id === step.id ? "is-active" : undefined} onClick={() => setStepId(item.id)} onMouseEnter={() => setStepId(item.id)} onFocus={() => setStepId(item.id)}>
                  <span>{index + 1}</span>{item.title}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="csa-section">
        <div className="csa-wrap">
          <h2>{copy.inside.title}</h2>
          <p className="csa-lead">{copy.inside.lead}</p>
          <div className="csa-tabs" role="tablist" aria-label="Inside the platform">
            {copy.inside.tabs.map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={item.id === tab.id} className={item.id === tab.id ? "is-active" : undefined} onClick={() => setTabId(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="csa-panel" role="tabpanel" key={tab.id}>
            <figure className="csa-browser">
              <img src={tab.image.src} alt={tab.image.alt} width={1440} height={900} />
            </figure>
            <p>{tab.body}</p>
          </div>
        </div>
      </section>

      <section className="csa-section csa-paper">
        <div className="csa-wrap">
          <h2>{copy.architecture.title}</h2>
          <p className="csa-lead">{copy.architecture.lead}</p>
          <ol className="csa-arch">
            {copy.architecture.nodes.map((node) => (
              <li key={node.title}><strong>{node.title}</strong><span>{node.body}</span></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="csa-section">
        <div className="csa-wrap csa-value">
          <h2>{copy.value.title}</h2>
          <ul>
            {copy.value.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </section>

      <section className="csa-section csa-tech">
        <div className="csa-wrap">
          <h2>{copy.technology.title}</h2>
          <p className="csa-lead">{copy.technology.lead}</p>
          <ul>
            {copy.technology.items.map((item) => (
              <li key={item.name}><strong>{item.name}</strong><span>{item.detail}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="csa-cta">
        <div className="csa-wrap">
          <h2>{copy.cta.title}</h2>
          <p>{copy.cta.subtitle}</p>
          <Link className="csa-button" to={copy.cta.to}>{copy.cta.label}</Link>
        </div>
      </section>
    </article>
  );
}
