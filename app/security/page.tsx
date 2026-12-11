import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";
import "../home.css";
import "../site.css";
import { Icon, type IconName } from "../_components/icons";
import { ControlsSection } from "../_components/sections";
import { DOCS_URL } from "../_components/site-header";
import { PageHero, SitePage } from "../_components/site-shell";

export const metadata: Metadata = pageMetadata(
  "/security",
  "Security",
  "Sariva is self-hosted. It reads only what you authorize, never reads Kafka message contents, removes credentials before anything reaches the model you choose, and sends nothing to Sariva Inc.",
);

/*
 * Every statement below was checked against the platform code (Dec 11 2026) and the public docs.
 * Keep it in step with the docs' LLM backend and logging pages when the product changes.
 */
const modelFacts: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "spark",
    title: "You choose the model backend",
    body: "Anthropic Claude or OpenAI GPT models with your own API key, Claude on Amazon Bedrock using your AWS account's identity, or a self-hosted model through Ollama so model traffic stays on your infrastructure.",
  },
  {
    icon: "inspect",
    title: "What the model is sent",
    body: "Kafka metadata such as topic and consumer-group names, lag and metrics, the question asked, and log lines only for applications your platform team has approved for log scanning, as short, size-limited samples.",
  },
  {
    icon: "key",
    title: "Credentials removed first",
    body: "Before anything reaches the model, Sariva strips credentials in common forms: secret values in key and password fields, bearer and basic tokens, passwords in URLs and API keys.",
  },
  {
    icon: "logs",
    title: "Personal data is your call",
    body: "Sariva removes credentials, not personal data. If an application writes customer data into its logs, leave it out of log scanning or use a self-hosted model.",
  },
  {
    icon: "kafka",
    title: "No message contents",
    body: "Sariva does not consume Kafka records. It reads offsets, lag, metadata and configuration, never message keys or values. Payloads only reach it if an application prints them into logs you approved.",
  },
  {
    icon: "shield",
    title: "Nothing sent to Sariva",
    body: "No telemetry, usage data or licence checks go to Sariva Inc., and no Sariva-run service sits in the data path. Sariva talks only to your model provider and the tools you connect.",
  },
];

const stored: { icon: IconName; title: string; body: string }[] = [
  { icon: "config", title: "Settings and alerts", body: "Which clusters and applications Sariva watches, and their alert status." },
  { icon: "check", title: "Audit trail", body: "Who did what, and the outcome. Kept for 90 days by default." },
  { icon: "chat", title: "Conversation history", body: "So a chat thread can pick up where it left off." },
];

export default function SecurityPage() {
  return (
    <SitePage>
      <PageHero
        eyebrow="Security"
        title="Your Kafka data stays"
        accent="in your environment."
        lede="Sariva is self-hosted. It reads only what you authorize, proposes changes as pull requests your team approves, and sends the model only what an investigation needs, with credentials removed first."
        points={[
          "Runs as a container on infrastructure you operate",
          "Never reads Kafka message keys or values",
          "No telemetry or usage data sent to Sariva Inc.",
        ]}
      >
        <a className="overview-text-link" href={DOCS_URL}>
          Read the documentation <span aria-hidden="true">↗</span>
        </a>
      </PageHero>

      <ControlsSection cta="docs" />

      <section className="product-section security-ai-section" id="ai-data" aria-labelledby="ai-data-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <i />
                AI and your data
              </div>
              <h2 id="ai-data-title">
                What the model sees, <span>and what it never does.</span>
              </h2>
            </div>
            <p>
              Investigations use a language model you choose. Here is exactly what it receives, what is removed first and
              what stays out entirely.
            </p>
          </div>
          <div className="principle-grid security-grid">
            {modelFacts.map((item) => (
              <article key={item.title}>
                <Icon name={item.icon} className="icon" />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="product-section security-stored-section" id="data-stored" aria-labelledby="stored-title">
        <div className="wrap stored-band">
          <div>
            <div className="eyebrow">
              <i />
              What Sariva keeps
            </div>
            <h2 id="stored-title">
              Only what it needs, <span>in your environment.</span>
            </h2>
            <p>Sariva keeps a little state so it can alert, audit and continue conversations. Nothing is stored by Sariva Inc.</p>
          </div>
          <ul className="stored-list">
            {stored.map((item) => (
              <li key={item.title}>
                <Icon name={item.icon} className="icon" />
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.body}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SitePage>
  );
}
