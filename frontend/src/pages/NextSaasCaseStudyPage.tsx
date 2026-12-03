import BrowseMyVacationShowcase from "../components/browse-my-vacation/BrowseMyVacationShowcase";
import { usePageSeo } from "../hooks/usePageSeo";
import { withSiteCloudTheme } from "../lib/homeCloudTheme";
import { nextsaasCaseStudyPageSeo } from "../lib/sitePageSeo";

export default function NextSaasCaseStudyPage() {
  usePageSeo(nextsaasCaseStudyPageSeo());
  return (
    <div className={withSiteCloudTheme()}>
      <BrowseMyVacationShowcase />
    </div>
  );
}
