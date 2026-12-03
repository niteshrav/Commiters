import NearDropShowcase from "../components/neardrop/NearDropShowcase";
import { usePageSeo } from "../hooks/usePageSeo";
import { withSiteCloudTheme } from "../lib/homeCloudTheme";
import { neardropCaseStudyPageSeo } from "../lib/sitePageSeo";

export default function NearDropCaseStudyPage() {
  usePageSeo(neardropCaseStudyPageSeo());
  return <NearDropShowcase className={withSiteCloudTheme()} />;
}
