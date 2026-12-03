import { Link } from "react-router-dom";
import { HOME_DEMO_COPY, HOME_DEMO_PAGE_CLASS } from "../../lib/homeDemoContent";
import HomeHeroStage from "./HomeHeroStage";

export default function HomeDemoPage() {
  const copy = HOME_DEMO_COPY;

  return (
    <div className={HOME_DEMO_PAGE_CLASS} data-testid="home-demo-page">
      <section className="hero" data-testid="home-demo-hero">
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <div className="eyebrow">
              <i /> {copy.hero.eyebrow}
            </div>
            <h1>
              {copy.hero.titleBefore}
              <span>{copy.hero.titleAccent}</span>
              {copy.hero.titleAfter}
            </h1>
            <p>{copy.hero.lead}</p>
            <div className="heroactions" data-testid="home-demo-hero-actions">
              <Link className="btn" to={copy.hero.primaryHref}>
                {copy.hero.primaryCta}
              </Link>
              <a className="btn secondary" href={copy.hero.secondaryHref}>
                {copy.hero.secondaryCta}
              </a>
            </div>
            <div className="trustline">
              {copy.hero.checks.map((check) => (
                <span key={check}>
                  <b className="check">✓</b> {check}
                </span>
              ))}
            </div>
          </div>
          <HomeHeroStage />
        </div>
      </section>

      <section className="section soft" id={copy.solutions.id} data-testid="home-demo-solutions">
        <div className="wrap">
          <div className="center">
            <h2>{copy.solutions.title}</h2>
          </div>
          <div className="cards biz-solutions">
            {copy.solutions.items.map((item, index) => (
              <Link className="service" to={item.to} key={item.id}>
                <div className="icon">{String(index + 1).padStart(2, "0")}</div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <span className="textlink">See this solution</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" data-testid="home-demo-fit">
        <div className="wrap">
          <div className="center">
            <h2>{copy.whyFit.title}</h2>
          </div>
          <div className="biz-fit">
            {copy.whyFit.items.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft" data-testid="home-demo-process">
        <div className="wrap">
          <div className="center">
            <h2>{copy.process.title}</h2>
          </div>
          <ol className="biz-steps">
            {copy.process.steps.map((step) => (
              <li key={step.num}>
                <span>{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id={copy.work.id} data-testid="home-demo-work">
        <div className="wrap">
          <div className="center">
            <h2>{copy.work.title}</h2>
            <p className="intro">{copy.work.lead}</p>
          </div>
          <div className="casegrid">
            {copy.work.items.map((item) => (
              <article className="case" key={item.id}>
                <div className="casevisual">
                  <img src={item.image} alt={item.alt} />
                </div>
                <div className="casebody">
                  <span className="tag">{item.kicker}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <ul className="biz-tags">
                    {item.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <Link className="textlink" to={item.to}>
                    {item.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="case-note">
            <Link className="btn" to={copy.work.allWorkTo}>
              {copy.work.allWorkCta}
            </Link>
          </p>
        </div>
      </section>

      <section className="section soft" data-testid="home-demo-audiences">
        <div className="wrap">
          <div className="center">
            <h2>{copy.audiences.title}</h2>
          </div>
          <div className="biz-fit">
            {copy.audiences.items.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" data-testid="home-demo-partner">
        <div className="wrap biz-partner">
          <div>
            <h2>{copy.partner.title}</h2>
            <p>{copy.partner.body}</p>
          </div>
          <ul>
            {copy.partner.facts.map((fact) => (
              <li key={fact.title}>
                <strong>{fact.title}</strong>
                <span>{fact.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id={copy.cta.id} data-testid="home-demo-cta">
        <div className="wrap" id={copy.cta.legacyId}>
          <div className="cta">
            <div>
              <h2>{copy.cta.title}</h2>
              <p>{copy.cta.body}</p>
            </div>
            <div className="cta-actions">
              <Link className="btn" to={copy.cta.to}>
                {copy.cta.button}
              </Link>
              <Link className="btn secondary" to={copy.cta.secondaryTo}>
                {copy.cta.secondary}
              </Link>
              <p className="biz-extra">
                {copy.cta.readiness}{" "}
                <Link to={copy.cta.readinessTo}>{copy.cta.readinessCta}</Link>
                {" · "}
                <a href={copy.cta.whatsappHref} target="_blank" rel="noopener noreferrer">
                  {copy.cta.whatsapp}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
