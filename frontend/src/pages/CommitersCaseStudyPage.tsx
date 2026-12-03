import CommitersShowcase from "../components/commiters-showcase/CommitersShowcase";
import { usePageSeo } from "../hooks/usePageSeo";
import { withSiteCloudTheme } from "../lib/homeCloudTheme";
import { commitersCaseStudyPageSeo } from "../lib/sitePageSeo";

export default function CommitersCaseStudyPage() {
  usePageSeo(commitersCaseStudyPageSeo());
  return <CommitersShowcase className={withSiteCloudTheme()} />;
}
