import type { DemoTarget } from "./demo-links";
import { DemoLink } from "./demo-state";
import { GitOpsWalkthrough } from "./gitops-walkthrough";
import { EvidenceFlow } from "./hero-flow";
import { Icon, type IconName } from "./icons";
import { IncidentExplorer } from "./incident-explorer";
import { DOCS_URL } from "./site-header";
import { OverviewMotion } from "./overview-motion";
import { LifecycleDiagram } from "./workflow-diagram";
import { WALKTHROUGH_CTA } from "../../lib/walkthrough";

/*
 * Page sections shared by the homepage and the product pages. Content moved verbatim from the original
 * single-page homepage (app/page.tsx); only cross-page links changed.
 */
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
    body: "Describe a change to your Kafka infrastructure in your configured chat or API context. Sariva prepares a reviewable Terraform pull request; your team approves and your CI applies.",
    points: [
      "New infrastructure: plan environments and Kafka clusters with Sariva’s Terraform scaffold",
      "Existing repository: change topics, service accounts, API keys, ACLs and role bindings for resource types adopted at setup",
      "Merge, apply and live state checked as separate facts",
    ],
    target: { kind: "gitops", example: 1, step: 0 },
    link: "Walk through a topic change",
    section: { href: "/platform/gitops", label: "GitOps for Kafka" },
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
    section: { href: "/platform/ai-sre", label: "AI SRE for Kafka" },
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
  },
  {
    icon: <Icon name="config" className="icon" />,
    title: "Kafka topics & configuration",
    body: "Add or remove topics, increase partitions and adjust 14 allowlisted settings, including retention, cleanup policy, compaction, segments, timestamps, maximum message size and minimum in-sync replicas.",
    path: "Adopted repository",
  },
  {
    icon: <IdentityIcon />,
    title: "Service accounts & API keys",
    body: "Add or remove service accounts and Cloud, Kafka or Schema Registry API key entries. Customer Terraform creates and stores key secrets; Sariva never displays secret values.",
    path: "Adopted repository",
  },
  {
    icon: <Icon name="shield" className="icon" />,
    title: "RBAC & Kafka ACLs",
    body: "Grant or revoke role bindings and Kafka ACLs, including topic, consumer-group and transactional-ID access. Role scopes depend on cluster tier and permissions; Basic clusters use ACLs for topic and group access.",
    path: "Adopted repository",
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

/** status/note: what the integration does in Sariva. */
type IntegrationTool = { name: string; status: string; note?: string };
type IntegrationGroup = { title: string; role: string; tools: IntegrationTool[] };

/*
 * Integration names are shown as text tiles. No third-party logo files are included: official brand
 * asset sources could not be retrieved in the preview build environment, so no mark is approximated.
 */
const integrationGroups: IntegrationGroup[] = [
  {
    title: "Streaming infrastructure",
    role: "Available operations depend on your repository, cluster tier, permissions and installation.",
    tools: [
      {
        name: "Confluent Cloud",
        status: "Streaming platform · supported",
      },
    ],
  },
  {
    title: "Infrastructure & GitOps",
    role: "Terraform pull requests in GitHub; your existing CI applies. Apply evidence is read only when your CI exposes and authorizes it — otherwise apply stays unverified.",
    tools: [
      { name: "GitHub", status: "Reviewable pull requests" },
      { name: "Terraform", status: "Applied by your existing CI" },
      { name: "AWS", status: "Install environment · Docker", note: "Not AWS resource management" },
    ],
  },
  {
    title: "Observability",
    role: "One configured log source per install, alongside authorized Kafka metadata and metrics. Metrics use separately authorized Cloud credentials.",
    tools: [
      { name: "New Relic", status: "Log queries · supported" },
      { name: "Amazon CloudWatch Logs Insights", status: "Log queries · supported" },
    ],
  },
  {
    title: "Collaboration & incident management",
    role: "Natural-language requests and investigation summaries in a configured chat or API context, with optional application-level alert routing.",
    tools: [
      { name: "Microsoft Teams", status: "Chat · supported" },
      { name: "Slack", status: "Chat · supported" },
      { name: "xMatters", status: "Paging · supported" },
      { name: "PagerDuty", status: "Paging · supported" },
    ],
  },
];

const controls = [
  {
    icon: "kafka" as IconName,
    label: "Where it runs",
    title: "Self-hosted in your environment",
    body: "Sariva runs as a container on infrastructure you control. You decide which clusters, applications and tools it is connected to.",
  },
  {
    icon: "inspect" as IconName,
    label: "What it reads",
    title: "Explicitly scoped, read-only access",
    body: "Kafka metadata, metrics and approved application logs for the clusters and applications you register. Metrics use separately authorized Cloud credentials.",
  },
  {
    icon: "git" as IconName,
    label: "What it writes",
    title: "Pull requests, not direct changes",
    body: "Sariva proposes infrastructure changes as Terraform pull requests. Repository read access is authorized separately from opening pull requests.",
  },
  {
    icon: "shield" as IconName,
    label: "Who applies",
    title: "Your team approves, your CI applies",
    body: "Your team reviews and merges. Your existing pipeline applies, using credentials you manage. Sariva never applies changes itself.",
  },
  {
    icon: "check" as IconName,
    label: "How it verifies",
    title: "Live state checked independently",
    body: "Live state is read separately from apply evidence. Missing apply evidence stays unverified, never assumed.",
  },
  {
    icon: "config" as IconName,
    label: "Secrets",
    title: "Customer-managed secrets",
    body: "Customer Terraform creates and stores API key secrets. Sariva does not display secret values.",
  },
];

type AccessItem = { icon: IconName; title: string; detail: string };

const accessReads: AccessItem[] = [
  { icon: "kafka", title: "Kafka clusters", detail: "Metadata, offsets and lag" },
  { icon: "pulse", title: "Metrics", detail: "Kafka and platform metrics" },
  { icon: "logs", title: "Application logs", detail: "Only the logs you approve" },
  { icon: "git", title: "Git repository", detail: "Repositories you connect" },
  { icon: "check", title: "CI pipeline", detail: "Run results, when authorized" },
];
const accessWrites: AccessItem[] = [
  { icon: "git", title: "Git repository", detail: "Terraform pull requests" },
  { icon: "chat", title: "Chat and paging tools", detail: "Investigation summaries and alerts" },
];
const accessFlow = ["Your team reviews and merges", "Your CI applies, with your credentials", "Sariva checks live state"];

/* Diagram geometry (SVG user units). The viewBox is 1100 wide; the hub sits at (HUB_X, HUB_Y). */
const HUB_X = 550;
const HUB_Y = 188;
const CARD_W = 270;
const CARD_H = 52;
const CARD_STEP = 62;
const READ_TOP = 62;
const WRITE_X = 830;
const WRITE_TOP = HUB_Y - CARD_H / 2 - ((accessWrites.length - 1) * CARD_STEP) / 2;

function MapCard({ x, y, item }: { x: number; y: number; item: AccessItem }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className="am-card" width={CARD_W} height={CARD_H} rx={10} />
      <rect className="am-tile" x={12} y={11} width={30} height={30} rx={8} />
      <use className="am-ico" href={`#sv-${item.icon}`} x={18} y={17} width={18} height={18} />
      <text className="am-title" x={54} y={23}>
        {item.title}
      </text>
      <text className="am-detail" x={54} y={40}>
        {item.detail}
      </text>
    </g>
  );
}

