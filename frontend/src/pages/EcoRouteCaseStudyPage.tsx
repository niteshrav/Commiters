import EcoRouteShowcase from "../components/ecoroute/EcoRouteShowcase";
import { usePageSeo } from "../hooks/usePageSeo";
import { withSiteCloudTheme } from "../lib/homeCloudTheme";
import { ecoRouteCaseStudyPageSeo } from "../lib/sitePageSeo";

export default function EcoRouteCaseStudyPage() {
  usePageSeo(ecoRouteCaseStudyPageSeo());
  return <EcoRouteShowcase className={withSiteCloudTheme()} />;
}
