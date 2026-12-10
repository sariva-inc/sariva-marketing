import "./home.css";
import type { DemoTarget } from "./_components/demo-links";
import { DemoLink, DemoProvider } from "./_components/demo-state";
import { GitOpsWalkthrough } from "./_components/gitops-walkthrough";
import { EvidenceFlow } from "./_components/hero-flow";
import { Icon, IconSprite, type IconName } from "./_components/icons";
import { IncidentExplorer } from "./_components/incident-explorer";
import { Brand, CONTACT_EMAIL, DOCS_URL, MAILTO, SiteHeader, SUPPORT_MATRIX_URL } from "./_components/site-header";
import { OverviewMotion } from "./_components/overview-motion";
import { LifecycleDiagram } from "./_components/workflow-diagram";

type Highlight = {
  icon: IconName;
  tag: string;
  title: string;
  body: string;
  points: string[];
  /** Contextual example link shown under one point. */
  pointLink?: { point: string; label: string; target: DemoTarget };
  /** Section the capability belongs to (kept as a secondary link). */
  section: { href: string; label: string };
  target: DemoTarget;
  link: string;
};

const highlights: Highlight[] = [
  {
    icon: "git",
    tag: "Infrastructure changes",
    title: "GitOps deployment",
    body: "Describe a Confluent Cloud change in your configured chat or API context. Sariva prepares a reviewable Terraform pull request; your team approves and your CI applies.",
    points: [
      "New infrastructure: plan environments and Kafka clusters with Sariva’s Terraform scaffold",
      "Existing repository: change topics, service accounts, API keys, ACLs and role bindings for resource types adopted at setup",
      "Merge, apply and live state checked as separate facts",
    ],
    target: { kind: "gitops", example: 1, step: 0 },
    link: "Walk through a topic change",
    section: { href: "#gitops", label: "GitOps deployment overview" },
  },
  {
    icon: "pulse",
    tag: "Operational investigation",
    title: "AI-powered SRE",
    body: "Investigate producer, consumer and access incidents using Kafka metadata, offsets and lag, application logs, metrics and configuration — with what is still unknown stated plainly.",
    points: [
      "Zero lag is not proof of health: check that producers are writing",
      "Tell a wrong destination apart from a missing permission",
      "Confirm recovery against a comparable baseline before closing",
    ],
    pointLink: {
      point: "Tell a wrong destination apart from a missing permission",
      label: "See the write-denied example",
      target: { kind: "evidence", index: 0 },
    },
    target: { kind: "incident", index: 0 },
    link: "Investigate a consumer-lag example",
    section: { href: "#sre", label: "AI SRE overview" },
  },
];

function EnvironmentIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="7" rx="1.5" />
      <rect x="3" y="14" width="18" height="7" rx="1.5" />
      <path d="M7 6.5h2m-2 11h2m5-11h4m-4 11h4" />
    </svg>
  );
}

function IdentityIcon() {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="8" cy="7" r="3" />
      <path d="M2.5 19v-2a5.5 5.5 0 0 1 8.6-4.5" />
      <circle cx="16" cy="14" r="3" />
      <path d="M18.2 16.2 22 20m-2-2-1.5 1.5" />
    </svg>
  );
}

const catalog = [
  {
    icon: <EnvironmentIcon />,
    title: "Environments & clusters",
    body: "Plan new environments, deployment stages and Basic, Standard or Dedicated Kafka clusters with Sariva’s Terraform scaffold. Creating environments or private networking in an existing adopted repository is not supported.",
    path: "Sariva Terraform scaffold",
    status: "Scaffold path · validation ongoing",
  },
  {
    icon: <Icon name="config" className="icon" />,
    title: "Kafka topics & configuration",
    body: "Add or remove topics, increase partitions and adjust 14 allowlisted settings, including retention, cleanup policy, compaction, segments, timestamps, maximum message size and minimum in-sync replicas.",
    path: "Adopted repository",
    status: "Live-exercised: topic creation, retention change",
  },
  {
    icon: <IdentityIcon />,
    title: "Service accounts & API keys",
    body: "Add or remove service accounts and Cloud, Kafka or Schema Registry API key entries. Customer Terraform creates and stores key secrets; Sariva never displays secret values.",
    path: "Adopted repository",
    status: "Live-exercised: service account, Kafka API key creation",
  },
  {
    icon: <Icon name="shield" className="icon" />,
    title: "RBAC & Kafka ACLs",
    body: "Grant or revoke role bindings and Kafka ACLs, including topic, consumer-group and transactional-ID access. Role scopes depend on cluster tier and permissions; Basic clusters use ACLs for topic and group access.",
    path: "Adopted repository",
    status: "Live-exercised: topic WRITE ACL, consumer-group DeveloperRead",
  },
];