function MapHeading({ x, y, icon, title, caption }: { x: number; y: number; icon: IconName; title: string; caption: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <use className="am-ico" href={`#sv-${icon}`} width={18} height={18} />
      <text className="am-head" x={26} y={14}>
        {title}
      </text>
      <text className="am-cap" x={0} y={36}>
        {caption}
      </text>
    </g>
  );
}

/** Desktop architecture drawing. Decorative: the same content is in the HTML lists below for screen readers and small screens. */
function AccessDiagram() {
  const readCenters = accessReads.map((_, i) => READ_TOP + i * CARD_STEP + CARD_H / 2);
  const writeCenters = accessWrites.map((_, i) => WRITE_TOP + i * CARD_STEP + CARD_H / 2);
  const inPath = (cy: number) => `M${CARD_W} ${cy} C${CARD_W + 36} ${cy} ${CARD_W + 30} ${HUB_Y} 330 ${HUB_Y}`;
  const outCurve = (cy: number) => `C800 ${HUB_Y} 796 ${cy} ${WRITE_X - 2} ${cy}`;
  return (
    <svg className="access-svg" viewBox="0 0 1100 458" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="am-disc" cx="50%" cy="42%" r="62%">
          <stop offset="0" stopColor="#1b4677" />
          <stop offset=".63" stopColor="#101e37" />
          <stop offset="1" stopColor="#102b48" />
        </radialGradient>
        <radialGradient id="am-glow">
          <stop offset="0" stopColor="#367fdd" stopOpacity=".28" />
          <stop offset="1" stopColor="#367fdd" stopOpacity="0" />
        </radialGradient>
        <pattern id="am-dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill="#7aa7e0" fillOpacity=".09" />
        </pattern>
        <marker id="am-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
          <path d="M0 0 10 5 0 10z" fill="#7bd4ed" />
        </marker>
      </defs>

      <MapHeading x={0} y={6} icon="inspect" title="Reads" caption="READ-ONLY · SERVICES YOU AUTHORIZE" />
      <MapHeading x={WRITE_X} y={WRITE_TOP - 56} icon="git" title="Writes" caption="PROPOSALS AND MESSAGES ONLY" />

      {/* Your environment: only the Sariva runtime and your secret store sit inside the boundary. */}
      <rect className="am-env" x={350} y={52} width={400} height={336} rx={20} />
      <rect x={351} y={53} width={398} height={334} rx={19} fill="url(#am-dots)" />
      <circle cx={HUB_X} cy={HUB_Y} r={132} fill="url(#am-glow)" />

      {/* Connectors: reads converge into the hub; writes fan out to the services you authorize. */}
      <g className="am-wires">
        {readCenters.map((cy) => (
          <path key={`in-${cy}`} className="am-wire" d={inPath(cy)} />
        ))}
        <path className="am-wire" d={`M330 ${HUB_Y} H${HUB_X - 96}`} markerEnd="url(#am-arrow)" />
        <path className="am-wire" d={`M${HUB_X + 96} ${HUB_Y} H770`} />
        {writeCenters.map((cy) => (
          <path key={`out-${cy}`} className="am-wire" d={`M770 ${HUB_Y} ${outCurve(cy)}`} markerEnd="url(#am-arrow)" />
        ))}
        {readCenters.map((cy, i) => (
          <path key={`bin-${cy}`} className={`am-beam d${i}`} d={`${inPath(cy)} H${HUB_X - 96}`} />
        ))}
        {writeCenters.map((cy, i) => (
          <path key={`bout-${cy}`} className={`am-beam out d${i * 2}`} d={`M${HUB_X + 96} ${HUB_Y} H770 ${outCurve(cy)}`} />
        ))}
      </g>

      <g className="am-pill">
        <rect x={HUB_X - 92} y={41} width={184} height={22} rx={11} />
        <text x={HUB_X} y={56} textAnchor="middle">
          YOUR ENVIRONMENT
        </text>
      </g>

      {/* Sariva hub */}
      <circle className="am-ring-dash" cx={HUB_X} cy={HUB_Y} r={92} />
      <circle className="am-ring" cx={HUB_X} cy={HUB_Y} r={76} />
      <circle className="am-ring-arc" cx={HUB_X} cy={HUB_Y} r={76} pathLength={100} strokeDasharray="16 84" />
      <circle className="am-disc" cx={HUB_X} cy={HUB_Y} r={62} fill="url(#am-disc)" />
      <image href="/sariva-mark.svg" x={HUB_X - 56} y={HUB_Y - 56} width={112} height={112} />
      <text className="am-name" x={HUB_X} y={306} textAnchor="middle">
        Sariva
      </text>
      <text className="am-sub" x={HUB_X} y={326} textAnchor="middle">
        Self-hosted runtime
      </text>

      <g className="am-chip" transform="translate(366 342)">
        <rect width={174} height={28} rx={14} />
        <use className="am-ico" href="#sv-container" x={11} y={6} width={16} height={16} />
        <text x={33} y={18.5}>
          Container you operate
        </text>
      </g>
      <g className="am-chip" transform="translate(560 342)">
        <rect width={150} height={28} rx={14} />
        <use className="am-ico" href="#sv-key" x={11} y={6} width={16} height={16} />
        <text x={33} y={18.5}>
          Your secret store
        </text>
      </g>

      {/* Model provider: outside your environment boundary, chosen and configured by you. */}
      <path className="am-link" d={`M${HUB_X} 372 V414`} />
      <circle className="am-port" cx={HUB_X} cy={388} r={3} />
      <g className="am-model" transform={`translate(${HUB_X - 124} 414)`}>
        <rect width={248} height={40} rx={10} />
        <use className="am-ico" href="#sv-spark" x={16} y={11} width={18} height={18} />
        <text x={42} y={25}>
          Model provider you configure
        </text>
      </g>

      {accessReads.map((item, i) => (
        <MapCard key={`r-${item.title}`} x={0} y={READ_TOP + i * CARD_STEP} item={item} />
      ))}
      {accessWrites.map((item, i) => (
        <MapCard key={`w-${item.title}`} x={WRITE_X} y={WRITE_TOP + i * CARD_STEP} item={item} />
      ))}
    </svg>
  );
}

