import type { ReactNode } from "react";
import { LogoMark } from "./_components/logo-mark";
import { SiteHeader } from "./_components/site-header";
import { WorkflowDiagram } from "./_components/workflow-diagram";

const DOCS_URL = "https://sariva.mintlify.app/";

const useCases = [
  {
    label: "Producer errors",
    title: "Producer write denied",
    question: "Why is checkout-producer failing to send?",
    signals: "Topic authorization errors. Producer configured for orders-v2; write access granted for orders.",
    finding: "The destination topic does not match the granted access. Check the configuration before widening permissions.",
  },
  {
    label: "Producer health",
    title: "Zero lag, no new data",
    question: "Why has inventory-events gone quiet?",
    signals: "Consumer lag 0. No incoming messages for 25 minutes. Producer service restarted.",
    finding: "Zero lag coincides with no incoming data, which points to the producer rather than the consumer.",
  },
  {
    label: "Recovery",
    title: "Has it actually recovered?",
    question: "Has orders-consumer recovered?",
    signals: "Lag back to baseline. Error rate down. Throughput near normal for 15 minutes.",
    finding: "Recovery evidence summarized, with what still needs watching before the incident is closed.",
  },
];

const controls = [
  {
    title: "Scoped, read-first access",
    body: "You choose which clusters, applications and runbooks Sariva can read. Investigation does not change anything.",
  },
  {
    title: "Changes arrive as pull requests",
    body: "Each proposed change includes its rationale, validation steps and rollback notes, for review in your existing process.",
  },
  {
    title: "People approve, your pipeline applies",
    body: "Sariva proposes. Your team decides. Approved changes go through the GitOps pipeline you already run.",
  },
  {
    title: "Merged is not the same as live",
    body: "Pull request, apply and live state are reported as separate facts, so a merged change is not mistaken for a completed one.",
  },
];

