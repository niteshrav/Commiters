import SynapseShowcase from "../components/synapse/SynapseShowcase";
import { usePageSeo } from "../hooks/usePageSeo";
import { withSiteCloudTheme } from "../lib/homeCloudTheme";
import { synapsePageSeo } from "../lib/sitePageSeo";

export default function SynapsePage() {
  usePageSeo(synapsePageSeo());
  return <SynapseShowcase className={withSiteCloudTheme()} />;
}
