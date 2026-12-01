import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal";
import { resolveTechIconUrl } from "../../lib/homeTechStack";
import { withSiteCloudTheme } from "../../lib/homeCloudTheme";
import { ROUTES } from "../../lib/routes";
import {
  WORK_CASE_STUDY_FINAL_CTA,
  WORK_CASE_STUDY_SECTIONS,
  type WorkCaseStudy,
  type WorkCaseStudyCta,
} from "../../lib/workCaseStudy";
import { relatedWorkCaseStudies } from "../../lib/workCaseStudyProjects";
import WorkCaseStudyVisuals from "./WorkCaseStudyVisuals";
import "../../styles/workCaseStudy.css";

function CtaLink({ cta, className }: { cta: WorkCaseStudyCta; className: string }) {
  if (cta.kind === "external") {
    return (
      <a className={className} href={cta.href} target="_blank" rel="noopener noreferrer">
        {cta.label} ↗
      </a>
    );
  }
  if (cta.to.startsWith("#")) {
    return (
      <a className={className} href={cta.to}>
        {cta.label} ↓
      </a>
    );
  }
  return (
    <Link className={className} to={cta.to}>
      {cta.label} ↗
    </Link>
  );
}

function BrowserFrame({ src, srcSet, alt }: { src: string; srcSet?: string; alt: string }) {
  return (
    <div className="wcs-browser">
      <div className="wcs-browser-bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <img src={src} srcSet={srcSet} alt={alt} />
    </div>
  );
}

function ReadingProgress() {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setValue(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="wcs-progress"
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
    >
      <span style={{ width: `${value}%` }} />
    </div>
  );
}