const features = [
  {
    icon: "code" as IconName,
    title: "Review the configuration",
    body: "Understand the intended resource settings and what will change before a request is approved.",
  },
  {
    icon: "git" as IconName,
    title: "Use your Git workflow",
    body: "Keep infrastructure intent and proposed changes in the team’s existing repository and review process.",
  },
  {
    icon: "inspect" as IconName,
    title: "Separate merge from reality",
    body: "Check pipeline evidence and observed infrastructure independently. A merged PR alone is not a successful deployment.",
  },
];

const coverage = [
  "Topic, partition & replica metadata",
  "Consumer groups, offsets & lag",
  "Producer activity & errors",
  "ACL & RBAC access investigation",
  "Config-based delivery-risk checks",
  "Application logs & metrics",
  "Kubernetes pod health · configured reader, validation pending",
];

const outcomes = [
  {
    title: "Correlate symptoms",
    body: "Link producer errors, consumer-group membership, offsets and access to the affected application.",
  },
  { title: "Explain the evidence", body: "Make the basis for a suggested diagnosis visible." },
  { title: "Know what is unknown", body: "Identify missing evidence before taking action." },
];

type UseCase = {
  icon: IconName;
  kind: string;
  title: string;
  body: string;
  /** The specific example this use case opens; its fragment is the link's shareable URL. */
  target: DemoTarget;
  link: string;
};

const useCases: UseCase[] = [
  {
    icon: "git",
    kind: "Infrastructure",
    title: "Provision & configure",
    body: "Review infrastructure, topic, identity and access changes in Git before your CI applies them.",
    target: { kind: "gitops", example: 0, step: 0 },
    link: "Explore GitOps",
  },
  {
    icon: "shield",
    kind: "Producer",
    title: "Authorization failures",
    body: "Compare the intended destination with granted access before widening permissions.",
    target: { kind: "evidence", index: 0 },
    link: "Explore example",
  },
  {
    icon: "pulse",
    kind: "Consumer",
    title: "Rising lag",
    body: "Distinguish input growth from processing shortfalls using comparable time windows.",
    target: { kind: "incident", index: 0 },
    link: "Explore example",
  },
  {
    icon: "code",
    kind: "Data format",
    title: "Deserialization errors",
    body: "Relate failures to recent producer changes and examine where the consumer stops progressing.",
    target: { kind: "incident", index: 1 },
    link: "Explore example",
  },
  {
    icon: "kafka",
    kind: "Application health",
    title: "Silent producers",
    body: "Zero consumer lag may mean no data is arriving. Check the producer before declaring health.",
    target: { kind: "evidence", index: 2 },
    link: "Explore example",
  },
  {
    icon: "inspect",
    kind: "Verification",
    title: "Recovery & change status",
    body: "Check recovery against a comparable baseline, and keep pipeline apply and live configuration as distinct facts.",
    target: { kind: "incident", index: 2 },
    link: "Explore example",
  },
];

/** status/note: the individual feature and its evidence. path01: part of the supported Path 01 combination. */
type IntegrationTool = { name: string; status: string; note?: string; path01?: boolean };
type IntegrationGroup = { title: string; role: string; tools: IntegrationTool[] };

/*
 * Integration names are shown as text tiles. No third-party logo files are included: official brand
 * asset sources could not be retrieved in the preview build environment, so no mark is approximated.
 */
