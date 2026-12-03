import { useState } from "react";
import { Link } from "react-router-dom";
import { TERMINAL_SHOWCASE as copy } from "../../lib/terminalShowcase";
import "../../styles/terminalShowcase.css";

type TerminalShowcaseProps = { className?: string };

export default function TerminalShowcase({ className }: TerminalShowcaseProps) {
  const [stepId, setStepId] = useState(copy.approach.steps[0].id);
  const [tabId, setTabId] = useState(copy.showcase.tabs[0].id);
  const [courseId, setCourseId] = useState(copy.learning.courses[0].id);
  const [nodeId, setNodeId] = useState(copy.architecture.nodes[0].id);
  const step = copy.approach.steps.find((item) => item.id === stepId) ?? copy.approach.steps[0];
  const tab = copy.showcase.tabs.find((item) => item.id === tabId) ?? copy.showcase.tabs[0];
  const course = copy.learning.courses.find((item) => item.id === courseId) ?? copy.learning.courses[0];
  const node = copy.architecture.nodes.find((item) => item.id === nodeId) ?? copy.architecture.nodes[0];

  return (
    <article className={["tm-study", className].filter(Boolean).join(" ")} data-testid="terminal-case-study-page">
      <header className="tm-hero">
        <div className="tm-wrap tm-hero-grid">
          <div>
            <p className="tm-kicker">{copy.hero.kicker}</p>
            <h1>{copy.hero.title}</h1>
            <p className="tm-lead">{copy.hero.subtitle}</p>
            <div className="tm-actions">
              <Link className="tm-button" to={copy.hero.primary.to}>{copy.hero.primary.label}</Link>
              <a className="tm-text-link" href={copy.hero.secondary.href} target="_blank" rel="noreferrer">{copy.hero.secondary.label}</a>
            </div>
          </div>
          <div className="tm-stage">
            <figure className="tm-browser">
              <img src={copy.homeShot.src} alt={copy.homeShot.alt} width={1440} height={900} />
            </figure>
            <aside className="tm-scorecard" aria-label={copy.scorecard.label}>
              <p>{copy.scorecard.label}</p>
              <ul>
                {copy.scorecard.fields.map((field) => <li key={field}><span />{field}</li>)}
              </ul>
              <small>{copy.scorecard.note}</small>
            </aside>
            <div className="tm-float-courses">
              {copy.learning.courses.map((item) => (
                <p key={item.id}><strong>{item.kind}</strong>{item.title}</p>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="tm-section tm-paper">
        <div className="tm-wrap tm-split">
          <div>
            <h2>{copy.challenge.title}</h2>
            <p className="tm-lead">{copy.challenge.lead}</p>
            <ol className="tm-editorial">
              {copy.challenge.points.map((point) => (
                <li key={point.title}><h3>{point.title}</h3><p>{point.body}</p></li>
              ))}
            </ol>
          </div>
          <figure className="tm-browser">
            <img src={copy.challenge.image.src} alt={copy.challenge.image.alt} width={1440} height={900} />
          </figure>
        </div>
      </section>

      <section className="tm-section">
        <div className="tm-wrap">
          <h2>{copy.approach.title}</h2>
          <p className="tm-lead">{copy.approach.lead}</p>
          <div className="tm-flow" role="tablist" aria-label="Connected journey">
            {copy.approach.steps.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === step.id}
                className={item.id === step.id ? "is-active" : undefined}
                onClick={() => setStepId(item.id)}
              >
                <span>0{index + 1}</span>
                {item.title}
              </button>
            ))}
          </div>
          <p className="tm-step-copy" role="tabpanel">{step.body}</p>
        </div>
      </section>

      <section className="tm-section tm-paper">
        <div className="tm-wrap">
          <h2>{copy.showcase.title}</h2>
          <p className="tm-lead">{copy.showcase.lead}</p>
          <div className="tm-tabs" role="tablist" aria-label="Product sections">
            {copy.showcase.tabs.map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={item.id === tab.id} className={item.id === tab.id ? "is-active" : undefined} onClick={() => setTabId(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="tm-tab-panel" role="tabpanel" key={tab.id}>
            <figure className="tm-browser">
              <img src={tab.image.src} alt={tab.image.alt} width={1440} height={900} />
            </figure>
            <div>
              <ul className="tm-points">{tab.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <p>{tab.explanation}</p>
              <p className="tm-benefit"><strong>Business value.</strong> {tab.value}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="tm-section tm-hire">
        <div className="tm-wrap tm-split">
          <div>
            <p className="tm-kicker">{copy.disciplines.hire.kicker}</p>
            <h2>{copy.disciplines.hire.title}</h2>
            <p className="tm-lead">{copy.disciplines.hire.body}</p>
          </div>
          <figure className="tm-browser">
            <img src={copy.disciplines.hire.image.src} alt={copy.disciplines.hire.image.alt} width={1440} height={900} />
          </figure>
        </div>
      </section>

      <section className="tm-section tm-onboard">
        <div className="tm-wrap">
          <p className="tm-kicker">{copy.disciplines.onboard.kicker}</p>
          <h2>{copy.disciplines.onboard.title}</h2>
          <ol className="tm-rail">
            {copy.disciplines.onboard.steps.map((item) => (
              <li key={item.title}><h3>{item.title}</h3><p>{item.body}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="tm-section tm-learn">
        <div className="tm-wrap tm-learn-grid">
          <figure className="tm-browser tm-learn-shot">
            <img src={copy.disciplines.learn.image.src} alt={copy.disciplines.learn.image.alt} width={1440} height={900} />
          </figure>
          <div>
            <p className="tm-kicker">{copy.disciplines.learn.kicker}</p>
            <h2>{copy.disciplines.learn.title}</h2>
            <p className="tm-lead">{copy.disciplines.learn.body}</p>
          </div>
        </div>
      </section>

      <section className="tm-section tm-paper">
        <div className="tm-wrap">
          <h2>{copy.learning.title}</h2>
          <p className="tm-lead">{copy.learning.lead}</p>
          <div className="tm-course-switch">
            {copy.learning.courses.map((item) => (
              <button key={item.id} type="button" className={item.id === course.id ? "is-active" : undefined} onClick={() => setCourseId(item.id)} aria-pressed={item.id === course.id}>
                {item.title}
              </button>
            ))}
          </div>
          <div className="tm-course" key={course.id}>
            <figure className="tm-browser">
              <img src={course.image.src} alt={course.image.alt} width={1440} height={900} />
            </figure>
            <div>
              <p className="tm-kicker">{course.kind}</p>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <p className="tm-meta">{course.meta}</p>
              <h4>{course.chapter}</h4>
              <ul>{course.lessons.map((lesson) => <li key={lesson.title}>{lesson.title}<span>{lesson.length}</span></li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="tm-section">
        <div className="tm-wrap tm-arch">
          <div>
            <h2>{copy.architecture.title}</h2>
            <p className="tm-lead">{copy.architecture.lead}</p>
            <p className="tm-node-copy"><strong>{node.title}.</strong> {node.body}</p>
          </div>
          <ol className="tm-nodes">
            {copy.architecture.nodes.map((item) => (
              <li key={item.id}>
                <button type="button" className={item.id === node.id ? "is-active" : undefined} onMouseEnter={() => setNodeId(item.id)} onFocus={() => setNodeId(item.id)} onClick={() => setNodeId(item.id)}>
                  {item.title}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="tm-section tm-paper">
        <div className="tm-wrap tm-value">
          <h2>{copy.value.title}</h2>
          <ul>
            {copy.value.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </section>

      <section className="tm-section tm-tech">
        <div className="tm-wrap">
          <h2>{copy.technology.title}</h2>
          <p className="tm-lead">{copy.technology.lead}</p>
          <ul>
            {copy.technology.items.map((item) => <li key={item.name}><strong>{item.name}</strong><span>{item.detail}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="tm-cta">
        <div className="tm-wrap">
          <h2>{copy.cta.title}</h2>
          <p>{copy.cta.subtitle}</p>
          <Link className="tm-button" to={copy.cta.to}>{copy.cta.label}</Link>
        </div>
      </section>
    </article>
  );
}