function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`} className="h2">
            {title}
          </h2>
          {intro && <p className="lede mt-4">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

function ExampleInvestigation() {
  const evidence = [
    ["Consumer lag", "Rising"],
    ["Input rate", "Up 3× vs. baseline"],
    ["Processing time per record", "Unchanged"],
  ];
  return (
    <figure className="panel" aria-label="Example investigation using illustrative data">
      <div className="panel-head">
        <span className="text-[13px] font-medium text-slate-300">Example investigation</span>
        <span className="tag">Illustrative data</span>
      </div>

      <div className="px-5 pt-5 sm:px-6">
        <p className="label">Question</p>
        <p className="mt-1.5 font-mono text-[13px] leading-6 text-cyan-200">Why is orders-consumer falling behind?</p>
      </div>

      <div className="px-5 pt-5 sm:px-6">
        <p className="label">Evidence checked</p>
        <dl className="evidence mt-2">
          {evidence.map(([k, v]) => (
            <div key={k} className="evidence-row">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="grid gap-5 px-5 py-5 sm:grid-cols-2 sm:px-6">
        <div>
          <p className="label">Assessment</p>
          <p className="mt-1.5 text-[14px] leading-6 text-slate-100">Evidence points to traffic growth, not slower processing.</p>
        </div>
        <div>
          <p className="label">Not yet confirmed</p>
          <p className="mt-1.5 text-[14px] leading-6 text-slate-300">Whether the higher input rate is expected and sustained.</p>
        </div>
      </div>

      <div className="panel-foot">
        <span className="text-[13px] text-slate-300">
          Next step: <span className="text-white">scaling change drafted as a pull request</span>
        </span>
        <span className="status-pending">Awaiting approval</span>
      </div>
    </figure>
  );
}

function ChangeStatus() {
  const rows: [string, string, "done" | "pending"][] = [
    ["Pull request", "Merged", "done"],
    ["Terraform apply", "Not yet run", "pending"],
    ["Live topic config", "Unchanged", "pending"],
  ];
  return (
    <figure className="panel" aria-label="Example change status using illustrative data">
      <div className="panel-head">
        <span className="text-[13px] font-medium text-slate-300">Example change status</span>
        <span className="tag">Illustrative data</span>
      </div>
      <div className="px-5 pt-5 sm:px-6">
        <p className="label">Question</p>
        <p className="mt-1.5 font-mono text-[13px] leading-6 text-cyan-200">Is the orders retention change live?</p>
      </div>
      <dl className="evidence mx-5 mt-4 sm:mx-6">
        {rows.map(([k, v, state]) => (
          <div key={k} className="evidence-row">
            <dt>{k}</dt>
            <dd className="flex items-center gap-2">
              <span className={`dot dot-${state}`} aria-hidden="true" />
              {v}
            </dd>
          </div>
        ))}
      </dl>
      <p className="px-5 py-5 text-[14px] leading-6 text-slate-200 sm:px-6">
        Not live yet. The pull request is merged, but the apply step is outstanding.
      </p>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="text-slate-200">
        <section id="top" className="hero" aria-labelledby="hero-title">
          <div className="container-x grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
            <div>
              <p className="eyebrow">For Kafka, platform and SRE teams</p>
              <h1 id="hero-title" className="h1">
                AI-powered SRE for Kafka and streaming infrastructure
              </h1>
              <p className="lede mt-5 max-w-[34rem]">
                Sariva investigates Kafka incidents from operational evidence, relates them to application health, and
                prepares GitOps changes that your team reviews and approves.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href="#contact" className="btn btn-primary">
                  Request early access
                </a>
                <a href="#how-it-works" className="text-link">
                  See how it works <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
            <ExampleInvestigation />
          </div>
        </section>

        <Section
          id="use-cases"
          eyebrow="Use cases"
          title="Answers for the Kafka questions that slow incidents down"
          intro="Ask in plain language. Sariva shows the signals it checked, what they point to, and what it could not confirm."
        >
          <div className="usecases mt-12">
            {useCases.map((item) => (
              <article key={item.title} className="usecase">
                <p className="label label-accent">{item.label}</p>
                <h3 className="mt-2 text-[17px] font-semibold leading-snug text-white">{item.title}</h3>
                <p className="mt-3 font-mono text-[13px] leading-6 text-cyan-200">{item.question}</p>
                <p className="label mt-5">Signals</p>
                <p className="mt-1.5 text-[14px] leading-6 text-slate-400">{item.signals}</p>
                <p className="label mt-4">What Sariva points to</p>
                <p className="mt-1.5 text-[14px] leading-6 text-slate-200">{item.finding}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-[13px] text-slate-400">Examples use illustrative data, not customer or production data.</p>
        </Section>

        <Section
          id="how-it-works"
          eyebrow="How Sariva works"
          title="Evidence on the read path. Approval on the change path."
          intro="Sariva reads operational signals to investigate. Any change it proposes goes to people first, then through your existing GitOps pipeline."
        >
          <div className="mt-12">
            <WorkflowDiagram />
          </div>
        </Section>

        <Section
          id="control"
          eyebrow="Human control"
          title="Your team stays in control of every change"
          intro="Sariva is designed around explicit scope, read-first investigation and human approval."
        >
          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
            <ul className="control-list">
              {controls.map((item) => (
                <li key={item.title}>
                  <h3 className="text-[16px] font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-7 text-slate-400">{item.body}</p>
                </li>
              ))}
            </ul>
            <ChangeStatus />
          </div>
        </Section>

        <section id="contact" className="cta" aria-labelledby="contact-title">
          <div className="container-x flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 id="contact-title" className="h2">
                Bring evidence-led operations to your Kafka platform
              </h2>
              <p className="lede mt-4">
                Request early access and tell us about your Kafka environment and what slows your incident response today.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href="mailto:hello@sariva.ai" className="btn btn-primary">
                Request early access
              </a>
              <a href={DOCS_URL} target="_blank" rel="noreferrer" className="text-link">
                Read the docs <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container-x flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <LogoMark size={28} />
            <span className="text-[15px] font-semibold text-white">Sariva</span>
            <span className="ml-2 hidden text-[13px] text-slate-400 lg:inline">
              AI-powered SRE for Kafka and streaming infrastructure
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-slate-400">
            <a href={DOCS_URL} target="_blank" rel="noreferrer" className="footer-link">
              Docs<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href="mailto:hello@sariva.ai" className="footer-link">
              hello@sariva.ai
            </a>
            <span>© 2026 Sariva Inc.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
