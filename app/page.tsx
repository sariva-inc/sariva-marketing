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
    index: "01 / Infrastructure lifecycle",
    title: "GitOps deployment",
    body: "Plan Confluent Cloud infrastructure and access changes as reviewable Terraform pull requests, using your team's existing deployment workflow.",
    points: [
      "Manage clusters, topics, identities and access through GitOps",
      "Review proposed changes before deployment",
      "Check pipeline and actual Kafka state separately",
    ],
    href: "#gitops",
    link: "Explore GitOps deployment",
  },
  {
    icon: "pulse" as IconName,
    index: "02 / Operational intelligence",
    title: "AI-powered SRE",
    body: "Connect Kafka metrics, application logs and configuration to understand operational problems and the evidence behind them.",
    points: [
      "Investigate Kafka health, producer and consumer incidents",
      "Understand application health beyond lag",
      "Correlate alerts, access and recovery evidence",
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
    body: "Plan new environments and Basic, Standard or Dedicated Kafka clusters with Sariva’s Terraform scaffold. Organize deployment stages.",
    scope: "Scaffold workflow",
  },
  {
    icon: <Icon name="config" className="icon" />,
    title: "Kafka topics & configuration",
    body: "Add or remove topics, increase partitions and adjust supported settings such as retention, cleanup, compaction and minimum in-sync replicas.",
    scope: "Adopted resources · supported settings",
  },
  {
    icon: <IdentityIcon />,
    title: "Service accounts & API keys",
    body: "Add or remove service accounts and Cloud, Kafka or Schema Registry API key entries. Customer Terraform creates and stores key secrets.",
    scope: "Adopted identities & key scopes",
  },
  {
    icon: <Icon name="shield" className="icon" />,
    title: "RBAC & Kafka ACLs",
    body: "Grant or revoke scoped role bindings and Kafka ACLs for supported resources, including topic, consumer-group and transactional ID access.",
    scope: "Cluster tier & permission aware",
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
  "Cluster & topic health",
  "Consumer groups & lag",
  "Producer activity & errors",
  "ACL & RBAC investigation",
  "App-level alerts & paging",
  "Configured Kubernetes app health",
];

const outcomes = [
  {
    title: "Correlate symptoms",
    body: "Link cluster health, producer errors, consumer-group membership and offsets to the affected application.",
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
    body: "Review infrastructure, topic, identity and access changes in Git before applying them.",
    href: "#gitops",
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
    href: "#sre",
    demo: { target: "incident", index: 0 },
    link: "Explore example",
  },
  {
    icon: "code",
    kind: "Data format",
    title: "Deserialization errors",
    body: "Relate failures to recent producer changes and examine where the consumer stops progressing.",
    href: "#sre",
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
    body: "Inspect application recovery, pipeline execution and live configuration as distinct facts.",
    href: "#sre",
    demo: { target: "incident", index: 2 },
    link: "Explore example",
  },
];

const integrations = [
  {
    icon: "kafka" as IconName,
    title: "Kafka & application signals",
    body: "Topic metadata, consumer-group offsets, throughput, lag and application logs provide operational context. Configure New Relic or CloudWatch Logs Insights as the log source.",
  },
  {
    icon: "git" as IconName,
    title: "Git & infrastructure configuration",
    body: "GitHub repository context and Terraform pull requests make infrastructure intent reviewable. Your CI applies approved changes.",
  },
  {
    icon: "config" as IconName,
    title: "Existing GitOps pipeline",
    body: "Work with your team’s GitHub Actions or existing CI; verify apply evidence when available. Slack or Teams and optional paging through xMatters or PagerDuty depend on configuration.",
  },
];

const controls = [
  {
    icon: "shield" as IconName,
    title: "Scoped access",
    body: "Define which clusters, applications and operational context an investigation can use.",
  },
  {
    icon: "inspect" as IconName,
    title: "Read-first investigation",
    body: "Explain the evidence and uncertainty without treating an assessment as an instruction to change infrastructure.",
  },
  {
    icon: "git" as IconName,
    title: "Reviewable changes",
    body: "Review the intended change, rationale, validation and rollback considerations in the team's process.",
  },
  {
    icon: "check" as IconName,
    title: "Independent verification",
    body: "Distinguish Git merge, apply evidence, observed configuration and application health.",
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
            <div className="eyebrow">
              <i /> Kafka infrastructure &amp; operations
            </div>
            <div className="herohead overview-head">
              <h1 id="overview-title">
                AI-powered SRE for Kafka and streaming <span>infrastructure.</span>
              </h1>
              <div>
                <p className="lede">
                  One platform to plan and deploy Kafka infrastructure through GitOps, investigate incidents, and
                  understand application health — with your team in control.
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
                <span className="overview-scope">Kafka-first · Evidence-led · Human-controlled</span>
              </div>
              <div className="overview-highlight-grid">
                {highlights.map((item) => (
                  <article key={item.title}>
                    <div className="overview-highlight-top">
                      <span className="overview-glyph">
                        <Icon name={item.icon} />
                      </span>
                      <span className="overview-index">{item.index}</span>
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
                <Icon name="git" /> Your existing GitOps pipeline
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
                  01 / Infrastructure lifecycle
                </div>
                <h2 id="gitops-title">
                  Manage Confluent Cloud through <span>GitOps.</span>
                </h2>
              </div>
              <p>
                Manage infrastructure, Kafka resources, application identities and permissions through reviewable
                Terraform changes. Your team approves the change; your pipeline applies it.
              </p>
            </div>
            <div className="resource-catalog" role="region" aria-labelledby="resource-catalog-title">
              <div className="catalog-head">
                <div>
                  <div className="mini-label">Confluent Cloud resource coverage</div>
                  <h3 id="resource-catalog-title">From environments to application access.</h3>
                </div>
                <p>
                  Use the scaffold for new infrastructure, or adopt supported resource types in your existing Terraform
                  repository.
                </p>
              </div>
              <div className="catalog-grid">
                {catalog.map((item) => (
                  <article className="catalog-item" key={item.title}>
                    {item.icon}
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.body}</p>
                      <span className="catalog-scope">{item.scope}</span>
                    </div>
                  </article>
                ))}
              </div>
              <div className="catalog-note">
                <Icon name="inspect" className="icon" />
                <p>
                  <strong>Read-only observation setup.</strong> The scaffold can prepare an observer API key and
                  describe-only ACLs. Existing repositories are limited to resource types adopted during setup. See the{" "}
                  <a href={DOCS_URL}>documentation</a> for applicable paths and prerequisites.
                </p>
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
                  02 / Operational intelligence
                </div>
                <h2 id="sre-title">
                  Investigate beyond <span>the alert.</span>
                </h2>
              </div>
              <p>
                Investigate cluster, producer and consumer health using Kafka metadata, lag and offset trends,
                application logs and configuration. Understand what evidence supports and what remains unknown.
              </p>
            </div>
            <IncidentExplorer />
            <div className="sre-coverage">
              <div className="mini-label">Operational coverage</div>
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
                  Operational use cases
                </div>
                <h2 id="use-cases-title">
                  Built around the questions <span>Kafka teams ask.</span>
                </h2>
              </div>
              <p>
                Explore common deployment and troubleshooting workflows, from a producer error to a configuration
                change or recovery check.
              </p>
            </div>
            <div className="usecase-grid">
              {useCases.map((item) => (
                <article key={item.title}>
                  <span className="uc-icon">
                    <Icon name={item.icon} />
                  </span>
                  <div className="mini-label">{item.kind}</div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  {item.demo ? (
                    <DemoLink href={item.href} target={item.demo.target} index={item.demo.index}>
                      {item.link}
                      <span className="sr-only">: {item.title}</span>
                      <span aria-hidden="true">↗</span>
                    </DemoLink>
                  ) : (
                    <a href={item.href}>
                      {item.link}
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </article>
              ))}
            </div>
            <div className="scenario-explorer">
              <div className="scenario-explorer-head">
                <div>
                  <div className="eyebrow">
                    <i /> Interactive scenario explorer
                  </div>
                  <h3>Follow the evidence.</h3>
                </div>
                <p>
                  Choose an illustrative Kafka scenario to see the signals, assessment and next check. These are
                  examples, not live system activity.
                </p>
              </div>
              <EvidenceFlow />
            </div>
          </div>
        </section>

        {/* 5 · Architecture (A+C lifecycle blueprint) */}
        <section className="workflow" id="workflow" aria-labelledby="workflow-title">
          <span id="how-it-works" className="anchor-alias" aria-hidden="true" />
          <div className="wrap">
            <div className="lifecycle">
              <div className="lifecycle-copy">
                <div className="eyebrow">
                  <i /> THE INFRASTRUCTURE LIFECYCLE
                </div>
                <h2 id="workflow-title">
                  Build. Deploy.
                  <br /> <span>Understand.</span>
                </h2>
                <p className="lifecycle-lede">
                  From a deployment request to a live Kafka estate, keep changes reviewable and investigate what
                  actually happens.
                </p>
                <div className="life-notes">
                  <div>
                    <b>01</b>
                    <div>
                      <h3>Plan &amp; investigate</h3>
                      <p>Prepare a Git change or assess operational evidence.</p>
                    </div>
                  </div>
                  <div>
                    <b>02</b>
                    <div>
                      <h3>Review &amp; deploy</h3>
                      <p>Your team approves changes. Your GitOps pipeline applies them.</p>
                    </div>
                  </div>
                  <div>
                    <b>03</b>
                    <div>
                      <h3>Verify independently</h3>
                      <p>A merged PR is not proof of apply, live configuration or application recovery.</p>
                    </div>
                  </div>
                </div>
                <a className="text-link-rich" href="#gitops-demo">
                  Explore the deployment walkthrough ↗
                </a>
                <p className="illustration-note">Conceptual architecture · no live changes</p>
              </div>
              <LifecycleDiagram />
            </div>
          </div>
        </section>

        {/* 6 · Platform / integrations */}
        <section className="product-section integration-section" id="integrations" aria-labelledby="integrations-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <i />
                  Platform context
                </div>
                <h2 id="integrations-title">
                  Connect the evidence. <span>Keep your workflow.</span>
                </h2>
              </div>
              <p>
                Sariva brings Kafka operations and infrastructure change planning together, alongside the tools your
                teams already use.
              </p>
            </div>
            <div className="integration-grid">
              <article className="focus-cell">
                <div className="mini-label">Kafka-first</div>
                <h3>Apache Kafka &amp; streaming infrastructure</h3>
                <p>
                  Confluent Cloud is the focus of our demonstrated Kafka workflows. Available operations depend on your
                  repository, cluster tier, permissions and installation configuration.
                </p>
                <a className="text-link-rich" href={DOCS_URL}>
                  Explore documentation ↗
                </a>
              </article>
              <div className="integration-rows">
                {integrations.map((item) => (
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

        {/* 7 · Enterprise controls */}
        <section className="product-section controls-section" id="control" aria-labelledby="control-title">
          <div className="wrap">
            <div className="controls-layout">
              <div>
                <div className="eyebrow">
                  <i />
                  Human control
                </div>
                <h2 id="control-title">
                  Evidence first.
                  <br />
                  <span>People decide.</span>
                </h2>
                <p>
                  Operational intelligence and infrastructure delivery should share the same discipline: appropriate
                  scope, clear reasoning and explicit approval.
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
              <h2 id="contact-title">Deploy and operate Kafka with confidence.</h2>
              <p>AI-powered SRE and infrastructure lifecycle management.</p>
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
            <a href={DOCS_URL}>Docs</a>
            <a href={MAILTO}>Contact</a>
            <span>© 2026 Sariva Inc.</span>
          </nav>
        </div>
      </footer>
    </DemoProvider>
  );
}
