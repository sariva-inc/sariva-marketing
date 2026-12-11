import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";
import "../home.css";
import "../site.css";
import { IntegrationsSection } from "../_components/sections";
import { DOCS_URL } from "../_components/site-header";
import { PageHero, SitePage } from "../_components/site-shell";

export const metadata: Metadata = pageMetadata(
  "/integrations",
  "Integrations & support",
  "Sariva works with your Kafka platform and tools such as Confluent Cloud, GitHub, Terraform, New Relic, Amazon CloudWatch Logs Insights, Microsoft Teams, Slack, xMatters and PagerDuty.",
);

export default function IntegrationsPage() {
  return (
    <SitePage>
      <PageHero
        eyebrow="Integrations & support"
        title="Works with your Kafka stack"
        accent="and the tools around it."
        lede="Sariva connects to your Kafka platform and the Git, observability, chat and paging tools your teams already use. Available operations depend on your installation and the permissions you grant."
      >
        <a className="overview-text-link" href={DOCS_URL}>
          Read the documentation <span aria-hidden="true">↗</span>
        </a>
      </PageHero>
      <IntegrationsSection />
    </SitePage>
  );
}
