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
  "Sariva is self-hosted. It reads only what you authorize, never reads Kafka message contents, redacts recognized credential patterns from investigation context, and sends nothing to Sariva Inc.",
);

/*
 * Every statement below was checked against the platform code (Dec 11 2026) and the public docs.
 * Keep it in step with the docs' LLM backend and logging pages when the product changes.
 */
const modelFacts: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "spark",
    title: "You choose the model",
    body: "Claude or OpenAI GPT with your own key, Claude on Amazon Bedrock, or a self-hosted model.",
  },
  {
    icon: "inspect",
    title: "What the model sees",
    body: "Kafka metadata, lag, metrics, your question, and log samples only from apps you approve.",
  },
  {
    icon: "key",
    title: "Credentials redacted",
    body: "Recognized credential patterns, such as keys, tokens and passwords, are redacted from investigation context.",
  },
  {
    icon: "logs",
    title: "Personal data is your call",
    body: "Sariva redacts recognized credentials, not personal data. Keep customer data out of approved apps and your questions.",
  },
  {
    icon: "kafka",
    title: "No message contents",
    body: "Sariva never reads Kafka message keys or values.",
  },
  {
    icon: "shield",
    title: "Nothing sent to Sariva",
    body: "No telemetry, usage data or licence checks.",
  },
];

const stored: { icon: IconName; title: string; body: string }[] = [
  { icon: "config", title: "Settings and alerts", body: "Which clusters and applications Sariva watches, and their alert status." },
  { icon: "check", title: "Audit trail", body: "Who did what, and the outcome. Local audit history is kept for 90 days by default." },
  { icon: "chat", title: "Conversation history", body: "So a chat thread can pick up where it left off." },
];

export default function SecurityPage() {
  return (
    <SitePage>
      <PageHero
        eyebrow="Security"
        title="Know what Sariva reads,"
        accent="and what it shares."
        lede="Sariva is self-hosted and reads only what you authorize. The model provider you choose receives only the investigation context described below, with recognized credentials redacted."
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
              Investigations use a model you choose. Here is what it receives, and what stays out.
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
