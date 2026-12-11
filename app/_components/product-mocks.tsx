import { Icon } from "./icons";

/*
 * Product-surface mockups for the platform page heroes. Sariva works through your Git host and your team chat,
 * so these show those surfaces rather than an invented dashboard. Every value is synthetic and matches the
 * examples used elsewhere on the site (GitOps walkthrough "Create topic", incident explorer "Consumer lag").
 */

const PR_DIFF = [
  { sign: "+", text: "topic: orders.events.v1" },
  { sign: "+", text: "partitions: 3" },
  { sign: "+", text: "retention_ms: 604800000", note: "7 days" },
];

const PR_STEPS: { label: string; detail: string; state: "is-now" | "is-next" }[] = [
  { label: "Team review", detail: "Awaiting your approval", state: "is-now" },
  { label: "Merge", detail: "Your team", state: "is-next" },
  { label: "Apply", detail: "Your CI, your credentials", state: "is-next" },
  { label: "Verify", detail: "Sariva reads live state", state: "is-next" },
];

/** A Sariva-opened pull request in the customer's repository, before review. */
export function PullRequestMock() {
  return (
    <figure className="mock-stage" aria-labelledby="pr-mock-caption">
      <figcaption id="pr-mock-caption" className="sr-only">
        Illustrative example with synthetic data: Sariva has opened pull request 214 in example-org/kafka-platform to
        create topic orders.events.v1 in test with 3 partitions and 7-day retention. It awaits your team&apos;s review;
        after merge your CI applies it and Sariva reads live state.
      </figcaption>
      <div className="mock-window" aria-hidden="true">
        <div className="mock-bar">
          <span className="mock-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mock-path">example-org/kafka-platform</span>
        </div>
        <div className="mock-body">
          <div className="pr-head mk-step" style={{ animationDelay: ".1s" }}>
            <span className="pr-state">
              <Icon name="git" /> Open
            </span>
            <div>
              <strong>Create topic orders.events.v1 in test</strong>
              <small>#214 · opened by Sariva from a chat request</small>
            </div>
          </div>
          <blockquote className="pr-request mk-step" style={{ animationDelay: ".35s" }}>
            <span>Request</span>
            “Create orders.events.v1 in the test environment with 3 partitions and 7-day retention.”
          </blockquote>
          <div className="pr-diff">
            <div className="pr-diff-top mk-step" style={{ animationDelay: ".6s" }}>
              <span>Proposed change</span>
              <span>+3 lines</span>
            </div>
            {PR_DIFF.map((line, i) => (
              <div key={line.text} className="pr-line mk-step" style={{ animationDelay: `${0.8 + i * 0.22}s` }}>
                <b>{line.sign}</b>
                <code>{line.text}</code>
                {line.note ? <em>{line.note}</em> : null}
              </div>
            ))}
          </div>
          <ol className="pr-steps">
            {PR_STEPS.map((step, i) => (
              <li key={step.label} className={`mk-step ${step.state}`} style={{ animationDelay: `${1.6 + i * 0.15}s` }}>
                <i />
                <strong>{step.label}</strong>
                <small>{step.detail}</small>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="mock-float mk-step" style={{ animationDelay: "2.4s" }}>
        <Icon name="shield" />
        <span>
          Nothing changes in Kafka until your team merges <em>and your CI applies.</em>
        </span>
      </div>
      <p className="mock-note">Illustrative example · synthetic data</p>
    </figure>
  );
}

const EVIDENCE = [
  { label: "Incoming", value: "1,200/min" },
  { label: "Processed", value: "800/min" },
  { label: "Backlog", value: "+400/min", warn: true },
];

/** A question in team chat and Sariva's evidence-led answer. */
export function ChatInvestigationMock() {
  return (
    <figure className="mock-stage" aria-labelledby="chat-mock-caption">
      <figcaption id="chat-mock-caption" className="sr-only">
        Illustrative example with synthetic data: in team chat, an on-call engineer asks why orders-consumer is falling
        behind. Sariva answers that the backlog grows because arrivals exceed processing: 1,200 records per minute in,
        800 processed, backlog up 400 per minute. Still unknown: whether traffic rose, processing slowed or consumers
        were unavailable. Next check: compare with an earlier healthy window, then inspect consumer errors and
        rebalances.
      </figcaption>
      <div className="mock-window" aria-hidden="true">
        <div className="mock-bar">
          <span className="mock-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mock-path">Team chat · on-call</span>
        </div>
        <div className="mock-body chat-body">
          <div className="chat-msg mk-step" style={{ animationDelay: ".15s" }}>
            <span className="chat-avatar person">OC</span>
            <div>
              <div className="chat-meta">
                <strong>On-call engineer</strong> 10:05
              </div>
              <p>Why is orders-consumer falling behind?</p>
            </div>
          </div>
          <div className="chat-typing" aria-hidden="true">
            <span className="chat-avatar bot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sariva-mark.svg" alt="" />
            </span>
            <span className="chat-dots">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="chat-msg chat-answer mk-step" style={{ animationDelay: "1.5s" }}>
            <span className="chat-avatar bot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sariva-mark.svg" alt="" />
            </span>
            <div>
              <div className="chat-meta">
                <strong>Sariva</strong> 10:05
              </div>
              <div className="chat-card">
                <span className="chat-kicker">Assessment · 10:00–10:04</span>
                <strong className="chat-title">Backlog grows because arrivals exceed processing.</strong>
                <div className="chat-stats">
                  {EVIDENCE.map((item, i) => (
                    <span key={item.label} className={`mk-step${item.warn ? " warn" : ""}`} style={{ animationDelay: `${1.8 + i * 0.15}s` }}>
                      <small>{item.label}</small>
                      {item.value}
                    </span>
                  ))}
                </div>
                <dl>
                  <div className="mk-step" style={{ animationDelay: "2.3s" }}>
                    <dt className="unknown">Still unknown</dt>
                    <dd>Whether traffic rose, processing slowed or consumers were unavailable.</dd>
                  </div>
                  <div className="mk-step" style={{ animationDelay: "2.5s" }}>
                    <dt>Next check</dt>
                    <dd>Compare with an earlier healthy window, then inspect consumer errors and rebalances.</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mock-float mk-step" style={{ animationDelay: "2.9s" }}>
        <Icon name="inspect" />
        <span>
          Read-only: offsets, lag and metrics <em>you authorize.</em>
        </span>
      </div>
      <p className="mock-note">Illustrative example · synthetic data</p>
    </figure>
  );
}
