import NewsoraShowcase from "../components/newsora/NewsoraShowcase";
import { usePageSeo } from "../hooks/usePageSeo";
import { withSiteCloudTheme } from "../lib/homeCloudTheme";
import { newsoraCaseStudyPageSeo } from "../lib/sitePageSeo";

export default function NewsoraCaseStudyPage() {
  usePageSeo(newsoraCaseStudyPageSeo());
  return <NewsoraShowcase className={withSiteCloudTheme()} />;
}
