import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";
import "../home.css";
import "../site.css";
import { IntegrationsSection } from "../_components/sections";
import { SUPPORT_MATRIX_URL } from "../_components/site-header";
import { PageHero, SitePage } from "../_components/site-shell";

export const metadata: Metadata = pageMetadata(
  "/integrations",
  "Integrations & support",
  "What Sariva supports today and what is on the roadmap. Path 01: Sariva in Docker on AWS EC2 with Confluent Cloud, GitHub, Terraform, New Relic, xMatters and Microsoft Teams.",
);

export default function IntegrationsPage() {
  return (
    <SitePage>
      <PageHero
        eyebrow="Integrations & support"
        title="What Sariva supports today,"
        accent="and what comes next."
        lede="Sariva works alongside the tools your teams already use. Each integration is labelled with its current early-access status, and the support matrix is the source of truth for deployment paths."
      >
        <a className="overview-text-link" href={SUPPORT_MATRIX_URL}>
          View the support matrix <span aria-hidden="true">↗</span>
        </a>
      </PageHero>
      <IntegrationsSection />
    </SitePage>
  );
}
