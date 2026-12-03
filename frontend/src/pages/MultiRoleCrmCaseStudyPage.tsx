import CrmShowcase from "../components/crm/CrmShowcase";
import { usePageSeo } from "../hooks/usePageSeo";
import { withSiteCloudTheme } from "../lib/homeCloudTheme";
import { multiRoleCrmCaseStudyPageSeo } from "../lib/sitePageSeo";

export default function MultiRoleCrmCaseStudyPage() {
  usePageSeo(multiRoleCrmCaseStudyPageSeo());
  return <CrmShowcase className={withSiteCloudTheme()} />;
}
