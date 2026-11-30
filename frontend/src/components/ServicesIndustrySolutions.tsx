import { Link } from "react-router-dom";
import {
  SERVICES_OVERVIEW_INDUSTRIES,
  SERVICES_OVERVIEW_INDUSTRIES_ANCHOR,
  SERVICES_OVERVIEW_INDUSTRIES_SUBTEXT,
  SERVICES_OVERVIEW_INDUSTRIES_TITLE,
} from "../lib/servicesOverviewPageContent";
import {
  SERVICES_OVERVIEW_ANCHOR_CLASS,
  SERVICES_OVERVIEW_CAPABILITIES_GRID_CLASS,
  SERVICES_OVERVIEW_CAPABILITIES_SECTION_CLASS,
  SERVICES_OVERVIEW_CAPABILITY_CARD_CHROME_CLASS,
  SERVICES_OVERVIEW_CAPABILITY_CARD_CLASS,
  SERVICES_OVERVIEW_SECTION_SHELL_CLASS,
} from "../lib/servicesOverviewPageLayout";

export default function ServicesIndustrySolutions() {
  return (
    <section
      id={SERVICES_OVERVIEW_INDUSTRIES_ANCHOR}
      className={`${SERVICES_OVERVIEW_CAPABILITIES_SECTION_CLASS} ${SERVICES_OVERVIEW_SECTION_SHELL_CLASS} reveal-on-scroll`}
      aria-labelledby="services-industries-title"
      data-testid="services-industry-solutions"
    >
      <div className="services-overview-inner">
        <p className="services-overview-organize-label">By industry</p>
        <h2 id="services-industries-title">{SERVICES_OVERVIEW_INDUSTRIES_TITLE}</h2>
        <p className="services-overview-capabilities-subtext">{SERVICES_OVERVIEW_INDUSTRIES_SUBTEXT}</p>
        <div className={SERVICES_OVERVIEW_CAPABILITIES_GRID_CLASS} data-testid="services-industry-grid">
          {SERVICES_OVERVIEW_INDUSTRIES.map((industry) => (
            <article
              key={industry.id}
              id={industry.id}
              className={`${SERVICES_OVERVIEW_CAPABILITY_CARD_CLASS} ${SERVICES_OVERVIEW_CAPABILITY_CARD_CHROME_CLASS} ${SERVICES_OVERVIEW_ANCHOR_CLASS}`}
              data-testid="services-industry-card"
            >
              <h3>{industry.title}</h3>
              <p>{industry.summary}</p>
              <ul className="services-industry-links">
                {industry.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
