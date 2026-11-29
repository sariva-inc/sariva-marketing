import type { CSSProperties, ReactNode } from "react";

const navItems = [
  { label: "Platform", href: "#platform" },
  { label: "Concept", href: "#patterns" },
  { label: "Scenarios", href: "#scenarios" },
  { label: "Example", href: "#demo" },
  { label: "Focus", href: "#integrations" },
  { label: "Docs", href: "https://sariva.mintlify.app/", external: true },
  { label: "Contact", href: "#contact" },
];

const metrics = [
  ["Kafka-first", "Built for Kafka, platform and SRE teams"],
  ["Evidence-led", "Designed to show the signals behind each answer"],
  ["GitOps changes", "Planned as pull requests for people to approve"],
  ["In development", "Not yet generally available"],
];

const platformCards = [
  {
    tag: "Observe",
    title: "Kafka and application signals in one place",
    text: "Designed to bring together signals such as consumer lag, producer throughput, client errors and application health, so investigations start from evidence.",
  },
  {
    tag: "Investigate",
    title: "Possible causes, with the evidence behind them",
    text: "Sariva is being built to connect symptoms to operational context and runbooks, show the evidence for each explanation, and say what it could not confirm.",
  },
  {
    tag: "Plan",
    title: "GitOps change plans for human approval",
    text: "Proposed changes are intended to arrive as reviewable pull requests with rationale, validation steps and rollback notes. Nothing is meant to change until a person approves it.",
  },
];

const rotatingExamples = [
  {
    category: "Producer errors",
    title: "Producer write denied",
    prompt: "@sariva why is checkout-producer failing to send?",
    signal: "Topic authorization errors · producer configured for orders-v2 · write access exists for orders",
    action: "Point to the mismatch between the configured destination topic and the granted access, and draft a config fix for review.",
    outcome: "A specific starting point: check the destination before widening permissions.",
  },
  {
    category: "Consumer lag",
    title: "Traffic or slowdown?",
    prompt: "@sariva why is orders-consumer behind?",
    signal: "Lag rising · input rate up 3x · per-record processing time unchanged",
    action: "Show whether the evidence points to more traffic or slower processing, and say what is still unknown.",
    outcome: "Helps distinguish traffic growth from slower processing using the available evidence.",
  },
  {
    category: "Deserialization",
    title: "Consumer deserialization errors",
    prompt: "@sariva why is payments-consumer erroring?",
    signal: "Deserialization failures on one topic · errors began after a producer deploy · offsets not advancing",
    action: "Check whether the errors relate to the recent producer change and outline next checks for the owning teams.",
    outcome: "Shared evidence before anyone skips records or rolls back.",
  },
  {
    category: "Producer health",
    title: "Zero lag, no new data",
    prompt: "@sariva why has inventory-events gone quiet?",
    signal: "Consumer lag 0 · no incoming messages for 25 minutes · producer service restarted",
    action: "Flag that zero lag coincides with no incoming messages and suggest checking producer health.",
    outcome: "Highlights a possible silent producer failure that a lag chart alone can miss.",
  },
  {
    category: "Recovery",
    title: "Has it actually recovered?",
    prompt: "@sariva has orders-consumer recovered?",
    signal: "Lag back to baseline · error rate down · throughput near normal for 15 minutes",
    action: "Summarize the recovery evidence and what still needs watching before the incident is closed.",
    outcome: "A recovery call based on evidence, not on a fix having been deployed.",
  },
  {
    category: "Change status",
    title: "Merged is not applied",
    prompt: "@sariva is the orders retention change live?",
    signal: "PR merged · Terraform apply not yet run · live topic config unchanged",
    action: "Report PR, apply and live state as separate facts, and show which step is outstanding.",
    outcome: "Helps distinguish a merged pull request from a completed change.",
  },
];

const useCases = [
  ["Consumer lag", "Tell traffic growth apart from slower processing, and say when the evidence is not enough to decide."],
  ["Producer errors", "Investigate authorization and configuration errors, such as a producer writing to the wrong topic."],
  ["Deserialization failures", "Check whether consumer errors relate to recent producer or data format changes."],
  ["Silent producers", "Notice when zero lag coincides with no incoming messages, and suggest checking producer health."],
  ["Application health", "Relate Kafka signals to the applications that produce and consume data."],
  ["Recovery checks", "Look for evidence that an application has actually recovered before an incident is closed."],
  ["Change status", "Treat PR merged, Terraform applied and live state as separate facts to check."],
  ["Change planning", "Draft GitOps changes with rationale and rollback notes for human approval."],
];

const supportedClients = [
  ["Investigate incidents", "Work from operational evidence instead of jumping between dashboards."],
  ["Understand application health", "See how Kafka behaviour relates to the applications that depend on it."],
  ["Plan changes", "Draft GitOps changes with rationale, risks and rollback notes."],
  ["Keep people in control", "Proposed changes are intended for human review and approval."],
];

