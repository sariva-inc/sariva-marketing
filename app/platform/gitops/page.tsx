import type { Metadata } from "next";
import { pageMetadata } from "../../../lib/seo";
import "../../home.css";
import "../../site.css";
import { DemoLink } from "../../_components/demo-state";
import { GitOpsSection } from "../../_components/sections";
import { PageHero, SitePage } from "../../_components/site-shell";
import { PullRequestMock } from "../../_components/product-mocks";

export const metadata: Metadata = pageMetadata(
  "/platform/gitops",
  "GitOps for Kafka",
  "Describe a Kafka infrastructure change and Sariva prepares a reviewable Terraform pull request. Your team approves and your CI applies. Merge, apply and live state are checked as separate facts.",
);

export default function GitOpsPage() {
  return (
    <SitePage>
      <PageHero
        visual={<PullRequestMock />}
        eyebrow="Platform · GitOps for Kafka"
        title="Review Kafka infrastructure changes"
        accent="in Git."
        lede="Describe a change such as a new topic, an ACL or a service account in your configured chat or API context. Sariva prepares a reviewable Terraform pull request; your team approves and your CI applies."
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
