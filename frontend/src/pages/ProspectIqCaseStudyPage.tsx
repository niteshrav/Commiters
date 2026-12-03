import ProspectIqShowcase from "../components/prospectiq/ProspectIqShowcase";
import { usePageSeo } from "../hooks/usePageSeo";
import { withSiteCloudTheme } from "../lib/homeCloudTheme";
import { prospectIqCaseStudyPageSeo } from "../lib/sitePageSeo";

export default function ProspectIqCaseStudyPage() {
  usePageSeo(prospectIqCaseStudyPageSeo());
  return <ProspectIqShowcase className={withSiteCloudTheme()} />;
}
