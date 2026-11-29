import { ArrowRight, GitPullRequestArrow, ScanSearch } from "lucide-react";
import { HeroFlow } from "./_components/hero-flow";
import { SiteHeader } from "./_components/site-header";
import { LifecycleDiagram } from "./_components/workflow-diagram";

const DOCS_URL = "https://sariva.mintlify.app/";

const capabilities = [
  {
    index: "01 / Infrastructure lifecycle",
    title: "GitOps deployment",
    body: "Turn infrastructure intent into a reviewable Git change. Keep approval and deployment in your existing workflow.",
    icon: GitPullRequestArrow,
  },
  {
    index: "02 / Operational intelligence",
    title: "Investigate with evidence",
    body: "Understand application and Kafka health using authorized signals, configuration and contextual evidence.",
    icon: ScanSearch,
  },
];

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="text-slate-200">
        <section id="top" className="ac-hero" aria-labelledby="hero-title">
          <div className="ac-wrap">
            <p className="ac-eyebrow">
              <span className="ac-eyebrow-dot" aria-hidden="true" />
              Kafka operations · GitOps deployment
            </p>
            <div className="ac-hero-split">
              <h1 id="hero-title" className="ac-h1">
                AI-powered SRE for Kafka and streaming <span className="ac-h1-accent">infrastructure.</span>
              </h1>
              <div className="ac-hero-side">
                <p className="ac-hero-lede">
                  Deploy Kafka infrastructure through GitOps, investigate incidents and understand application health —
                  with your team in control.
                </p>
                <a href="mailto:hello@sariva.ai" className="ac-cta">
                  Request early access
                  <ArrowRight aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Anchor alias kept for earlier links to the replaced use-cases section. */}
            <span id="use-cases" className="lc-anchor" aria-hidden="true" />
            <HeroFlow />

            <div className="ac-capabilities">
              {capabilities.map((item) => (
                <article key={item.index} className="ac-capability">
                  <item.icon className="ac-capability-icon" aria-hidden="true" />
                  <p className="ac-mono ac-capability-index">{item.index}</p>
                  <h2 className="ac-capability-title">{item.title}</h2>
                  <p className="ac-capability-body">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="lc-section" aria-labelledby="how-it-works-title">
          {/* Anchor alias kept for earlier links to the replaced human-control section. */}
          <span id="control" className="lc-anchor" aria-hidden="true" />
          <div className="ac-wrap">
            <LifecycleDiagram />
          </div>
        </section>

        <section id="contact" className="ft-cta" aria-labelledby="contact-title">
          <div className="ac-wrap ft-cta-row">
            <div>
              <h2 id="contact-title" className="ft-cta-title">
                Deploy and operate Kafka with confidence.
              </h2>
              <p className="ft-cta-sub">AI-powered SRE and infrastructure lifecycle management.</p>
            </div>
            <a href="mailto:hello@sariva.ai" className="ac-cta ft-cta-button">
              Request early access
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer className="ft-footer">
        <div className="ac-wrap ft-footer-row">
          <a href="#top" className="ft-brand" aria-label="Sariva home">
            {/* Existing /sariva-mark.svg, unmodified. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sariva-mark.svg" alt="" className="ft-brand-mark" />
            <span className="ft-brand-word" aria-hidden="true">
              sariva
            </span>
          </a>
          <div className="ft-links">
            <a href={DOCS_URL} target="_blank" rel="noreferrer" className="ft-link">
              Docs<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href="mailto:hello@sariva.ai" className="ft-link">
              hello@sariva.ai
            </a>
            <span>© 2026 Sariva Inc.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