const integrationGroups: IntegrationGroup[] = [
  {
    title: "Streaming infrastructure",
    role: "Confluent Cloud is the streaming platform in Path 01, which is supported in early access. Available operations depend on your repository, cluster tier, permissions and installation.",
    tools: [
      {
        name: "Confluent Cloud",
        status: "Streaming platform",
        note: "Named operations live-exercised as documented",
        path01: true,
      },
    ],
  },
  {
    title: "Infrastructure & GitOps",
    role: "Terraform pull requests in GitHub; your existing CI applies. Apply evidence is read only when your CI exposes and authorizes it — otherwise apply stays unverified.",
    tools: [
      { name: "GitHub", status: "Reviewable pull requests", path01: true },
      { name: "Terraform", status: "Applied by your existing CI", path01: true },
      {
        name: "AWS",
        status: "Install environment · EC2 with Docker",
        note: "Not AWS resource management. EKS paths: roadmap",
        path01: true,
      },
    ],
  },
  {
    title: "Observability",
    role: "One configured log source per install, alongside authorized Kafka metadata and metrics. Metrics use separately authorized Cloud credentials.",
    tools: [
      { name: "New Relic", status: "Lead log source · most exercised", path01: true },
      { name: "Amazon CloudWatch Logs Insights", status: "Implemented · in validation" },
    ],
  },
  {
    title: "Collaboration & incident management",
    role: "Natural-language requests and investigation summaries in a configured chat or API context, with optional application-level alert routing.",
    tools: [
      { name: "Microsoft Teams", status: "Chat", path01: true },
      { name: "Slack", status: "Chat · implemented, validation pending" },
      { name: "xMatters", status: "Paging · live-exercised", path01: true },
      { name: "PagerDuty", status: "Paging · implemented, in validation" },
    ],
  },
];

const controls = [
  {
    icon: "kafka" as IconName,
    title: "Customer-controlled deployment",
    body: "Self-hosted in your environment. Path 01, on AWS EC2 with Docker, is supported in early access; EKS paths are on the roadmap.",
  },
  {
    icon: "inspect" as IconName,
    title: "Explicitly scoped reads",
    body: "Kafka metadata, metrics and approved application logs for the clusters and applications you register. Metrics use separately authorized Cloud credentials.",
  },
  {
    icon: "git" as IconName,
    title: "Separate Git permissions",
    body: "Repository read access is authorized separately from writing Terraform pull requests for approved changes.",
  },
  {
    icon: "shield" as IconName,
    title: "Team review, customer CI apply",
    body: "Your team reviews and merges. Your existing pipeline applies, using credentials you manage.",
  },
  {
    icon: "check" as IconName,
    title: "Independent verification",
    body: "Live state is read separately from apply evidence. Missing apply evidence stays unverified, never assumed.",
  },
  {
    icon: "config" as IconName,
    title: "Customer-managed secrets",
    body: "Customer Terraform creates and stores API key secrets. Sariva does not display secret values.",
  },
];

