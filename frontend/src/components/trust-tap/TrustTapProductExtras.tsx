import { useState } from "react";
import {
  TRUSTTAP_DINEPRO,
  TRUSTTAP_JOURNEY,
  TRUSTTAP_PRICING,
  TRUSTTAP_PROBLEMS,
  TRUSTTAP_PRODUCT_SHOTS,
} from "../../lib/trustTapPageContent";
import { TRUSTTAP_SECTION_CLASS, TRUSTTAP_SECTION_INNER_CLASS, TRUSTTAP_SECTION_SHELL_CLASS } from "../../lib/trustTapPageLayout";

export function TrustTapProblemsSection() {
  return (
    <section className={`${TRUSTTAP_SECTION_CLASS} ${TRUSTTAP_SECTION_SHELL_CLASS}`} aria-labelledby="trusttap-problems-title">
      <div className={TRUSTTAP_SECTION_INNER_CLASS}>
        <h2 id="trusttap-problems-title" className="trusttap-section-title">{TRUSTTAP_PROBLEMS.title}</h2>
        <p className="trusttap-section-subtext">{TRUSTTAP_PROBLEMS.lead}</p>
        <div className="trusttap-extra-grid">
          {TRUSTTAP_PROBLEMS.items.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustTapJourneySection() {
  const [stepId, setStepId] = useState(TRUSTTAP_JOURNEY.steps[0].id);
  const step = TRUSTTAP_JOURNEY.steps.find((item) => item.id === stepId) ?? TRUSTTAP_JOURNEY.steps[0];

  return (
    <section className={`${TRUSTTAP_SECTION_CLASS} ${TRUSTTAP_SECTION_SHELL_CLASS}`} aria-labelledby="trusttap-journey-title">
      <div className={TRUSTTAP_SECTION_INNER_CLASS}>
        <h2 id="trusttap-journey-title" className="trusttap-section-title">{TRUSTTAP_JOURNEY.title}</h2>
        <p className="trusttap-section-subtext">{TRUSTTAP_JOURNEY.lead}</p>
        <div className="trusttap-journey">
          {TRUSTTAP_JOURNEY.steps.map((item) => (
            <button key={item.id} type="button" aria-pressed={item.id === step.id} onClick={() => setStepId(item.id)}>
              {item.title}
            </button>
          ))}
        </div>
        <div className="trusttap-journey-panel">
          <h3>{step.title}</h3>
          <p>{step.body}</p>
        </div>
      </div>
    </section>
  );
}

export function TrustTapShotsSection() {
  return (
    <section className={`${TRUSTTAP_SECTION_CLASS} ${TRUSTTAP_SECTION_SHELL_CLASS}`} aria-labelledby="trusttap-shots-title">
      <div className={TRUSTTAP_SECTION_INNER_CLASS}>
        <h2 id="trusttap-shots-title" className="trusttap-section-title">{TRUSTTAP_PRODUCT_SHOTS.title}</h2>
        <p className="trusttap-section-subtext">{TRUSTTAP_PRODUCT_SHOTS.lead}</p>
        <div className="trusttap-shots">
          {TRUSTTAP_PRODUCT_SHOTS.shots.map((shot) => (
            <figure key={shot.id}>
              <img src={shot.src} alt={shot.alt} loading="lazy" />
              <figcaption>
                <h3>{shot.label}</h3>
                <p>{shot.body}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustTapDineProSection() {
  return (
    <section className={`${TRUSTTAP_SECTION_CLASS} trusttap-dinepro ${TRUSTTAP_SECTION_SHELL_CLASS}`} aria-labelledby="trusttap-dinepro-title">
      <div className={TRUSTTAP_SECTION_INNER_CLASS}>
        <p className="trusttap-kicker">{TRUSTTAP_DINEPRO.kicker}</p>
        <h2 id="trusttap-dinepro-title" className="trusttap-section-title">{TRUSTTAP_DINEPRO.title}</h2>
        <p className="trusttap-section-subtext">{TRUSTTAP_DINEPRO.lead}</p>
        <div className="trusttap-dinepro-grid">
          <img src={TRUSTTAP_DINEPRO.image} alt={TRUSTTAP_DINEPRO.imageAlt} loading="lazy" />
          <div>
            {TRUSTTAP_DINEPRO.points.map((point) => (
              <article key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </article>
            ))}
            <p className="trusttap-price">{TRUSTTAP_DINEPRO.price}</p>
            <p>{TRUSTTAP_DINEPRO.setup}</p>
            <a className="btn btn-primary" href={TRUSTTAP_DINEPRO.href} target="_blank" rel="noopener noreferrer">
              {TRUSTTAP_DINEPRO.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustTapPricingSection() {
  return (
    <section id="pricing" className={`${TRUSTTAP_SECTION_CLASS} ${TRUSTTAP_SECTION_SHELL_CLASS}`} aria-labelledby="trusttap-pricing-title">
      <div className={TRUSTTAP_SECTION_INNER_CLASS}>
        <h2 id="trusttap-pricing-title" className="trusttap-section-title">{TRUSTTAP_PRICING.title}</h2>
        <p className="trusttap-section-subtext">{TRUSTTAP_PRICING.lead}</p>
        <div className="trusttap-plans">
          {TRUSTTAP_PRICING.plans.map((plan) => (
            <article key={plan.id}>
              <h3>{plan.name}</h3>
              <p>{plan.fit}</p>
              <p className="trusttap-price">{plan.price}</p>
              <p>{plan.setup}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a href={plan.href} target="_blank" rel="noopener noreferrer">
                Get started
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
