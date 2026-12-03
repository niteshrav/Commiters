import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ECOROUTE_SHOWCASE as copy } from "../../lib/ecoRouteShowcase";
import "../../styles/ecoRouteShowcase.css";

type EcoRouteShowcaseProps = { className?: string };

export default function EcoRouteShowcase({ className }: EcoRouteShowcaseProps) {
  const [criticalOnly, setCriticalOnly] = useState(false);
  const [routeId, setRouteId] = useState(copy.routes[0].id);
  const [tabId, setTabId] = useState(copy.inside.tabs[0].id);
  const [stepId, setStepId] = useState(copy.journey.steps[0].id);

  const matches = useMemo(
    () => copy.routes.filter((route) => !criticalOnly || route.critical),
    [criticalOnly],
  );
  const selected = matches.find((route) => route.id === routeId) ?? matches[0];
  const tab = copy.inside.tabs.find((item) => item.id === tabId) ?? copy.inside.tabs[0];
  const step = copy.journey.steps.find((item) => item.id === stepId) ?? copy.journey.steps[0];
  const shot = copy.images[tab.image];
  const phone = "phone" in tab && tab.phone;

  return (
    <article className={["eco-study", className].filter(Boolean).join(" ")} data-testid="ecoroute-case-study-page">
      <header className="eco-hero">
        <div className="eco-wrap eco-hero-grid">
          <div>
            <p className="eco-kicker">{copy.hero.kicker}</p>
            <h1>{copy.hero.title}</h1>
            <p className="eco-lead">{copy.hero.subtitle}</p>
            <p className="eco-note">{copy.hero.note}</p>
            <a className="eco-button" href={copy.cta.secondaryHref}>{copy.cta.secondary}</a>
          </div>
          <div>
            <figure className="eco-browser">
              <img src={copy.images.dashboard.src} alt={copy.images.dashboard.alt} />
            </figure>
            <ul className="eco-floats">
              {copy.floats.map((card) => (
                <li key={card.label}><span>{card.label}</span><strong>{card.value}</strong></li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <section className="eco-section">
        <div className="eco-wrap eco-split">
          <div>
            <h2>{copy.challenge.title}</h2>
            <p className="eco-lead">{copy.challenge.lead}</p>
          </div>
          <ol>
            {copy.challenge.points.map((point, index) => (
              <li key={point.title}><span>0{index + 1}</span><h3>{point.title}</h3><p>{point.body}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="eco-section eco-paper">
        <div className="eco-wrap">
          <h2>{copy.solution.title}</h2>
          <div className="eco-features">
            {copy.solution.sections.map((section) => (
              <article key={section.id}><h3>{section.title}</h3><p>{section.body}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="eco-section">
        <div className="eco-wrap">
          <h2>Look through the sample routes</h2>
          <p className="eco-lead">These rows are copied from the hosted dataset. Choosing one here does not recalculate a route and is not connected to the live app.</p>
          <div className="eco-filters" role="group" aria-label="Route list">
            <button type="button" className={!criticalOnly ? "is-active" : undefined} onClick={() => setCriticalOnly(false)}>All 15 routes</button>
            <button type="button" className={criticalOnly ? "is-active" : undefined} onClick={() => setCriticalOnly(true)}>Six critical routes</button>
          </div>
          <div className="eco-results">
            <ul>
              {matches.map((route) => (
                <li key={route.id}>
                  <button type="button" className={selected?.id === route.id ? "is-active" : undefined} onClick={() => setRouteId(route.id)}>
                    <strong>{route.id}</strong>
                    <span>{route.area}{route.critical ? " · Critical" : ""}</span>
                  </button>
                </li>
              ))}
            </ul>
            {selected ? (
              <article>
                <p className="eco-kicker">{selected.critical ? "Critical in the sample" : "Sample route"}</p>
                <h3>{selected.area}</h3>
                <p>{selected.id}</p>
                <dl>
                  <div><dt>Average speed</dt><dd>{selected.speed} km/h</dd></div>
                  <div><dt>Vehicles per hour</dt><dd>{selected.vehicles.toLocaleString("en-IN")}</dd></div>
                  <div><dt>Congestion score</dt><dd>{selected.congestion}</dd></div>
                  <div><dt>CO2</dt><dd>{selected.co2} kg/hour</dd></div>
                </dl>
              </article>
            ) : null}
          </div>
        </div>
      </section>

      <section className="eco-section eco-paper">
        <div className="eco-wrap">
          <h2>{copy.inside.title}</h2>
          <div className="eco-tabs" role="tablist" aria-label="Inside EcoRoute">
            {copy.inside.tabs.map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={item.id === tab.id} className={item.id === tab.id ? "is-active" : undefined} onClick={() => setTabId(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="eco-panel" role="tabpanel">
            <figure className={phone ? "eco-browser is-phone" : "eco-browser"}>
              <img src={shot.src} alt={shot.alt} />
            </figure>
            <div>
              <h3>{tab.label}</h3>
              <p>{tab.body}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="eco-section eco-ink">
        <div className="eco-wrap eco-journey">
          <div>
            <h2>{copy.journey.title}</h2>
            <p key={step.id}>{step.body}</p>
          </div>
          <ol>
            {copy.journey.steps.map((item, index) => (
              <li key={item.id}>
                <button type="button" className={item.id === step.id ? "is-active" : undefined} onClick={() => setStepId(item.id)}>
                  <span>{index + 1}</span>{item.title}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="eco-section">
        <div className="eco-wrap">
          <h2>{copy.architecture.title}</h2>
          <p className="eco-lead">{copy.architecture.lead}</p>
          <ol className="eco-arch">
            {copy.architecture.nodes.map((node) => (
              <li key={node.title}><strong>{node.title}</strong><span>{node.body}</span></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="eco-section eco-paper">
        <div className="eco-wrap eco-value">
          <h2>{copy.value.title}</h2>
          <ul>{copy.value.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </div>
      </section>

      <section className="eco-section eco-tech">
        <div className="eco-wrap">
          <h2>{copy.technology.title}</h2>
          <p className="eco-lead">{copy.technology.lead}</p>
          <ul>{copy.technology.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="eco-cta">
        <div className="eco-wrap">
          <h2>{copy.cta.title}</h2>
          <p>{copy.cta.subtitle}</p>
          <div className="eco-cta-actions">
            <Link className="eco-button" to={copy.cta.to}>{copy.cta.label}</Link>
            <a className="eco-button eco-button-ghost" href={copy.cta.secondaryHref}>{copy.cta.secondary}</a>
          </div>
        </div>
      </section>
    </article>
  );
}