const integrations = [
  ["Development focus", "Sariva is currently being developed and demonstrated against Confluent Cloud. This is not a statement of general platform support."],
  ["Kafka-first", "Apache Kafka is the primary focus. Other platforms are not listed as supported."],
];

const nearScope = [
  ["Kafka first", "Kafka, platform and SRE teams are the initial focus."],
  ["In development", "Capabilities on this page describe what Sariva is being built to do, not generally available features."],
  ["Expression of interest", "Requesting early access tells us you are interested. It does not reserve a place or schedule a demo."],
  ["Human approval", "Sariva is being designed so that people approve every change."],
];

const security = [
  "Read-first investigation",
  "Explicit, scoped access by design",
  "GitOps pull-request workflow",
  "Human approval for changes",
  "Rationale and rollback notes planned",
  "Runbook-informed suggestions",
];

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`sariva-container ${className}`}>{children}</div>;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-[0.68rem] font-extrabold uppercase tracking-[0.22em] text-cyan-300/90">
      {children}
    </p>
  );
}

function SectionHeader({ eyebrow, title, children, center = false }: { eyebrow: string; title: string; children: ReactNode; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-2xl font-extrabold leading-[1.14] text-white sm:text-3xl lg:text-[2.2rem]">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">{children}</p>
    </div>
  );
}

function LogoMark() {
  return (
    <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/15 ring-1 ring-blue-300/25 sariva-glow">
      <span className="absolute h-6 w-6 rounded-full border border-cyan-300/30" />
      <span className="absolute h-3.5 w-3.5 rounded-full border border-blue-200/45" />
      <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.8)]" />
    </span>
  );
}

function Pill({ children, tone = "blue" }: { children: ReactNode; tone?: "blue" | "green" | "cyan" }) {
  const tones = {
    blue: "border-blue-300/25 bg-blue-500/12 text-blue-100",
    green: "border-emerald-300/25 bg-emerald-400/10 text-emerald-100",
    cyan: "border-cyan-300/25 bg-cyan-400/10 text-cyan-100",
  };
  return <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}

