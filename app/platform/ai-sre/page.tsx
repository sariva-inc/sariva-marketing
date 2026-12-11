import type { Metadata } from "next";
import { pageMetadata } from "../../../lib/seo";
import "../../home.css";
import "../../site.css";
import { DemoLink } from "../../_components/demo-state";
import { EvidenceSection, SreSection } from "../../_components/sections";
import { PageHero, SitePage } from "../../_components/site-shell";
import { ChatInvestigationMock } from "../../_components/product-mocks";

export const metadata: Metadata = pageMetadata(
  "/platform/ai-sre",
  "AI SRE for Kafka",
  "Investigate producer, consumer and access incidents using authorized Kafka metadata, offsets and lag, application logs, metrics and configuration, with what is still unknown stated plainly.",
);

export default function AiSrePage() {
  return (
    <SitePage>
      <PageHero
        visual={<ChatInvestigationMock />}
        eyebrow="Platform · AI SRE for Kafka"
        title="Kafka incidents,"
        accent="explained with evidence."
        lede="Ask why a Kafka application is struggling. Sariva reads the evidence you authorize, shows what it supports and what is still unknown, and suggests the next check."
        points={[
          "Zero lag is not proof of health: check that producers are writing",
          "Tell a wrong destination apart from a missing permission",
          "Confirm recovery against a comparable baseline before closing",
        ]}
      >
        <DemoLink className="overview-text-link" target={{ kind: "incident", index: 0 }}>
          Investigate a consumer-lag example <span aria-hidden="true">↓</span>
        </DemoLink>
      </PageHero>
      <SreSection />
      <EvidenceSection />
    </SitePage>
  );
}
