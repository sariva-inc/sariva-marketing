import "./home.css";
import { DemoLink, DemoProvider } from "./_components/demo-state";
import { GitOpsWalkthrough } from "./_components/gitops-walkthrough";
import { EvidenceFlow } from "./_components/hero-flow";
import { Icon, IconSprite, type IconName } from "./_components/icons";
import { IncidentExplorer } from "./_components/incident-explorer";
import { Brand, DOCS_URL, MAILTO, SiteHeader } from "./_components/site-header";
import { LifecycleDiagram } from "./_components/workflow-diagram";

const highlights = [
  {
    icon: "git" as IconName,
    tag: "Infrastructure changes",
    title: "GitOps deployment",
    body: "Describe a Confluent Cloud change in your configured chat or API context. Sariva prepares a reviewable Terraform pull request; your team approves and your CI applies.",
    points: [
      "New infrastructure: plan environments and Kafka clusters with Sariva’s Terraform scaffold",
      "Existing repository: change topics, service accounts, API keys, ACLs and role bindings for resource types adopted at setup",
      "Merge, apply and live state checked as separate facts",
    ],
    href: "#gitops",
    link: "Explore GitOps deployment",
  },
  {
    icon: "pulse" as IconName,
    tag: "Operational investigation",
    title: "AI-powered SRE",
    body: "Investigate producer, consumer and access incidents using Kafka metadata, offsets and lag, application logs, metrics and configuration — with what is still unknown stated plainly.",
    points: [
      "Zero lag is not proof of health: check that producers are writing",
      "Tell a wrong destination apart from a missing permission",
      "Confirm recovery against a comparable baseline before closing",
    ],
    href: "#sre",
    link: "Explore AI SRE",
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
  href: string;
  demo?: { target: "evidence" | "incident"; index: number };
  link: string;
};

const useCases: UseCase[] = [
  {
    icon: "git",
    kind: "Infrastructure",
    title: "Provision & configure",
    body: "Review infrastructure, topic, identity and access changes in Git before your CI applies them.",
    href: "#gitops-demo",
    link: "Explore GitOps",
  },
  {
    icon: "shield",
    kind: "Producer",
    title: "Authorization failures",
    body: "Compare the intended destination with granted access before widening permissions.",
    href: "#investigation",
    demo: { target: "evidence", index: 0 },
    link: "Explore example",
  },
  {
    icon: "pulse",
    kind: "Consumer",
    title: "Rising lag",
    body: "Distinguish input growth from processing shortfalls using comparable time windows.",
    href: "#sre-demo",
    demo: { target: "incident", index: 0 },
    link: "Explore example",
  },
  {
    icon: "code",
    kind: "Data format",
    title: "Deserialization errors",
    body: "Relate failures to recent producer changes and examine where the consumer stops progressing.",
    href: "#sre-demo",
    demo: { target: "incident", index: 1 },
    link: "Explore example",
  },
  {
    icon: "kafka",
    kind: "Application health",
    title: "Silent producers",
    body: "Zero consumer lag may mean no data is arriving. Check the producer before declaring health.",
    href: "#investigation",
    demo: { target: "evidence", index: 2 },
    link: "Explore example",
  },
  {
    icon: "inspect",
    kind: "Verification",
    title: "Recovery & change status",
    body: "Check recovery against a comparable baseline, and keep pipeline apply and live configuration as distinct facts.",
    href: "#sre-demo",
    demo: { target: "incident", index: 2 },
    link: "Explore example",
  },
];

type IntegrationTool = {
  name: string;
  status: string;
  note?: string;
  logo?: { src: string; size: number };
};
type IntegrationGroup = { title: string; role: string; tools: IntegrationTool[] };

const integrationGroups: IntegrationGroup[] = [
  {
    title: "Streaming infrastructure",
    role: "Confluent Cloud with GitHub, Terraform, customer CI and New Relic is the most exercised combination today. No complete deployment path is yet designated as tested. Available operations depend on your repository, cluster tier, permissions and installation.",
    tools: [
      {
        name: "Confluent Cloud",
        status: "Supported focus · full deployment-path validation ongoing",
        note: "Named operations live-exercised as documented",
      },
    ],
  },
  {
    title: "Infrastructure & GitOps",
    role: "Terraform pull requests in GitHub; your existing CI applies. Apply evidence is read only when your CI exposes and authorizes it — otherwise apply stays unverified.",
    tools: [
      {
        name: "GitHub",
        status: "Most exercised · full-path validation ongoing",
        note: "Reviewable pull requests",
        logo: { src: "/integrations/github.svg", size: 32 },
      },
      { name: "Terraform", status: "Most exercised · full-path validation ongoing", note: "Applied by your existing CI" },
      {
        name: "AWS",
        status: "Deployment environment",
        note: "Customer-hosted VM install context; not AWS resource management",
      },
    ],
  },
  {
    title: "Observability",
    role: "One configured log source per install, alongside authorized Kafka metadata and metrics. Metrics use separately authorized Cloud credentials.",
    tools: [
      {
        name: "New Relic",
        status: "Lead log source · most exercised",
        logo: { src: "/integrations/new-relic.svg", size: 24 },
      },
      { name: "Amazon CloudWatch Logs Insights", status: "Implemented · in validation" },
    ],
  },
  {
    title: "Collaboration & incident management",
    role: "Natural-language requests and investigation summaries in a configured chat or API context, with optional application-level alert routing.",
    tools: [
      { name: "Microsoft Teams", status: "Chat · in validation" },
      { name: "Slack", status: "Chat · implemented, validation pending" },
      { name: "xMatters", status: "Paging · live-exercised" },
      { name: "PagerDuty", status: "Paging · implemented, in validation" },
    ],
  },
];

const controls = [
  {
    icon: "kafka" as IconName,
    title: "Customer-controlled deployment",
    body: "Self-hosted in your environment on a VM. A Kubernetes install path is implemented and in validation.",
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
          <div className="wrap">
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
            <div className="overview-highlights" id="capabilities" role="region" aria-label="Sariva product highlights">
              <div className="overview-highlights-head">
                <span>One platform. Two core capabilities.</span>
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
                    <h2>{item.title}</h2>
                    <p>{item.body}</p>
                    <ul>
                      {item.points.map((point) => (
                        <li key={point}>
                          <Icon name="check" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <a href={item.href}>
                      {item.link} <Icon name="arrow" />
                    </a>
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
                    <strong>What the status labels mean.</strong> Live-exercised: that individual operation has been
                    applied against Confluent Cloud. Other operations are implemented with validation pending, and no
                    complete deployment path is yet designated as tested. Connectors, networking, Schema Registry
                    configuration, cluster links, Flink and offset resets are not changed. See the{" "}
                    <a href={DOCS_URL}>documentation</a> for paths and prerequisites.
                  </p>
                </div>
              </div>
            </div>
            <GitOpsWalkthrough />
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
                  {item.demo ? (
                    <DemoLink href={item.href} target={item.demo.target} index={item.demo.index}>
                      {item.link}
                      <span className="sr-only">: {item.title}</span>
                      <span aria-hidden="true">→</span>
                    </DemoLink>
                  ) : (
                    <a href={item.href}>
                      {item.link}
                      <span aria-hidden="true">→</span>
                    </a>
                  )}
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
                <a className="text-link-rich" href="#gitops-demo">
                  See all five stages in the deployment walkthrough <span aria-hidden="true">→</span>
                </a>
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
                        <span className="integration-name">
                          {tool.name}
                          {tool.logo && <img alt="" src={tool.logo.src} width={tool.logo.size} height={tool.logo.size} />}
                        </span>
                        <span className="integration-state">{tool.status}</span>
                        {tool.note ? <span className="integration-note">{tool.note}</span> : null}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="integration-foot">
              Statuses describe individual features, not a complete tested deployment path. Listing a product does not
              imply a partnership or endorsement.{" "}
              <a className="text-link-rich" href={DOCS_URL}>
                Explore documentation <span aria-hidden="true">↗</span>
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
            <a className="cta" href={MAILTO}>
              Request early access <Icon name="arrow" />
            </a>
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
