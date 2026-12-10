import type { Metadata } from "next";
import { pageMetadata } from "../../../lib/seo";
import "../../home.css";
import "../../site.css";
import { DemoLink } from "../../_components/demo-state";
import { GitOpsSection } from "../../_components/sections";
import { PageHero, SitePage } from "../../_components/site-shell";

export const metadata: Metadata = pageMetadata(
  "/platform/gitops",
  "GitOps for Confluent Cloud",
  "Describe a Confluent Cloud change and Sariva prepares a reviewable Terraform pull request. Your team approves and your CI applies. Merge, apply and live state are checked as separate facts.",
);

export default function GitOpsPage() {
  return (
    <SitePage>
      <PageHero
        eyebrow="Platform · GitOps for Confluent Cloud"
        title="Every Confluent Cloud change,"
        accent="reviewed in Git."
        lede="Describe a Confluent Cloud change in your configured chat or API context. Sariva prepares a reviewable Terraform pull request; your team approves and your CI applies."
        points={[
          "Topics, service accounts, API keys, ACLs and role bindings in your adopted repository",
          "Proposed changes stay in your existing Git review process",
          "Merge, apply and live state checked as separate facts",
        ]}
      >
        <DemoLink className="overview-text-link" target={{ kind: "gitops", example: 0, step: 0 }}>
          Walk through a topic change <span aria-hidden="true">↓</span>
        </DemoLink>
      </PageHero>
      <GitOpsSection />
    </SitePage>
  );
}
