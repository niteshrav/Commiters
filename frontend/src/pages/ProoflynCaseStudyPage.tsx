import WorkCaseStudyLayout from "../components/work-case-study/WorkCaseStudyLayout";
import { usePageSeo } from "../hooks/usePageSeo";
import { PROOFLYN_WORK_CASE_STUDY } from "../lib/prooflynCaseStudyContent";
import { prooflynCaseStudyPageSeo } from "../lib/sitePageSeo";

export default function ProoflynCaseStudyPage() {
  usePageSeo(prooflynCaseStudyPageSeo());
  return <WorkCaseStudyLayout study={PROOFLYN_WORK_CASE_STUDY} />;
}