export default function WorkCaseStudyLayout({ study }: { study: WorkCaseStudy }) {
  const related = relatedWorkCaseStudies(study);
  const [problemId, setProblemId] = useState(study.problem.items[0]?.id ?? "");
  const [flowId, setFlowId] = useState(study.flow.items[0]?.id ?? "");
  const [shot, setShot] = useState(0);
  const [stackId, setStackId] = useState(study.stack.items[0]?.id ?? "");
  const [lightbox, setLightbox] = useState(false);
  const activeShot = study.journey.items[shot] ?? study.journey.items[0];
  const activeStack = study.stack.items.find((item) => item.id === stackId) ?? study.stack.items[0];
  const flowIndex = Math.max(study.flow.items.findIndex((item) => item.id === flowId), 0);

  useEffect(() => {
    setProblemId(study.problem.items[0]?.id ?? "");
    setFlowId(study.flow.items[0]?.id ?? "");
    setShot(0);
    setStackId(study.stack.items[0]?.id ?? "");
    setLightbox(false);
  }, [study.id, study.flow.items, study.journey.items, study.problem.items, study.stack.items]);

  useEffect(() => {
    if (!lightbox) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setLightbox(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  return (
    <article
      className={withSiteCloudTheme("work-case-study", study.pageClass, study.extraPageClass)}
      data-testid={study.pageTestId}
    >
      <ReadingProgress />
      <nav className="wcs-sticky" aria-label="Case study sections">
        <a href="#wcs-overview">Overview</a>
        <a href="#wcs-problem">Challenge</a>
        <a href="#wcs-showcase">Product</a>
        <a href="#wcs-workflow">Journey</a>
        <a href="#wcs-stack">Engineering</a>
        <a href="#wcs-outcomes">Impact</a>
      </nav>
      <section className="wcs-hero" data-testid="work-case-study-hero">
        <div className={`wcs-wrap wcs-hero-grid${study.heroImage ? "" : " wcs-hero-grid--copy"}`}>
          <div>
            <div className="wcs-kicker">{study.kicker}</div>
            <h1>{study.headline}</h1>
            <p className="wcs-hero-desc">{study.lead}</p>
            <div className="wcs-actions">
              <CtaLink cta={study.exploreCta} className="wcs-btn primary" />
              <CtaLink cta={study.discussCta} className="wcs-btn secondary" />
            </div>
            <dl className="wcs-hero-facts">
              {study.heroFacts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {study.heroImage ? (
            <Reveal>
              <BrowserFrame src={study.heroImage.src} srcSet={study.heroImage.srcSet} alt={study.heroImage.alt} />
            </Reveal>
          ) : null}
        </div>
      </section>

      <section className="wcs-section" id="wcs-overview" data-testid="work-case-study-overview">
        <div className="wcs-wrap wcs-overview">
          <div>
            <div className="wcs-kicker">{study.overview.kicker}</div>
            <h2>{study.overview.title}</h2>
            <p className="wcs-lead">{study.overview.lead}</p>
          </div>
          <dl className="wcs-facts">
            {study.overview.items.map((field) => (
              <div className="wcs-fact" key={field.label}>
                <dt>{field.label}</dt>
                <dd>{field.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wcs-section soft" id="wcs-problem" data-testid="work-case-study-problem">
        <div className="wcs-wrap wcs-split">
          <article>
            <div className="wcs-kicker">{study.problem.kicker}</div>
            <h2>{study.problem.title}</h2>
            <p className="wcs-lead">{study.problem.lead}</p>
            {study.problem.items.length > 0 ? (
              <div className="wcs-grid one">
                {study.problem.items.map((item) => (
                  <Reveal key={item.id}>
                    <button
                      type="button"
                      className={`wcs-card wcs-toggle${problemId === item.id ? " is-active" : ""}`}
                      aria-expanded={problemId === item.id}
                      onClick={() => setProblemId(item.id)}
                    >
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </button>
                  </Reveal>
                ))}
              </div>
            ) : null}
          </article>
          <article data-testid="work-case-study-solution">
            <div className="wcs-kicker">{study.solution.kicker}</div>
            <h2>{study.solution.title}</h2>
            <p className="wcs-lead">{study.solution.lead}</p>
            {study.solution.items.length > 0 ? (
              <div className="wcs-grid one">
                {study.solution.items.map((item) => (
                  <Reveal key={item.id}>
                    <article className="wcs-card">
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : null}
          </article>
        </div>
      </section>

      {study.usp.items.length > 0 ? (
      <section className="wcs-section" data-testid="work-case-study-usp">
        <div className="wcs-wrap">
          <div className="wcs-kicker">{study.usp.kicker}</div>
          <h2>{study.usp.title}</h2>
          <p className="wcs-lead">{study.usp.lead}</p>
          <div className="wcs-grid">
            {study.usp.items.map((item) => (
              <Reveal key={item.id}>
                <article className="wcs-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      ) : null}

      {study.journey.items.length > 0 ? (
      <section className="wcs-section" id="wcs-showcase" data-testid="work-case-study-showcase">
        <div className="wcs-wrap">
          <div className="wcs-kicker">{study.journey.kicker}</div>
          <h2>{study.journey.title}</h2>
          <p className="wcs-lead">{study.journey.lead}</p>
          {activeShot ? (
            <div className="wcs-explorer" data-testid="work-case-study-explorer">
              <figure className="wcs-card">
                <BrowserFrame src={activeShot.src} srcSet={activeShot.srcSet} alt={activeShot.alt} />
                <figcaption>
                  {activeShot.title ? <h3>{activeShot.title}</h3> : null}
                  {activeShot.body ? <p>{activeShot.body}</p> : null}
                  {activeShot.caption ? <span className="wcs-caption">{activeShot.caption}</span> : null}
                </figcaption>
                <button type="button" className="wcs-btn secondary" onClick={() => setLightbox(true)}>
                  View full screen
                </button>
              </figure>
              <div className="wcs-explorer-nav" role="group" aria-label="Product views">
                {study.journey.items.map((image, index) => (
                  <button
                    key={`${image.src}-${image.title ?? image.alt}`}
                    type="button"
                    aria-pressed={index === shot}
                    onClick={() => setShot(index)}
                  >
                    <strong>{image.title ?? `View ${index + 1}`}</strong>
                    {image.body ? <span>{image.body}</span> : null}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
          {lightbox && activeShot
            ? createPortal(
                <dialog className="wcs-lightbox" open aria-label="Full screen project view">
                  <button type="button" className="wcs-btn secondary" onClick={() => setLightbox(false)}>
                    Close
                  </button>
                  <img src={activeShot.src} srcSet={activeShot.srcSet} alt={activeShot.alt} />
                </dialog>,
                document.body,
              )
            : null}
        </div>
      </section>
      ) : null}

      <section className="wcs-section soft" data-testid="work-case-study-features">
        <div className="wcs-wrap">
          <div className="wcs-kicker">{study.details.kicker}</div>
          <h2>{study.details.title}</h2>
          <p className="wcs-lead">{study.details.lead}</p>
          <div className="wcs-grid">
            {study.details.items.map((item) => (
              <Reveal key={item.id}>
                <article className="wcs-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {study.flow.items.length > 0 ? (
      <section className="wcs-section" id="wcs-workflow" data-testid="work-case-study-workflow">
        <div className="wcs-wrap">
          <div className="wcs-kicker">{study.flow.kicker}</div>
          <h2>{study.flow.title}</h2>
          <p className="wcs-lead">{study.flow.lead}</p>
          {study.flow.items.length > 0 ? (
            <>
              <div
                className="wcs-flow-meter"
                role="meter"
                aria-label="Journey progress"
                aria-valuemin={1}
                aria-valuemax={study.flow.items.length}
                aria-valuenow={flowIndex + 1}
              >
                <span style={{ width: `${((flowIndex + 1) / study.flow.items.length) * 100}%` }} />
              </div>
              <div className="wcs-steps">
                {study.flow.items.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`wcs-step${flowId === item.id ? " is-active" : ""}`}
                    aria-pressed={flowId === item.id}
                    onClick={() => setFlowId(item.id)}
                  >
                    <b>{String(index + 1).padStart(2, "0")}</b>
                    <div>
                      <h3>{item.title}</h3>
                      {flowId === item.id ? <p>{item.body}</p> : null}
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </section>
      ) : null}

      <WorkCaseStudyVisuals studyId={study.id} />

      {study.stack.items.length > 0 ? (
      <section className="wcs-section soft" id="wcs-stack" data-testid="work-case-study-stack">
        <div className="wcs-wrap">
          <div className="wcs-kicker">{study.stack.kicker}</div>
          <h2>{study.stack.title}</h2>
          <p className="wcs-lead">{study.stack.lead}</p>
          <div className="wcs-stack" role="group" aria-label="Architecture">
            {study.stack.items.map((item) => (
              <button
                className={`wcs-stack-item${stackId === item.id ? " is-active" : ""}`}
                key={item.id}
                type="button"
                aria-pressed={stackId === item.id}
                onClick={() => setStackId(item.id)}
              >
                {item.logo ? <img src={resolveTechIconUrl(item.logo)} alt="" /> : null}
                <div>
                  <small>{item.group}</small>
                  <h3>{item.title}</h3>
                  {item.body ? <p>{item.body}</p> : null}
                </div>
              </button>
            ))}
          </div>
          {activeStack ? (
            <div className="wcs-arch-detail" aria-live="polite">
              <p className="wcs-kicker">{activeStack.group}</p>
              {activeStack.title !== activeStack.group ? (
                <p>
                  <strong>{activeStack.title}</strong>
                </p>
              ) : null}
              {activeStack.body ? <p>{activeStack.body}</p> : null}
            </div>
          ) : null}
          {study.stack.note ? <p className="wcs-note">{study.stack.note}</p> : null}
        </div>
      </section>
      ) : null}

      {study.outcome.items.length > 0 ? (
      <section className="wcs-section" id="wcs-outcomes" data-testid="work-case-study-outcomes">
        <div className="wcs-wrap">
          <div className="wcs-kicker">{study.outcome.kicker}</div>
          <h2>{study.outcome.title}</h2>
          <p className="wcs-lead">{study.outcome.lead}</p>
          <div className="wcs-grid">
            {study.outcome.items.map((item) => (
              <Reveal key={item.id}>
                <article className="wcs-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      ) : null}

      {study.liveDemo ? (
        <section className="wcs-section soft" data-testid="work-case-study-live">
          <div className="wcs-wrap">
            <div className="wcs-kicker">{WORK_CASE_STUDY_SECTIONS.live.kicker}</div>
            <h2>{WORK_CASE_STUDY_SECTIONS.live.title}</h2>
            <p className="wcs-lead">Open the hosted product used in this study.</p>
            <div className="wcs-actions" style={{ marginTop: 22 }}>
              <CtaLink cta={study.liveDemo} className="wcs-btn primary" />
            </div>
          </div>
        </section>
      ) : null}

      <section className="wcs-section" data-testid="work-case-study-related">
        <div className="wcs-wrap">
          <div className="wcs-kicker">Related work</div>
          <h2>Further work in this direction.</h2>
          <div className="wcs-related">
            {related.map((item) => (
              <Link key={item.id} to={item.route}>
                {item.heroImage ? <img src={item.heroImage.src} alt="" /> : null}
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.lead}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wcs-section wcs-final" data-testid="work-case-study-cta">
        <div className="wcs-wrap">
          <h2>{study.finalCta?.title ?? WORK_CASE_STUDY_FINAL_CTA.title}</h2>
          <p className="wcs-lead">{study.finalCta?.body ?? WORK_CASE_STUDY_FINAL_CTA.body}</p>
          <div className="wcs-actions">
            <Link className="wcs-btn primary" to={study.finalCta?.primaryTo ?? ROUTES.contact}>
              {study.finalCta?.primaryLabel ?? WORK_CASE_STUDY_FINAL_CTA.primaryLabel} ↗
            </Link>
            <Link className="wcs-btn secondary" to={ROUTES.caseStudies}>
              {WORK_CASE_STUDY_FINAL_CTA.secondaryLabel} ↗
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
