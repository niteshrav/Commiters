import { HOME_DEMO_COPY } from "../../lib/homeDemoContent";

export default function HomeHeroStage() {
  const visual = HOME_DEMO_COPY.hero.visual;

  return (
    <div className="hero-stage biz-stage" data-testid="home-demo-hero-stage">
      <figure className="biz-desk">
        <img src={visual.desk.src} alt={visual.desk.alt} />
      </figure>
      <figure className="biz-phone">
        <img src={visual.phone.src} alt={visual.phone.alt} />
      </figure>
      <ol className="biz-flow" aria-label="A simple business workflow">
        {visual.flow.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}