function CommandPanel() {
  return (
    <div className="sariva-card relative overflow-hidden rounded-[1.75rem] p-4">
      <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-cyan-400/15 blur-3xl" />
      <div className="relative overflow-hidden rounded-[1.25rem] border border-white/10 bg-slate-950/55">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
          </div>
          <div className="font-mono text-[0.7rem] text-slate-400">sariva / example</div>
        </div>
        <div className="p-5">
          <div className="rounded-2xl border border-blue-300/20 bg-blue-500/10 p-4">
            <div className="font-mono text-xs leading-6 text-cyan-200">@sariva why is orders-consumer falling behind?</div>
          </div>
          <div className="mt-4 space-y-3">
            {[
              ["Signal", "Lag rising · input rate up 3x · per-record processing time unchanged"],
              ["Possible explanation", "More traffic rather than slower processing, for the team to confirm"],
              ["Next step", "Draft a GitOps scaling plan for human approval"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                <div className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-slate-500">{label}</div>
                <div className="mt-1 text-sm font-medium leading-6 text-slate-100">{value}</div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Pill tone="green">Illustrative example</Pill>
            <Pill tone="cyan">Evidence attached</Pill>
            <Pill>Awaiting approval</Pill>
          </div>
        </div>
      </div>
    </div>
  );
}

function RotatingExamples() {
  return (
    <div className="sariva-example-stage mt-10">
      <div className="sariva-example-viewport">
        {rotatingExamples.map((item, index) => (
          <article key={item.title} className="sariva-example-card rounded-[1.6rem] p-5 sm:p-6" style={{ "--card-index": index } as CSSProperties}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full border border-blue-300/25 bg-blue-500/12 px-3 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-blue-100">
                {item.category}
              </span>
              <span className="sariva-card-arrow text-cyan-300">→</span>
            </div>
            <h3 className="mt-5 text-xl font-extrabold leading-tight text-white sm:text-2xl">{item.title}</h3>
            <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/45 p-4 font-mono text-xs leading-6 text-cyan-100">
              {item.prompt}
            </div>
            <div className="mt-5 grid gap-4 text-sm leading-6 sm:grid-cols-2">
              <div>
                <div className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-slate-500">Signal</div>
                <p className="mt-1 text-slate-300">{item.signal}</p>
              </div>
              <div>
                <div className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-slate-500">Suggested next step</div>
                <p className="mt-1 text-slate-200">{item.action}</p>
              </div>
            </div>
            <div className="mt-5 rounded-2xl border border-emerald-300/18 bg-emerald-300/8 p-4 text-sm font-semibold leading-6 text-emerald-100">
              {item.outcome}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {rotatingExamples.map((item, index) => (
          <div key={item.title} className="sariva-example-chip rounded-2xl px-3 py-3" style={{ "--chip-index": index } as CSSProperties}>
            <div className="text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-cyan-200/80">{item.category}</div>
            <div className="mt-1 text-xs font-bold leading-5 text-slate-200">{item.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}


function ArchitecturePattern() {
  return (
    <div className="sariva-architecture mt-10 rounded-[2rem] p-5 sm:p-7 lg:p-8">
      <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
        <div>
          <div className="inline-flex rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3 py-1 text-[0.66rem] font-extrabold uppercase tracking-[0.18em] text-cyan-200">
            Illustrative concept
          </div>
          <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-3xl">
            Evidence from Sariva. Changes through GitOps. Approval from your team.
          </h3>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            An illustrative view of where Sariva is intended to sit. Your existing pipeline stays in charge of applying changes. Sariva is being built to read Kafka and application signals and to prepare change plans as pull requests for people to review.
          </p>

          <div className="mt-6 grid gap-3">
            {[
              ["Your pipeline applies changes", "Approved changes go through the review and deployment path your team already uses."],
              ["Sariva supplies operational evidence", "Designed to read Kafka metrics, metadata and application signals. Confluent Cloud is the current development focus."],
              ["People approve changes", "Change plans are intended for human review and approval before anything is applied."],
            ].map(([title, body]) => (
              <div key={title} className="sariva-marketing-point rounded-2xl p-4">
                <strong>{title}</strong>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="sariva-marketing-diagram rounded-[1.6rem] p-4 sm:p-5">
          <svg className="sariva-marketing-svg" viewBox="0 0 980 560" role="img" aria-label="Illustrative concept diagram of where Sariva is intended to sit alongside an existing pipeline, Kafka and your team">
            <defs>
              <linearGradient id="mPanel" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#112443" stopOpacity="0.98" />
                <stop offset="100%" stopColor="#07111f" stopOpacity="0.98" />
              </linearGradient>
              <filter id="mBlueGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#3b82f6" floodOpacity="0.28" />
              </filter>
              <filter id="mCyanGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#22d3ee" floodOpacity="0.25" />
              </filter>
              <filter id="mPurpleGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#a855f7" floodOpacity="0.25" />
              </filter>
              <marker id="mArrowBlueSmall" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#60a5fa" />
              </marker>
              <marker id="mArrowCyanSmall" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#22d3ee" />
              </marker>
              <marker id="mArrowSlateSmall" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#94a3b8" />
              </marker>
              <pattern id="mGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#94a3b8" strokeOpacity="0.055" strokeWidth="1" />
              </pattern>
            </defs>

            <rect x="8" y="8" width="964" height="544" rx="30" fill="#020817" opacity="0.55" />
            <rect x="8" y="8" width="964" height="544" rx="30" fill="url(#mGrid)" />
            <rect x="8" y="8" width="964" height="544" rx="30" fill="none" stroke="#60a5fa" strokeOpacity="0.20" />

            <text x="490" y="58" textAnchor="middle" className="m-kicker">Illustrative concept</text>
            <text x="490" y="88" textAnchor="middle" className="m-heading">Kafka evidence in, human-approved GitOps changes out</text>

            <rect x="70" y="206" width="170" height="156" rx="24" fill="url(#mPanel)" stroke="#60a5fa" strokeOpacity="0.42" />
            <rect x="102" y="228" width="76" height="26" rx="13" fill="#1d4ed8" fillOpacity="0.18" stroke="#60a5fa" strokeOpacity="0.38" />
            <text x="140" y="246" textAnchor="middle" className="m-pill">GitOps</text>
            <circle cx="155" cy="288" r="29" fill="#1e3a8a" fillOpacity="0.25" stroke="#60a5fa" strokeOpacity="0.50" />
            <text x="155" y="298" textAnchor="middle" className="m-icon">Git</text>
            <text x="155" y="338" textAnchor="middle" className="m-title">Your pipeline</text>
            <text x="155" y="358" textAnchor="middle" className="m-small">applies approved changes</text>

            <rect x="365" y="168" width="250" height="224" rx="28" fill="url(#mPanel)" stroke="#22d3ee" strokeOpacity="0.44" filter="url(#mCyanGlow)" />
            <rect x="420" y="194" width="118" height="26" rx="13" fill="#155e75" fillOpacity="0.20" stroke="#22d3ee" strokeOpacity="0.34" />
            <text x="479" y="212" textAnchor="middle" className="m-pill">In development</text>
            <text x="490" y="270" textAnchor="middle" className="m-title-large">Sariva</text>
            <text x="490" y="298" textAnchor="middle" className="m-body">AI SRE for Kafka</text>

            <rect x="393" y="330" width="92" height="48" rx="14" fill="#021827" stroke="#22d3ee" strokeOpacity="0.40" />
            <text x="439" y="352" textAnchor="middle" className="m-small-strong">Observe</text>
            <text x="439" y="370" textAnchor="middle" className="m-micro">signals</text>

            <rect x="497" y="330" width="92" height="48" rx="14" fill="#110f28" stroke="#a855f7" strokeOpacity="0.40" />
            <text x="543" y="352" textAnchor="middle" className="m-small-strong">Plan</text>
            <text x="543" y="370" textAnchor="middle" className="m-micro">for approval</text>

            <rect x="742" y="206" width="170" height="156" rx="24" fill="url(#mPanel)" stroke="#a855f7" strokeOpacity="0.50" filter="url(#mPurpleGlow)" />
            <rect x="768" y="228" width="118" height="26" rx="13" fill="#581c87" fillOpacity="0.22" stroke="#a855f7" strokeOpacity="0.35" />
            <text x="827" y="246" textAnchor="middle" className="m-pill">Development focus</text>
            <circle cx="827" cy="288" r="31" fill="#083344" stroke="#22d3ee" strokeOpacity="0.58" filter="url(#mCyanGlow)" />
            <text x="827" y="298" textAnchor="middle" className="m-icon">CC</text>
            <text x="827" y="338" textAnchor="middle" className="m-title">Confluent Cloud</text>
            <text x="827" y="358" textAnchor="middle" className="m-small">Kafka metrics + metadata</text>

            <rect x="326" y="444" width="108" height="46" rx="14" fill="url(#mPanel)" stroke="#34d399" strokeOpacity="0.34" />
            <text x="380" y="464" textAnchor="middle" className="m-small-strong">Apps</text>
            <text x="380" y="481" textAnchor="middle" className="m-micro">telemetry</text>

            <rect x="462" y="444" width="108" height="46" rx="14" fill="url(#mPanel)" stroke="#f472b6" strokeOpacity="0.34" />
            <text x="516" y="464" textAnchor="middle" className="m-small-strong">Logs + metrics</text>
            <text x="516" y="481" textAnchor="middle" className="m-micro">app signals</text>

            <rect x="598" y="444" width="122" height="46" rx="14" fill="url(#mPanel)" stroke="#a855f7" strokeOpacity="0.34" />
            <text x="659" y="464" textAnchor="middle" className="m-small-strong">Your team</text>
            <text x="659" y="481" textAnchor="middle" className="m-micro">review + approve</text>

            <path d="M 240 245 C 330 130, 660 130, 742 245" className="m-line-deploy" markerEnd="url(#mArrowBlueSmall)" />
            <text x="490" y="144" textAnchor="middle" className="m-line-blue">apply after approval</text>

            <path d="M 365 278 C 322 278, 286 278, 246 278" className="m-line-status" markerEnd="url(#mArrowSlateSmall)" />
            <text x="304" y="258" textAnchor="middle" className="m-line">proposed PRs</text>

            <path d="M 615 278 C 660 278, 700 278, 736 278" className="m-line-read" markerEnd="url(#mArrowCyanSmall)" />
            <text x="676" y="258" textAnchor="middle" className="m-line-cyan">read metrics</text>

            <path d="M 438 392 L 386 440" className="m-line-support" markerEnd="url(#mArrowCyanSmall)" />
            <path d="M 490 392 L 516 440" className="m-line-support" markerEnd="url(#mArrowCyanSmall)" />
            <path d="M 544 392 L 648 440" className="m-line-alert" markerEnd="url(#mArrowSlateSmall)" />

            <rect x="70" y="430" width="190" height="74" rx="18" fill="#07111f" stroke="#60a5fa" strokeOpacity="0.20" />
            <line x1="92" y1="456" x2="132" y2="456" className="m-line-deploy" markerEnd="url(#mArrowBlueSmall)" />
            <text x="145" y="461" className="m-micro">Change path</text>
            <line x1="92" y1="484" x2="132" y2="484" className="m-line-read" markerEnd="url(#mArrowCyanSmall)" />
            <text x="145" y="489" className="m-micro">Read path</text>
          </svg>
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-4">
        {[
          ["Change review", "Change plans are intended to include rationale, validation steps and rollback notes."],
          ["Change status", "PR merged, apply completed and live state are meant to be checked as separate facts."],
          ["Kafka insight", "Designed to read metrics, topics, consumer groups and lag."],
          ["Human approval", "Nothing is intended to change without a person approving it."],
        ].map(([title, body]) => (
          <div key={title} className="sariva-arch-benefit rounded-2xl p-4">
            <strong>{title}</strong>
            <p>{body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ClientIcon({ index }: { index: number }) {
  const icons = [
    (
      <svg key="investigate" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="6" />
        <path d="M20 20l-4.5-4.5" />
      </svg>
    ),
    (
      <svg key="app-health" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 12h4l2-5 4 10 2-5h4" />
      </svg>
    ),
    (
      <svg key="plan" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="6" y="4" width="12" height="16" rx="2" />
        <path d="M9 9h6M9 13h6M9 17h3" />
      </svg>
    ),
    (
      <svg key="approval" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="8" r="3" />
        <path d="M4 19a5 5 0 0110 0" />
        <path d="M15 12l2 2 4-4" />
      </svg>
    ),
    (
      <svg key="gitops" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="7" cy="7" r="3" />
        <circle cx="17" cy="17" r="3" />
        <path d="M10 7h3a4 4 0 014 4v3" />
      </svg>
    ),
    (
      <svg key="web" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="5" width="16" height="12" rx="2" />
        <path d="M8 20h8M12 17v3" />
      </svg>
    ),
    (
      <svg key="obs" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 14h3l2-6 4 10 2-6h5" />
      </svg>
    ),
    (
      <svg key="cloud" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 18h10a4 4 0 00.5-7.97A6 6 0 006 9.5 4.5 4.5 0 007 18z" />
      </svg>
    ),
  ];

  return <div className="sariva-client-icon">{icons[index % icons.length]}</div>;
}

function IntegrationIcon({ title }: { title: string }) {
  const normalized = title.toLowerCase();

  if (normalized.includes("github")) {
    return (
      <div className="sariva-integration-icon github" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M9 19c-4 1.5-4-2-5-2.5M15 22v-3.4c0-1 .1-1.4-.5-2 2.8-.3 5.8-1.4 5.8-6.2A4.8 4.8 0 0019 7c.1-.4.6-1.8-.1-3.4 0 0-1.1-.3-3.5 1.3a12 12 0 00-6.4 0C6.6 3.3 5.5 3.6 5.5 3.6 4.8 5.2 5.3 6.6 5.4 7A4.8 4.8 0 004 10.4c0 4.8 3 5.9 5.8 6.2-.4.4-.6.8-.7 1.5V22" />
        </svg>
      </div>
    );
  }

  if (normalized.includes("confluent")) {
    return (
      <div className="sariva-integration-icon confluent" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="7" />
          <path d="M12 5v14M5 12h14M7.8 7.8l8.4 8.4M16.2 7.8l-8.4 8.4" />
        </svg>
      </div>
    );
  }

  if (normalized.includes("eks")) {
    return (
      <div className="sariva-integration-icon aws" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M12 3l7.5 4.3v8.6L12 20.2l-7.5-4.3V7.3L12 3z" />
          <path d="M12 7v10M8.5 9l7 6M15.5 9l-7 6" />
        </svg>
      </div>
    );
  }

  if (normalized.includes("cloudwatch")) {
    return (
      <div className="sariva-integration-icon aws" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M4 16h3l2-7 4 10 2-6h5" />
          <path d="M4 5h16v14H4z" />
        </svg>
      </div>
    );
  }

  if (normalized.includes("s3")) {
    return (
      <div className="sariva-integration-icon aws" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M6 8c0-1.7 12-1.7 12 0v8c0 1.7-12 1.7-12 0V8z" />
          <path d="M6 8c0 1.7 12 1.7 12 0M6 12c0 1.7 12 1.7 12 0" />
        </svg>
      </div>
    );
  }

  if (normalized.includes("dynamodb")) {
    return (
      <div className="sariva-integration-icon aws" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <rect x="5" y="4" width="14" height="16" rx="2" />
          <path d="M9 8h6M9 12h6M9 16h6" />
        </svg>
      </div>
    );
  }

  if (normalized.includes("slack")) {
    return (
      <div className="sariva-integration-icon slack" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M8 4v8M4 8h8M16 20v-8M12 16h8" />
        </svg>
      </div>
    );
  }

  if (normalized.includes("pagerduty")) {
    return (
      <div className="sariva-integration-icon pagerduty" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M7 20V4h6.5a4.8 4.8 0 010 9.6H11V20" />
        </svg>
      </div>
    );
  }

  return (
    <div className="sariva-integration-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M12 4v16M4 12h16" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    </div>
  );
}

function SlackProductDemo() {
  const scenarios = [
    {
      channel: "platform",
      prompt: "@sariva why is orders-consumer falling behind?",
      title: "Lag: traffic or slowdown?",
      detail: "Input rate up 3x · per-record processing time unchanged · evidence suggests more traffic",
      action: "Draft a GitOps scaling plan for human approval",
    },
    {
      channel: "incidents",
      prompt: "@sariva why has inventory-events gone quiet?",
      title: "Zero lag, no new data",
      detail: "Consumer lag 0 · no incoming messages for 25 min · producer restarted",
      action: "Suggest checking producer health",
    },
    {
      channel: "changes",
      prompt: "@sariva is the orders retention change live?",
      title: "Merged, not yet applied",
      detail: "PR merged · Terraform apply not run · live topic config unchanged",
      action: "Show the outstanding apply step",
    },
  ];

  return (
    <section id="demo" className="relative z-10 py-14 sm:py-16">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <div>
            <SectionHeader eyebrow="Illustrative concept" title="Ask a question. Get evidence. Approve the next step.">
              An illustrative chat-style concept of how a team could work with Sariva. It is not a recording of a live product and does not demonstrate any chat integration.
            </SectionHeader>

            <div className="mt-7 grid gap-3">
              {[
                ["Ask in plain language", "A team member asks an operations question the way they would ask a teammate."],
                ["Evidence-led response", "Sariva is being built to return the signals it checked, possible explanations and what it could not confirm."],
                ["Human approval", "Suggested changes are intended as reviewable pull requests for people to approve."],
              ].map(([title, body]) => (
                <div key={title} className="sariva-demo-point rounded-2xl p-4">
                  <strong>{title}</strong>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="sariva-docker-style-demo rounded-[1.8rem] p-4">
            <div className="sariva-demo-window">
              <div className="sariva-demo-window-bar">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400/90" />
                  <span className="h-3 w-3 rounded-full bg-yellow-300/90" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
                </div>
                <div className="text-sm font-extrabold text-slate-700">Illustrative concept</div>
                <div className="w-[52px]" />
              </div>

              <div className="sariva-slack-app">
                <aside className="sariva-slack-app-sidebar">
                  <div className="sariva-slack-workspace">S</div>
                  <div className="sariva-slack-nav nav-platform">Platform</div>
                  <div className="sariva-slack-nav nav-incidents">Incidents</div>
                  <div className="sariva-slack-nav nav-deployments">Changes</div>
                </aside>

                <main className="sariva-slack-app-main">
                  <div className="sariva-slack-app-header">
                    <div>
                      <div className="sariva-active-channel">
                        <span className="scenario-channel channel-1">Platform</span>
                        <span className="scenario-channel channel-2">Incidents</span>
                        <span className="scenario-channel channel-3">Changes</span>
                      </div>
                      <div className="text-[0.68rem] font-bold text-slate-500">Concept preview · not a live integration</div>
                    </div>
                    <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-2 py-1 text-[0.62rem] font-black uppercase tracking-[0.12em] text-cyan-200">Example</span>
                  </div>

                  <div className="sariva-slack-stage">
                    {scenarios.map((item, index) => (
                      <div key={item.channel} className={`sariva-thread thread-${index + 1}`}>
                        <div className="sariva-mini-message user">
                          <div className="sariva-mini-avatar user">R</div>
                          <div>
                            <div className="sariva-mini-name">Platform engineer</div>
                            <div className="sariva-mini-bubble user">
                              <span>{item.prompt}</span>
                            </div>
                          </div>
                        </div>

                        <div className="sariva-mini-message typing">
                          <div className="sariva-mini-avatar bot">S</div>
                          <div>
                            <div className="sariva-mini-name">Sariva</div>
                            <div className="sariva-mini-typing">
                              <span />
                              <span />
                              <span />
                            </div>
                          </div>
                        </div>

                        <div className="sariva-mini-message bot">
                          <div className="sariva-mini-avatar bot">S</div>
                          <div className="min-w-0 flex-1">
                            <div className="sariva-mini-name">Sariva</div>
                            <div className="sariva-mini-response">
                              <div className="sariva-mini-response-head">
                                <div>
                                  <div className="sariva-mini-title">{item.title}</div>
                                  <p>{item.detail}</p>
                                </div>
                                <span>illustrative</span>
                              </div>
                              <div className="sariva-mini-action compact">{item.action}</div>
                              <div className="sariva-mini-actions">
                                <button className="sariva-mini-button primary">Review</button>
                                <button className="sariva-mini-button">Evidence</button>
                                <button className="sariva-mini-button">Share</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="sariva-slack-composer">
                    <span className="scenario-prompt prompt-1">@sariva why is orders-consumer falling behind?</span>
                    <span className="scenario-prompt prompt-2">@sariva why has inventory-events gone quiet?</span>
                    <span className="scenario-prompt prompt-3">@sariva is the orders retention change live?</span>
                    <span className="sariva-composer-cursor" />
                  </div>
                </main>
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                ["Platform", "Lag: traffic or slowdown"],
                ["Incidents", "Silent or failing producers"],
                ["Changes", "Merged, applied, live"],
              ].map(([title, body]) => (
                <div key={title} className="sariva-demo-mini rounded-2xl p-3">
                  <strong>{title}</strong>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function IntegrationsAndScope() {
  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="sariva-card rounded-[1.7rem] p-6">
        <h3 className="text-xl font-extrabold text-white">What Sariva is being built to do</h3>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {supportedClients.map(([title, body], index) => (
            <div key={title} className="sariva-client-card rounded-2xl p-4">
              <ClientIcon index={index} />
              <div>
                <div className="font-extrabold text-white">{title}</div>
                <p className="mt-2 text-sm leading-6 text-slate-400">{body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {integrations.map(([title, body]) => (
            <div key={title} className="sariva-integration-card rounded-2xl p-4">
              <IntegrationIcon title={title} />
              <div>
                <div className="text-sm font-extrabold text-slate-100">{title}</div>
                <p className="mt-1 text-xs leading-5 text-slate-400">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="sariva-section-panel rounded-[1.7rem] p-6">
        <h3 className="text-xl font-extrabold text-white">Current stage</h3>
        <p className="mt-3 text-sm leading-7 text-slate-300">
          Sariva is in development and not yet generally available. We would rather be clear about what it is being built to do than list integrations we have not confirmed.
        </p>
        <div className="mt-6 space-y-3">
          {nearScope.map(([title, body]) => (
            <div key={title} className="sariva-card-soft rounded-2xl p-4">
              <div className="text-sm font-extrabold text-white">{title}</div>
              <p className="mt-2 text-sm leading-6 text-slate-400">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="sariva-shell min-h-screen overflow-hidden text-slate-100">
      <div className="sariva-grid-bg pointer-events-none absolute inset-x-0 top-0 h-[720px]" />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06101f]/80 backdrop-blur-xl">
        <Container>
          <div className="flex h-[4.5rem] items-center justify-between gap-5">
            <a href="#top" className="flex items-center gap-3">
              <LogoMark />
              <div>
                <div className="font-display text-lg font-extrabold tracking-[-0.02em] text-white">Sariva</div>
                <div className="hidden text-xs text-slate-500 sm:block">AI SRE for Kafka</div>
              </div>
            </a>
            <nav className="hidden items-center gap-6 md:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="text-sm font-semibold text-slate-300 transition hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <a href="#contact" className="rounded-xl border border-blue-300/25 bg-blue-500/15 px-4 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-blue-500/25">
              Request early access
            </a>
          </div>
        </Container>
      </header>

      <section id="top" className="relative z-10 py-14 sm:py-16 lg:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <div className="mb-5 flex flex-wrap gap-3">
                <Pill>Kafka-first AI SRE</Pill>
                <Pill tone="green">Human approval for changes</Pill>
                <Pill tone="cyan">In development</Pill>
              </div>
              <h1 className="max-w-4xl text-[2.35rem] font-extrabold leading-[1.04] text-white sm:text-[3rem] lg:text-[3.55rem]">
                AI-powered SRE for Kafka and streaming infrastructure.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Sariva is in development. It is being built to help Kafka, platform and SRE teams investigate Kafka incidents using operational evidence, understand application health, and plan GitOps changes that people review and approve.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href="#contact" className="rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3.5 text-center text-sm font-extrabold text-white shadow-[0_18px_54px_rgba(50,103,255,0.30)] transition hover:-translate-y-0.5">
                  Request early access
                </a>
                <a href="#platform" className="rounded-xl border border-white/12 bg-white/[0.045] px-6 py-3.5 text-center text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/[0.07]">
                  View platform
                </a>
              </div>
              <div className="mt-9 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
                {metrics.map(([value, label]) => (
                  <div key={value} className="sariva-card-soft rounded-2xl p-4">
                    <div className="font-display text-lg font-extrabold text-white">{value}</div>
                    <div className="mt-1 text-xs leading-5 text-slate-400">{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <CommandPanel />
          </div>
        </Container>
      </section>

      <section id="platform" className="relative z-10 py-14 sm:py-16">
        <Container>
          <div className="sariva-section-panel rounded-[2rem] p-6 sm:p-8 lg:p-10">
            <SectionHeader eyebrow="Platform" title="Evidence for investigations. Approval for changes.">
              Sariva is being built to bring Kafka signals, application health and runbook context together, so teams can work from evidence and decide what to do next.
            </SectionHeader>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {platformCards.map((item) => (
                <article key={item.title} className="sariva-card rounded-[1.45rem] p-6">
                  <div className="mb-4 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-cyan-200">
                    {item.tag}
                  </div>
                  <h3 className="text-xl font-extrabold leading-tight text-white">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <SlackProductDemo />

      <section id="patterns" className="relative z-10 py-14 sm:py-16">
        <Container>
          <SectionHeader center eyebrow="Concept overview" title="Designed to sit alongside the tools you already use.">
            An illustrative view of where Sariva is intended to fit. It is not a supported reference architecture or a list of integrations.
          </SectionHeader>
          <ArchitecturePattern />
        </Container>
      </section>

      <section id="scenarios" className="relative z-10 py-14 sm:py-16">
        <Container>
          <SectionHeader center eyebrow="Illustrative scenarios" title="The kinds of Kafka questions Sariva is being built to answer.">
            These examples are illustrative and use no real customer or production data. Each one shows how a team could ask an operations question, review the evidence and choose a next step that people approve.
          </SectionHeader>
          <RotatingExamples />
        </Container>
      </section>

      <section id="use-cases" className="relative z-10 py-14 sm:py-16">
        <Container>
          <SectionHeader center eyebrow="Use cases" title="Designed around the moments that slow Kafka teams down.">
            Sariva is being built for Kafka admins, platform engineers and SRE teams.
          </SectionHeader>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {useCases.map(([title, body]) => (
              <article key={title} className="sariva-card rounded-[1.35rem] p-5">
                <h3 className="text-base font-extrabold leading-tight text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="how-it-works" className="relative z-10 py-14 sm:py-16">
        <Container>
          <div className="sariva-section-panel rounded-[2rem] p-6 sm:p-8 lg:p-10">
            <div className="grid gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <SectionHeader eyebrow="How it works" title="Read-first answers. Reviewed pull requests for changes.">
                Sariva is being designed to be conservative: investigate with evidence first, then hand proposed changes to people to review through the GitOps process they already trust.
              </SectionHeader>
              <div className="space-y-4">
                {[
                  ["01", "Define scope", "Choose which Kafka clusters, applications and runbooks Sariva is allowed to read."],
                  ["02", "Ask a question", "Ask about lag, producer errors or application health. Sariva is being built to answer with the evidence it used and to say what it could not confirm."],
                  ["03", "Approve changes", "Proposed changes are intended to arrive as pull requests with rationale, validation steps and rollback notes, for a person to approve."],
                ].map(([step, title, body]) => (
                  <article key={step} className="sariva-card grid gap-5 rounded-[1.45rem] p-5 sm:grid-cols-[68px_1fr]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-300/25 bg-blue-500/15 font-mono text-sm font-bold text-cyan-200">
                      {step}
                    </div>
                    <div>
                      <h3 className="text-lg font-extrabold text-white">{title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-300">{body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="integrations" className="relative z-10 py-14 sm:py-16">
        <Container>
          <SectionHeader center eyebrow="Focus" title="Where Sariva is focused today.">
            Sariva is Kafka-first and in development. This section describes intent, not a list of supported integrations.
          </SectionHeader>
          <IntegrationsAndScope />
        </Container>
      </section>

      <section id="security" className="relative z-10 py-14 sm:py-16">
        <Container>
          <div className="sariva-card rounded-[2rem] p-6 sm:p-8 lg:p-10">
            <div className="grid gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <SectionHeader eyebrow="Control by design" title="Designed to keep people in control.">
                Sariva is being designed around explicit scope, read-first investigation and human approval for changes. These are design principles, not certifications or security guarantees.
              </SectionHeader>
              <div className="grid gap-3 sm:grid-cols-2">
                {security.map((item) => (
                  <div key={item} className="sariva-card-soft flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-200">
                    <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(52,211,153,0.8)]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="contact" className="relative z-10 border-t border-white/10 bg-[#081426]/90 py-14 sm:py-16">
        <Container>
          <div className="grid gap-9 lg:grid-cols-[1fr_0.85fr] lg:items-center">
            <div>
              <Eyebrow>Contact</Eyebrow>
              <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Interested in Sariva for your Kafka operations?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
                Sariva is in development and not yet generally available. If your team runs Kafka and you would like to express interest in early access, email us and tell us what slows down your incident response.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href="mailto:hello@sariva.ai" className="rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3.5 text-center text-sm font-extrabold text-white transition hover:-translate-y-0.5">
                  Request early access
                </a>
              </div>
            </div>
            <div className="sariva-card rounded-[1.6rem] p-6">
              <h3 className="text-xl font-extrabold text-white">Best fit</h3>
              <div className="mt-5 space-y-4">
                {[
                  "Platform teams running Kafka",
                  "SRE teams that want evidence-led incident investigation",
                  "Teams that require human approval for infrastructure changes",
                  "Teams using Confluent Cloud, our current development focus",
                ].map((item) => (
                  <div key={item} className="flex gap-3 text-sm leading-7 text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <footer className="relative z-10 border-t border-white/10 py-8">
        <Container>
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <LogoMark />
              <div>
                <div className="font-display font-extrabold text-white">Sariva</div>
                <div className="text-xs text-slate-500">AI-powered SRE for Kafka and streaming infrastructure</div>
              </div>
            </div>
            <div className="text-sm text-slate-500">© 2026 Sariva Inc. · Ontario, Canada</div>
          </div>
        </Container>
      </footer>
    </main>
  );
}
