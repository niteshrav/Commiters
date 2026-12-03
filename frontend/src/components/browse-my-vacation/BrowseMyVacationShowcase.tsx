import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BMV_SHOWCASE } from "../../lib/browseMyVacationShowcase";
import "../../styles/browseMyVacationCaseStudy.css";

export default function BrowseMyVacationShowcase() {
  const [destinationId, setDestinationId] = useState(BMV_SHOWCASE.destinations[5].id);
  const [shotId, setShotId] = useState(BMV_SHOWCASE.showcase.shots[0].id);
  const destination = BMV_SHOWCASE.destinations.find((item) => item.id === destinationId) ?? BMV_SHOWCASE.destinations[0];
  const shot = BMV_SHOWCASE.showcase.shots.find((item) => item.id === shotId) ?? BMV_SHOWCASE.showcase.shots[0];

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Source+Sans+3:wght@400;600&display=swap";
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  return (
    <article className="bmv-study">
      <header className="bmv-hero">
        <img className="bmv-hero-photo" src={BMV_SHOWCASE.hero.image} alt="" />
        <div className="bmv-hero-shade" />
        <div className="bmv-wrap bmv-hero-grid">
          <div>
            <p className="bmv-kicker">{BMV_SHOWCASE.hero.kicker}</p>
            <h1>{BMV_SHOWCASE.hero.title}</h1>
            <p>{BMV_SHOWCASE.hero.subtitle}</p>
          </div>
          <figure className="bmv-browser">
            <div className="bmv-browser-bar" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <img src={BMV_SHOWCASE.hero.screenshot} alt={BMV_SHOWCASE.hero.screenshotAlt} />
          </figure>
        </div>
      </header>

      <section className="bmv-section" aria-labelledby="bmv-challenge">
        <div className="bmv-wrap bmv-split">
          <img src={BMV_SHOWCASE.challenge.image} alt={BMV_SHOWCASE.challenge.imageAlt} />
          <div>
            <h2 id="bmv-challenge">{BMV_SHOWCASE.challenge.title}</h2>
            <p className="bmv-lead">{BMV_SHOWCASE.challenge.lead}</p>
            <ul className="bmv-challenge-list">
              {BMV_SHOWCASE.challenge.items.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bmv-section" aria-labelledby="bmv-solution">
        <div className="bmv-wrap">
          <h2 id="bmv-solution">{BMV_SHOWCASE.solution.title}</h2>
          <p className="bmv-lead">{BMV_SHOWCASE.solution.lead}</p>
          <div className="bmv-cards">
            {BMV_SHOWCASE.solution.cards.map((card) => (
              <article className="bmv-card" key={card.id}>
                <img src={card.image} alt={card.alt} />
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bmv-section" aria-labelledby="bmv-map">
        <div className="bmv-wrap">
          <h2 id="bmv-map">{BMV_SHOWCASE.map.title}</h2>
          <p className="bmv-lead">{BMV_SHOWCASE.map.lead}</p>
          <div className="bmv-map-layout">
            <div className="bmv-map">
              <svg viewBox="0 0 240 320" aria-hidden="true">
                <path
                  d="M92 18 C128 16 156 34 176 58 C198 86 214 112 206 146 C198 178 176 188 168 214 C160 242 150 268 128 292 C108 312 86 304 74 282 C62 258 70 236 62 210 C52 180 28 168 24 140 C20 108 34 86 48 64 C60 42 74 22 92 18 Z"
                  fill="#e7d3b8"
                  stroke="#9c5b45"
                  strokeWidth="3"
                />
              </svg>
              {BMV_SHOWCASE.destinations.map((item) => (
                <button
                  key={item.id}
                  className="bmv-pin"
                  type="button"
                  style={{ left: `${item.x}%`, top: `${item.y}%` }}
                  aria-pressed={item.id === destination.id}
                  onClick={() => setDestinationId(item.id)}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <article className="bmv-destination">
              <img src={destination.image} alt="" />
              <div>
                <h3>{destination.name}</h3>
                <p>
                  <strong>{destination.packageTitle}</strong>
                </p>
                <p>{destination.detail}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bmv-section" aria-labelledby="bmv-inside">
        <div className="bmv-wrap">
          <h2 id="bmv-inside">{BMV_SHOWCASE.showcase.title}</h2>
          <p className="bmv-lead">{BMV_SHOWCASE.showcase.lead}</p>
          <div className="bmv-tabs" role="tablist" aria-label="Website screens">
            {BMV_SHOWCASE.showcase.shots.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === shot.id}
                onClick={() => setShotId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <figure className={shot.device === "phone" ? "bmv-phone" : "bmv-laptop"}>
            <img src={shot.image} alt={shot.alt} />
          </figure>
        </div>
      </section>

      <section className="bmv-section" aria-labelledby="bmv-arch">
        <div className="bmv-wrap">
          <h2 id="bmv-arch">{BMV_SHOWCASE.architecture.title}</h2>
          <p className="bmv-lead">{BMV_SHOWCASE.architecture.lead}</p>
          <div className="bmv-arch">
            {BMV_SHOWCASE.architecture.layers.map((layer, index) => (
              <article key={layer.title}>
                <span>0{index + 1}</span>
                <div>
                  <h3>{layer.title}</h3>
                  <p>{layer.body}</p>
                </div>
              </article>
            ))}
          </div>
          <h3 style={{ marginTop: 28 }}>{BMV_SHOWCASE.architecture.stackTitle}</h3>
          <ul className="bmv-stack">
            {BMV_SHOWCASE.architecture.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bmv-section" aria-labelledby="bmv-benefits">
        <div className="bmv-wrap">
          <h2 id="bmv-benefits">{BMV_SHOWCASE.benefits.title}</h2>
          <div className="bmv-benefits">
            {BMV_SHOWCASE.benefits.items.map((item) => (
              <article className="bmv-benefit" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bmv-cta">
        <div className="bmv-wrap bmv-cta-panel">
          <h2>{BMV_SHOWCASE.cta.title}</h2>
          <div className="bmv-actions">
            <Link className="bmv-btn primary" to={BMV_SHOWCASE.contactTo}>
              {BMV_SHOWCASE.cta.label}
            </Link>
            <a className="bmv-btn secondary" href={BMV_SHOWCASE.liveUrl}>
              View live product
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
