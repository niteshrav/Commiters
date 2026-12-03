import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { NEWSORA_SHOWCASE as copy } from "../../lib/newsoraShowcase";
import "../../styles/newsoraShowcase.css";

type NewsoraShowcaseProps = { className?: string };

export default function NewsoraShowcase({ className }: NewsoraShowcaseProps) {
  const [categoryId, setCategoryId] = useState(copy.categories[0].id);
  const [tabId, setTabId] = useState(copy.inside.tabs[0].id);
  const [stepId, setStepId] = useState(copy.journey.steps[0].id);
  const category = copy.categories.find((item) => item.id === categoryId) ?? copy.categories[0];
  const tab = copy.inside.tabs.find((item) => item.id === tabId) ?? copy.inside.tabs[0];
  const step = copy.journey.steps.find((item) => item.id === stepId) ?? copy.journey.steps[0];

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&display=swap";
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  return (
    <article className={["ns-study", className].filter(Boolean).join(" ")} data-testid="newsora-case-study-page">
      <header className="ns-hero">
        <div className="ns-wrap ns-hero-grid">
          <div>
            <p className="ns-mast">NEWSORA</p>
            <p className="ns-kicker">{copy.hero.kicker}</p>
            <h1>
              {copy.hero.title.split(/(?<=\.)\s+/).map((line, index, lines) => (
                <span key={line}>
                  {line}
                  {index < lines.length - 1 ? <>{" "}<br /></> : null}
                </span>
              ))}
            </h1>
            <p className="ns-lead">{copy.hero.subtitle}</p>
            <p className="ns-note">{copy.note}</p>
          </div>
          <figure className="ns-stage">
            <img src={copy.images.stage.src} alt={copy.images.stage.alt} />
          </figure>
        </div>
        <div className="ns-ticker" aria-hidden="true">
          <p>{copy.hero.ticker.concat(copy.hero.ticker).join("  ·  ")}</p>
        </div>
      </header>

      <section className="ns-section">
        <div className="ns-wrap ns-split">
          <div>
            <h2>{copy.challenge.title}</h2>
            <p className="ns-lead">{copy.challenge.lead}</p>
          </div>
          <ol>
            {copy.challenge.points.map((point, index) => (
              <li key={point.title}><span>0{index + 1}</span><h3>{point.title}</h3><p>{point.body}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ns-section ns-paper">
        <div className="ns-wrap">
          <h2>{copy.solution.title}</h2>
          <figure className="ns-newsroom">
            <img src={copy.images.newsroom.src} alt={copy.images.newsroom.alt} />
          </figure>
          <div className="ns-features">
            {copy.solution.sections.map((section) => (
              <article key={section.id}>
                <h3>{section.title}</h3>
                <p>{section.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ns-section">
        <div className="ns-wrap">
          <h2>The newsroom sections</h2>
          <p className="ns-lead">These are the sections documented for the publication. Individual headlines are not listed here.</p>
          <div className="ns-cats" role="tablist" aria-label="News sections">
            {copy.categories.map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={item.id === category.id} className={item.id === category.id ? "is-active" : undefined} onClick={() => setCategoryId(item.id)}>
                {item.title}
              </button>
            ))}
          </div>
          <div className="ns-story" role="tabpanel" key={category.id}>
            <p className="ns-kicker">{category.title}</p>
            <h3>{category.title}</h3>
            <p>{category.body}</p>
          </div>
        </div>
      </section>

      <section className="ns-section ns-paper">
        <div className="ns-wrap">
          <h2>{copy.inside.title}</h2>
          <div className="ns-cats" role="tablist" aria-label="Inside NEWSORA">
            {copy.inside.tabs.map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={item.id === tab.id} className={item.id === tab.id ? "is-active" : undefined} onClick={() => setTabId(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="ns-story" role="tabpanel" key={tab.id}>
            <h3>{tab.label}</h3>
            <p>{tab.body}</p>
          </div>
        </div>
      </section>

      <section className="ns-section ns-ink">
        <div className="ns-wrap ns-journey">
          <div>
            <h2>{copy.journey.title}</h2>
            <p key={step.id}>{step.body}</p>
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

      <section className="ns-section">
        <div className="ns-wrap">
          <h2>{copy.architecture.title}</h2>
          <p className="ns-lead">{copy.architecture.lead}</p>
          <ol className="ns-arch">
            {copy.architecture.nodes.map((node) => (
              <li key={node.title}><strong>{node.title}</strong><span>{node.body}</span></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ns-section ns-paper">
        <div className="ns-wrap ns-value">
          <h2>{copy.value.title}</h2>
          <ul>
            {copy.value.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </section>

      <section className="ns-section ns-tech">
        <div className="ns-wrap">
          <h2>{copy.technology.title}</h2>
          <p className="ns-lead">{copy.technology.lead}</p>
          <ul>
            {copy.technology.items.map((item) => (
              <li key={item.name}><strong>{item.name}</strong><span>{item.detail}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ns-cta">
        <div className="ns-wrap">
          <h2>{copy.cta.title}</h2>
          <p>{copy.cta.subtitle}</p>
          <Link className="ns-button" to={copy.cta.to}>{copy.cta.label}</Link>
        </div>
      </section>
    </article>
  );
}
