import AiSummarizerShowcase from "../components/ai-summarizer/AiSummarizerShowcase";
import { usePageSeo } from "../hooks/usePageSeo";
import { withSiteCloudTheme } from "../lib/homeCloudTheme";
import { aiSummarizerCaseStudyPageSeo } from "../lib/sitePageSeo";

export default function AiSummarizerCaseStudyPage() {
  usePageSeo(aiSummarizerCaseStudyPageSeo());
  return <AiSummarizerShowcase className={withSiteCloudTheme()} />;
}
