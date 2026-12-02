import { ROUTES } from "./routes";
import { SERVICE_SLUGS } from "./services";

/** Paths included in public/sitemap.xml (indexable marketing pages). */
export function buildSitemapPublicPaths(): string[] {
  const servicePaths = SERVICE_SLUGS.map((slug) => `/services/${slug}`);
  return [
    ROUTES.home,
    ROUTES.about,
    ROUTES.services,
    ...servicePaths,
    ROUTES.caseStudies,
    ROUTES.commitersCaseStudy,
    ROUTES.aiSummarizerCaseStudy,
    ROUTES.neardropCaseStudy,
    ROUTES.multiRoleCrmCaseStudy,
    ROUTES.browseMyVacationCaseStudy,
    ROUTES.prospectIqCaseStudy,
    ROUTES.ecoRouteCaseStudy,
    ROUTES.newsoraCaseStudy,
    ROUTES.prooflynCaseStudy,
    ROUTES.trustTap,
    ROUTES.opsFlow,
    ROUTES.synapse,
    ROUTES.terminal,
    ROUTES.utilities,
    ROUTES.aiOperationalAudit,
    ROUTES.aiSolutions,
    ROUTES.webApplications,
    ROUTES.workflowAutomation,
    ROUTES.technicalLedger,
    ROUTES.contact,
    ROUTES.projectReadiness,
    ROUTES.faq,
    ROUTES.testimonials,
    ROUTES.joinUs,
    ROUTES.openPositions,
    ROUTES.websiteDevelopmentUdaipur,
    ROUTES.whatsappAutomationUdaipur,
    ROUTES.privacyPolicy,
    ROUTES.cookiePolicy,
    ROUTES.terms,
    ROUTES.sitemap,
  ];
}
