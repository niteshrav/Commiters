import ProoflynShowcase from "../components/prooflyn/ProoflynShowcase";
import { usePageSeo } from "../hooks/usePageSeo";
import { withSiteCloudTheme } from "../lib/homeCloudTheme";
import { prooflynCaseStudyPageSeo } from "../lib/sitePageSeo";

export default function ProoflynCaseStudyPage() {
  usePageSeo(prooflynCaseStudyPageSeo());
  return <ProoflynShowcase className={withSiteCloudTheme()} />;
}
