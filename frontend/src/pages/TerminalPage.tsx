import TerminalShowcase from "../components/terminal/TerminalShowcase";
import { usePageSeo } from "../hooks/usePageSeo";
import { withSiteCloudTheme } from "../lib/homeCloudTheme";
import { terminalPageSeo } from "../lib/sitePageSeo";

export default function TerminalPage() {
  usePageSeo(terminalPageSeo());
  return <TerminalShowcase className={withSiteCloudTheme()} />;
}