export default function Home() {
  return (
    <DemoProvider>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <IconSprite />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        {/* 1 · Highlights-first hero */}
        <section className="hero overview-hero" id="top" aria-labelledby="overview-title">
          <div className="overview-intro">
            <div className="wrap overview-wide">
              <div className="herohead overview-head">
                <div>
                  <p className="hero-descriptor">AI-powered SRE and GitOps for Kafka and streaming infrastructure</p>
                  <h1 id="overview-title">
                    Deploy with control. <span>Operate with evidence.</span>
                  </h1>
                </div>
                <div>
                  <p className="lede">
                    Plan reviewable Confluent Cloud changes and investigate Kafka incidents using operational evidence.
                    Your team controls approval and apply.
                  </p>
                  <p className="hero-audience">
                    For Kafka platform engineers, SREs and application teams. Early access · Confluent Cloud first.
                  </p>
                  <div className="overview-actions">
                    <a className="cta" href={MAILTO}>
                      Request early access <Icon name="arrow" />
                    </a>
                    <a className="overview-text-link" href="#capabilities">
                      Explore capabilities <span aria-hidden="true">↓</span>
                    </a>
                  </div>
                </div>
              </div>
              <OverviewMotion />
            </div>
          </div>
          <div className="wrap overview-wide">
            <div className="overview-highlights" id="capabilities" role="region" aria-labelledby="capabilities-title">
              <div className="overview-highlights-head">
                <h2 id="capabilities-title">One platform. <span>Two core capabilities.</span></h2>
                <span className="overview-scope">Kafka-first · evidence-led · human-approved</span>
              </div>
              <div className="overview-highlight-grid">
                {highlights.map((item) => (
                  <article key={item.title}>
                    <div className="overview-highlight-top">
                      <span className="overview-glyph">
                        <Icon name={item.icon} />
                      </span>
                      <span className="overview-index">{item.tag}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                    <ul>
                      {item.points.map((point) => (
                        <li key={point}>
                          <Icon name="check" />
                          <span>
                            {point}
                            {item.pointLink?.point === point ? (
                              <>
                                {" "}
                                <DemoLink className="overview-point-link" target={item.pointLink.target}>
                                  {item.pointLink.label}
                                  <span aria-hidden="true"> →</span>
                                </DemoLink>
                              </>
                            ) : null}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="overview-links">
                      <DemoLink target={item.target}>
                        {item.link} <Icon name="arrow" />
                      </DemoLink>
                      <a className="overview-section-link" href={item.section.href}>
                        {item.section.label}
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="overview-principles" role="list" aria-label="Sariva operating principles">
              <span role="listitem">
                <Icon name="inspect" /> Evidence before assumptions
              </span>
              <span role="listitem">
                <Icon name="shield" /> Your team approves changes
              </span>
              <span role="listitem">
                <Icon name="git" /> Your existing GitOps pipeline applies
              </span>
            </div>
          </div>
        </section>

        {/* 2 · GitOps */}
        <section className="product-section" id="gitops" aria-labelledby="gitops-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <i />
                  GitOps for Confluent Cloud
                </div>
                <h2 id="gitops-title">
                  Manage Confluent Cloud through <span>GitOps.</span>
                </h2>
              </div>
              <p>
                Two bounded paths: Sariva’s Terraform scaffold for new environments and clusters, or your adopted
                repository for topic, identity and access changes. Your team approves; your CI applies.
              </p>
            </div>
            <GitOpsWalkthrough />
            <div className="resource-catalog" role="region" aria-labelledby="resource-catalog-title">
              <div className="catalog-head">
                <div>
                  <h3 id="resource-catalog-title">From environments to application access.</h3>
                </div>
                <p>
                  Existing-repository changes are limited to the resource types adopted during setup and the scope you
                  authorize. Discovering a resource does not mean Sariva can change it.
                </p>
              </div>
              <div className="catalog-grid">
                {catalog.map((item) => (
                  <article className="catalog-item" key={item.title}>
                    {item.icon}
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.body}</p>
                      <div className="catalog-scope">
                        <span className="catalog-path">{item.path}</span>
                        <span className="status-chip">{item.status}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <div className="catalog-notes">
                <div className="catalog-note">
                  <Icon name="inspect" className="icon" />
                  <p>
                    <strong>Observer credential · Kafka metadata only.</strong> The scaffold can provision a Kafka API
                    key with describe-only ACLs for an existing observer service account. It does not authorize the
                    Confluent Cloud Metrics API, which needs separately authorized Cloud credentials. VM installs can
                    reference an existing authorized credential.
                  </p>
                </div>
                <div className="catalog-note">
                  <Icon name="check" className="icon" />
                  <p>
                    <strong>What the status labels mean.</strong> These labels describe individual operations and
                    the evidence behind each one. Live-exercised: that operation has been applied against Confluent
                    Cloud. Other operations are implemented with validation pending. Deployment-path support is
                    listed separately in the <a href={SUPPORT_MATRIX_URL}>support matrix</a>. Connectors,
                    networking, Schema Registry configuration, cluster links, Flink and offset resets are not
                    changed. See the <a href={DOCS_URL}>documentation</a> for paths and prerequisites.
                  </p>
                </div>
              </div>
            </div>
            <div className="feature-row">
              {features.map((item) => (
                <article key={item.title}>
                  <Icon name={item.icon} className="icon" />
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3 · AI SRE */}
        <section className="product-section operational" id="sre" aria-labelledby="sre-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <i />
                  AI SRE for Kafka
                </div>
                <h2 id="sre-title">
                  Investigate beyond <span>the alert.</span>
                </h2>
              </div>
              <p>
                Investigate producer, consumer and access incidents using authorized Kafka metadata, offsets and lag,
                application logs, metrics and configuration. See what the evidence supports and what remains unknown.
              </p>
            </div>
            <IncidentExplorer />
            <div className="sre-coverage">
              <h3 className="sub-label">Operational coverage</h3>
              <div>
                {coverage.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
            <div className="operating-outcomes">
              {outcomes.map((item) => (
                <div key={item.title}>
                  <strong>{item.title}</strong>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4 · Use cases + evidence-flow scenario explorer */}
        <section className="product-section cases-section" id="use-cases" aria-labelledby="use-cases-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <i />
                  Use cases
                </div>
                <h2 id="use-cases-title">
                  Built around the questions <span>Kafka teams ask.</span>
                </h2>
              </div>
              <p>
                From a producer error to a configuration change or recovery check. Each link opens the matching
                example.
              </p>
            </div>
            <div className="usecase-grid">
              {useCases.map((item) => (
                <article key={item.title}>
                  <span className="uc-icon">
                    <Icon name={item.icon} />
                  </span>
                  <div className="uc-kind">{item.kind}</div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <DemoLink target={item.target}>
                    {item.link}
                    <span className="sr-only">: {item.title}</span>
                    <span aria-hidden="true">→</span>
                  </DemoLink>
                </article>
              ))}
            </div>
            <div className="scenario-explorer">
              <div className="scenario-explorer-head">
                <div>
                  <h3>Follow the evidence.</h3>
                </div>
                <p>
                  Choose a scenario to see which signals Sariva combines, the assessment and the next check. All
                  examples on this page use synthetic data, not live system activity.
                </p>
              </div>
              <EvidenceFlow />
            </div>
          </div>
        </section>

        {/* 5 · How it works (lifecycle blueprint) */}
        <section className="workflow" id="workflow" aria-labelledby="workflow-title">
          <span id="how-it-works" className="anchor-alias" aria-hidden="true" />
          <div className="wrap">
            <div className="lifecycle">
              <div className="lifecycle-copy">
                <div className="eyebrow">
                  <i /> How it works
                </div>
                <h2 id="workflow-title">
                  Build. Deploy.
                  <br /> <span>Understand.</span>
                </h2>
                <p className="lifecycle-lede">
                  Sariva runs in your environment. It reads the evidence you authorize and proposes changes; people and
                  your pipeline do the rest.
                </p>
                <div className="life-notes">
                  <div>
                    <b>1</b>
                    <div>
                      <h3>Sariva plans &amp; investigates</h3>
                      <p>Reads scoped Kafka metadata, metrics and approved logs. Writes Terraform pull requests.</p>
                    </div>
                  </div>
                  <div>
                    <b>2</b>
                    <div>
                      <h3>Your team approves, your CI applies</h3>
                      <p>Review and merge happen in Git. Apply runs in your pipeline with your credentials.</p>
                    </div>
                  </div>
                  <div>
                    <b>3</b>
                    <div>
                      <h3>Live state is checked independently</h3>
                      <p>A merged PR is not proof of apply, live configuration or application recovery.</p>
                    </div>
                  </div>
                </div>
                <DemoLink className="text-link-rich" target={{ kind: "gitops", example: 0, step: 0 }}>
                  See all five stages in the deployment walkthrough <span aria-hidden="true">→</span>
                </DemoLink>
              </div>
              <LifecycleDiagram />
            </div>
          </div>
        </section>

        {/* 6 · Platform & integrations */}
        <section className="product-section integration-section" id="integrations" aria-labelledby="integrations-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <i />
                  Platform &amp; integrations
                </div>
                <h2 id="integrations-title">
                  Connect the evidence. <span>Keep your workflow.</span>
                </h2>
              </div>
              <p>
                Sariva works alongside the tools your teams already use. Each integration is labelled with its current
                early-access status.
              </p>
            </div>
            <div className="support-paths" role="region" aria-labelledby="support-paths-title">
              <div className="support-paths-head">
                <h3 id="support-paths-title">Deployment paths</h3>
                <p>
                  A deployment path is a complete combination of platform, install environment and integrations.
                  Feature statuses on the tiles below are tracked separately.
                </p>
              </div>
              <ul className="support-path-list">
                <li>
                  <span className="support-path-name">Path 01</span>
                  <span className="support-path-state supported">Supported in early access</span>
                  <span className="support-path-detail">
                    Sariva runs in Docker on your AWS EC2 instance and connects to Confluent Cloud. This path uses
                    GitHub, Terraform, New Relic, xMatters and Microsoft Teams.
                  </span>
                </li>
                <li>
                  <span className="support-path-name">EKS paths</span>
                  <span className="support-path-state roadmap">Roadmap</span>
                  <span className="support-path-detail">Installing Sariva on Amazon EKS</span>
                </li>
              </ul>
              <a className="text-link-rich" href={SUPPORT_MATRIX_URL}>
                View the support matrix <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="integration-groups">
              {integrationGroups.map((group) => (
                <article key={group.title} className="integration-group">
                  <div className="integration-group-head">
                    <h3>{group.title}</h3>
                    <p>{group.role}</p>
                  </div>
                  <ul className="integration-tiles">
                    {group.tools.map((tool) => (
                      <li key={tool.name} className="integration-tile">
                        <span className="integration-name">{tool.name}</span>
                        <span className="integration-state">{tool.status}</span>
                        {tool.note ? <span className="integration-note">{tool.note}</span> : null}
                        {tool.path01 ? <span className="integration-path">Path 01 · supported in early access</span> : null}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="integration-foot">
              Tile text describes each individual feature and the evidence behind it. The Path 01 label marks tools
              in the supported deployment path listed above. Supported in early access is not a formal end-to-end test
              certification. Listing a product does not imply a partnership or endorsement.{" "}
              <a className="text-link-rich" href={SUPPORT_MATRIX_URL}>
                Support matrix <span aria-hidden="true">↗</span>
              </a>
            </p>
          </div>
        </section>

        {/* 7 · Enterprise controls */}
        <section className="product-section controls-section" id="control" aria-labelledby="control-title">
          <div className="wrap">
            <div className="controls-layout">
              <div>
                <div className="eyebrow">
                  <i />
                  Enterprise controls
                </div>
                <h2 id="control-title">
                  Your environment.
                  <br />
                  <span>Your approval.</span>
                </h2>
                <p>
                  Sariva is designed for teams that need to know where it runs, what it reads, what it can write and who
                  applies the change.
                </p>
                <a className="cta" href={DOCS_URL}>
                  Read the documentation <Icon name="arrow" />
                </a>
                <p className="controls-support">
                  Supported deployment paths and feature status:{" "}
                  <a href={SUPPORT_MATRIX_URL}>
                    support matrix <span aria-hidden="true">↗</span>
                  </a>
                </p>
              </div>
              <div className="control-items">
                {controls.map((item) => (
                  <article key={item.title}>
                    <Icon name={item.icon} className="icon" />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8 · Documentation */}
        <section className="product-section docs-section" id="documentation" aria-labelledby="documentation-title">
          <div className="wrap">
            <div className="docs-band">
              <div>
                <div className="eyebrow">
                  <i />
                  Technical documentation
                </div>
                <h2 id="documentation-title">Get to know Sariva.</h2>
                <p>
                  Explore setup, Kafka connection guidance, concepts, operations and troubleshooting in the existing
                  documentation.
                </p>
              </div>
              <a className="cta" href={DOCS_URL}>
                Open documentation <Icon name="arrow" />
              </a>
            </div>
          </div>
        </section>

        {/* 9 · Early access */}
        <section className="final-cta" id="contact" aria-labelledby="contact-title">
          <div className="wrap">
            <div>
              <div className="eyebrow">
                <i /> Early access
              </div>
              <h2 id="contact-title">Tell us about your Kafka setup.</h2>
              <p>
                Early access is open to Kafka platform, SRE and application teams, starting with Confluent Cloud. Share
                your environment and the deployment or incident challenges you want to solve.
              </p>
            </div>
            <div className="contact-actions">
              <a className="cta" href={MAILTO}>
                Request early access <Icon name="arrow" />
              </a>
              <p className="contact-email">
                Or email us at <span className="contact-address">{CONTACT_EMAIL}</span>
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap">
          <Brand />
          <nav className="foot-links" aria-label="Footer">
            <a href="#gitops">GitOps</a>
            <a href="#sre">AI SRE</a>
            <a href="#control">Trust</a>
            <a href={DOCS_URL}>Docs</a>
            <a href={MAILTO}>Contact</a>
            <span>© 2026 Sariva Inc.</span>
          </nav>
        </div>
      </footer>
    </DemoProvider>
  );
}
