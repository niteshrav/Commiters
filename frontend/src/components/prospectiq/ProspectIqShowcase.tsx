import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { PROSPECTIQ_SHOWCASE as copy } from "../../lib/prospectIqShowcase";
import "../../styles/prospectIqShowcase.css";

type ProspectIqShowcaseProps = { className?: string };

export default function ProspectIqShowcase({ className }: ProspectIqShowcaseProps) {
  const [query, setQuery] = useState("");
  const [loan, setLoan] = useState<(typeof copy.loans)[number]>("Any loan");
  const [selectedId, setSelectedId] = useState(copy.samples[0].id);
  const [tabId, setTabId] = useState(copy.inside.tabs[0].id);
  const [stepId, setStepId] = useState(copy.journey.steps[0].id);

  const matches = useMemo(
    () =>
      copy.samples.filter((sample) => {
        const haystack = `${sample.name} ${sample.id}`.toLowerCase();
        const queryOk = haystack.includes(query.trim().toLowerCase());
        const loanOk = loan === "Any loan" || sample.loan === loan;
        return queryOk && loanOk;
      }),
    [loan, query],
  );
  const selected = matches.find((sample) => sample.id === selectedId) ?? matches[0];
  const tab = copy.inside.tabs.find((item) => item.id === tabId) ?? copy.inside.tabs[0];
  const step = copy.journey.steps.find((item) => item.id === stepId) ?? copy.journey.steps[0];
  const shot = copy.images[tab.image];
  const phone = "phone" in tab && tab.phone;

  return (
    <article className={["piq-study", className].filter(Boolean).join(" ")} data-testid="prospectiq-case-study-page">
      <header className="piq-hero">
        <div className="piq-wrap piq-hero-grid">
          <div>
            <p className="piq-kicker">{copy.hero.kicker}</p>
            <h1>{copy.hero.title}</h1>
            <p className="piq-lead">{copy.hero.subtitle}</p>
            <p className="piq-note">{copy.hero.note}</p>
            <a className="piq-button piq-button-ghost" href={copy.cta.secondaryHref}>{copy.cta.secondary}</a>
          </div>
          <div>
            <figure className="piq-browser">
              <img src={copy.images.dashboard.src} alt={copy.images.dashboard.alt} />
            </figure>
            <ul className="piq-floats">
              {copy.floats.map((card) => (
                <li key={card.label}><span>{card.label}</span><strong>{card.value}</strong></li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <section className="piq-section">
        <div className="piq-wrap piq-split">
          <div>
            <h2>{copy.challenge.title}</h2>
            <p className="piq-lead">{copy.challenge.lead}</p>
          </div>
          <ol>
            {copy.challenge.points.map((point, index) => (
              <li key={point.title}><span>0{index + 1}</span><h3>{point.title}</h3><p>{point.body}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="piq-section piq-paper">
        <div className="piq-wrap">
          <h2>{copy.solution.title}</h2>
          <div className="piq-features">
            {copy.solution.sections.map((section) => (
              <article key={section.id}><h3>{section.title}</h3><p>{section.body}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="piq-section">
        <div className="piq-wrap">
          <h2>Try a sample search</h2>
          <p className="piq-lead">These nine rows are taken from the hosted pipeline. The search runs on this page and is not connected to the live app.</p>
          <form className="piq-search" onSubmit={(event) => event.preventDefault()}>
            <label>
              Name or customer ID
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rakesh or CUST005" />
            </label>
            <label>
              Requested loan
              <select value={loan} onChange={(event) => setLoan(event.target.value as (typeof copy.loans)[number])}>
                {copy.loans.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
          </form>
          <div className="piq-results">
            <ul>
              {matches.map((sample) => (
                <li key={sample.id}>
                  <button type="button" className={selected?.id === sample.id ? "is-active" : undefined} onClick={() => setSelectedId(sample.id)}>
                    <strong>{sample.name}</strong>
                    <span>{sample.id} · {sample.loan} · {sample.score}</span>
                  </button>
                </li>
              ))}
              {matches.length === 0 ? <li className="piq-empty">No sample row matches that search.</li> : null}
            </ul>
            {selected ? (
              <article>
                <p className="piq-kicker">Synthetic sample</p>
                <h3>{selected.name}</h3>
                <p>{selected.id} · {selected.loan}</p>
                <dl>
                  <div><dt>Lead score</dt><dd>{selected.score}</dd></div>
                  <div><dt>Quality</dt><dd>{selected.quality}</dd></div>
                  {"risk" in selected ? <div><dt>Risk</dt><dd>{selected.risk}</dd></div> : null}
                  <div><dt>Monthly income</dt><dd>{selected.income}</dd></div>
                  <div><dt>Disposable income</dt><dd>{selected.disposable}</dd></div>
                  <div><dt>Suggested EMI</dt><dd>{selected.emi}</dd></div>
                  <div><dt>Repayment capacity</dt><dd>{selected.capacity}</dd></div>
                  {"fit" in selected ? <div><dt>Eligible products</dt><dd>{selected.fit}</dd></div> : null}
                </dl>
              </article>
            ) : null}
          </div>
        </div>
      </section>

      <section className="piq-section piq-paper">
        <div className="piq-wrap">
          <h2>{copy.inside.title}</h2>
          <div className="piq-tabs" role="tablist" aria-label="Inside ProspectIQ">
            {copy.inside.tabs.map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={item.id === tab.id} className={item.id === tab.id ? "is-active" : undefined} onClick={() => setTabId(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="piq-panel" role="tabpanel">
            <figure className={phone ? "piq-browser is-phone" : "piq-browser"}>
              <img src={shot.src} alt={shot.alt} />
            </figure>
            <div>
              <h3>{tab.label}</h3>
              <p>{tab.body}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="piq-section piq-ink">
        <div className="piq-wrap piq-journey">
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

      <section className="piq-section">
        <div className="piq-wrap">
          <h2>{copy.architecture.title}</h2>
          <p className="piq-lead">{copy.architecture.lead}</p>
          <ol className="piq-arch">
            {copy.architecture.nodes.map((node) => (
              <li key={node.title}><strong>{node.title}</strong><span>{node.body}</span></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="piq-section piq-paper">
        <div className="piq-wrap piq-value">
          <h2>{copy.value.title}</h2>
          <ul>{copy.value.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </div>
      </section>

      <section className="piq-section piq-tech">
        <div className="piq-wrap">
          <h2>{copy.technology.title}</h2>
          <p className="piq-lead">{copy.technology.lead}</p>
          <ul>{copy.technology.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="piq-cta">
        <div className="piq-wrap">
          <h2>{copy.cta.title}</h2>
          <p>{copy.cta.subtitle}</p>
          <div className="piq-cta-actions">
            <Link className="piq-button" to={copy.cta.to}>{copy.cta.label}</Link>
            <a className="piq-button piq-button-ghost" href={copy.cta.secondaryHref}>{copy.cta.secondary}</a>
          </div>
        </div>
      </section>
    </article>
  );
}