function AccessList({ items }: { items: AccessItem[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.title}>
          <Icon name={item.icon} />
          <span>
            <strong>{item.title}</strong>
            {item.detail}
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Deployment & access diagram. Wide screens get the SVG architecture drawing; small screens and screen readers get
 * the same content as stacked HTML. The customer hosts the Sariva runtime; the services it reads from and writes to
 * are separate services the customer authorizes, as is the model provider the customer configures.
 */
function AccessMap() {
  return (
    <figure className="access-map" aria-labelledby="access-map-caption">
      <figcaption id="access-map-caption" className="sr-only">
        Sariva runs in your environment and connects only to services you authorize: it reads from some, and writes
        pull requests and messages to others.
      </figcaption>
      <AccessDiagram />
      <div className="access-grid">
        <div className="access-col">
          <h3>
            <Icon name="inspect" /> Reads <span>read-only · from services you authorize</span>
          </h3>
          <AccessList items={accessReads} />
        </div>
        <div className="access-core">
          <span className="access-arrow in" aria-hidden="true" />
          <div className="access-center">
            <div className="access-host">
              <span className="access-env">Your environment</span>
              <div className="access-node">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" src="/sariva-mark.svg" />
                <strong>Sariva</strong>
                <small>Self-hosted runtime</small>
              </div>
              <ul className="access-chips">
                <li>
                  <Icon name="container" /> Container you operate
                </li>
                <li>
                  <Icon name="key" /> Your secret store
                </li>
              </ul>
            </div>
            <span className="access-link" aria-hidden="true" />
            <span className="access-model">
              <Icon name="spark" /> Model provider you configure
            </span>
          </div>
          <span className="access-arrow out" aria-hidden="true" />
        </div>
        <div className="access-col">
          <h3>
            <Icon name="git" /> Writes <span>proposals and messages only · to services you authorize</span>
          </h3>
          <AccessList items={accessWrites} />
        </div>
      </div>
      <div className="access-flow-wrap">
        <p className="access-flow-label">After Sariva opens a pull request</p>
        <ol className="access-flow" aria-label="How a proposed change is applied">
          {accessFlow.map((step, index) => (
            <li key={step}>
              <b>{index + 1}</b>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}


export function HeroSection() {
  return (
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
                    Plan reviewable Kafka infrastructure changes and investigate Kafka incidents using operational evidence.
                    Your team controls approval and apply.
                  </p>
                  <p className="hero-audience">
                    For Kafka platform engineers, SREs and application teams. Now in early access.
                  </p>
                  <div className="overview-actions">
                    <a className="cta" href="#contact">
                      {WALKTHROUGH_CTA} <Icon name="arrow" />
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
  );
}

export function GitOpsSection() {
  return (
        <section className="product-section" id="gitops" aria-labelledby="gitops-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <i />
                  GitOps for Kafka
                </div>
                <h2 id="gitops-title">
                  Manage Kafka infrastructure through <span>GitOps.</span>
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
                    <strong>What Sariva does not change.</strong> Connectors, networking, Schema Registry
                    configuration, cluster links, Flink and offset resets are not changed. See the{" "}
                    <a href={DOCS_URL}>documentation</a> for prerequisites.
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
  );
}

export function SreSection() {
  return (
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
  );
}

export function UseCasesSection() {
  return (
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
          </div>
        </section>
  );
}

export function EvidenceSection() {
  return (
        <section className="product-section cases-section" id="evidence" aria-labelledby="evidence-title">
          <div className="wrap">
            <div className="scenario-explorer">
              <div className="scenario-explorer-head">
                <div>
                  <h3 id="evidence-title">Follow the evidence.</h3>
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
  );
}

export function WorkflowSection() {
  return (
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
  );
}

export function IntegrationsSection() {
  return (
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
                Sariva works alongside the tools your platform, SRE and application teams already use.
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
                        <span className="integration-name">{tool.name}</span>
                        <span className="integration-state">{tool.status}</span>
                        {tool.note ? <span className="integration-note">{tool.note}</span> : null}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="integration-foot">
              Available operations depend on your installation and the permissions you grant. Listing a product does
              not imply a partnership or endorsement.{" "}
              <a className="text-link-rich" href={DOCS_URL}>
                Documentation <span aria-hidden="true">↗</span>
              </a>
            </p>
          </div>
        </section>
  );
}

/** `cta="security"` (homepage) links to the Security page; `cta="docs"` (Security page) links to the documentation. */
export function ControlsSection({ cta = "security" }: { cta?: "security" | "docs" }) {
  return (
    <section className="product-section controls-section" id="control" aria-labelledby="control-title">
      <div className="wrap">
        <div className="controls-head">
          <div>
            <div className="eyebrow">
              <i />
              Deployment &amp; access
            </div>
            <h2 id="control-title">
              Runs in your environment. <span>Reads only what you allow.</span>
            </h2>
          </div>
          <div>
            <p>
              Where Sariva runs, what it can read, what it can write and who applies a change, at a glance. Sariva
              proposes; your team and your pipeline decide.
            </p>
            {cta === "security" ? (
              <a className="cta" href="/security">
                See how Sariva handles your data <Icon name="arrow" />
              </a>
            ) : (
              <a className="cta" href={DOCS_URL}>
                Read the documentation <Icon name="arrow" />
              </a>
            )}
          </div>
        </div>
        <AccessMap />
        <div className="control-items">
          {controls.map((item) => (
            <article key={item.title}>
              <Icon name={item.icon} className="icon" />
              <div>
                <span className="control-label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
