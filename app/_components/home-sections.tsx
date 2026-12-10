import { DemoLink } from "./demo-state";
import { Icon } from "./icons";

const pains = [
  {
    question: "More traffic, or a slow consumer?",
    body: "Rising lag alone can’t tell you. Input rate, consumer-group membership and recent changes need to be read side by side.",
  },
  {
    question: "A change, a permission or the app?",
    body: "A failed write can be a wrong destination or a missing ACL. Guessing tends to end in wider permissions than anyone needed.",
  },
  {
    question: "Is it really fixed?",
    body: "A merged pull request or a falling graph is not proof. Recovery should be checked against a comparable baseline.",
  },
];

/** Problem statement next to the development demo video. */
export function ProblemSection() {
  return (
    <section className="product-section problem-section" id="see-it" aria-labelledby="problem-title">
      <div className="wrap problem-grid">
        <div className="problem-copy">
          <div className="eyebrow">
            <i />
            Why Sariva
          </div>
          <h2 id="problem-title">
            The alert says what. <span>Not why.</span>
          </h2>
          <p className="problem-lede">
            When Kafka lag climbs in the middle of the night, the on-call engineer has to rebuild the story from Kafka
            metrics, consumer groups, application logs and recent changes, each in a different tool.
          </p>
          <ol className="pain-list">
            {pains.map((pain, index) => (
              <li key={pain.question}>
                <span className="pain-num" aria-hidden="true">
                  0{index + 1}
                </span>
                <div>
                  <h3>{pain.question}</h3>
                  <p>{pain.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="problem-answer">
            Sariva reads the evidence you authorize, explains what it supports and what is still unknown, and proposes
            the next check. Your team decides what happens next.
          </p>
        </div>
        <figure className="demo-video">
          <video
            controls
            muted
            playsInline
            preload="none"
            poster="/media/sariva-demo-order-recovery-poster.jpg"
            width={720}
            height={900}
            aria-describedby="demo-video-caption"
          >
            <source src="/media/sariva-demo-order-recovery.mp4" type="video/mp4" />
          </video>
          <figcaption id="demo-video-caption">
            <span className="demo-video-label">Development demo · synthetic data</span>
            <span>
              A consumer-lag incident from page to recovery check, in 35 seconds. No sound. Names and numbers are
              fictional.
            </span>
            <DemoLink className="demo-video-link" target={{ kind: "incident", index: 0 }}>
              Explore a consumer-lag investigation yourself <span aria-hidden="true">→</span>
            </DemoLink>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

const stack = [
  "Confluent Cloud",
  "GitHub",
  "Terraform",
  "New Relic",
  "Amazon CloudWatch Logs Insights",
  "Microsoft Teams",
  "Slack",
  "xMatters",
  "PagerDuty",
];

/** Compact list of the tools Sariva works with, with the detail on /integrations. */
export function SupportedTodaySection() {
  return (
    <section className="product-section supported-section" aria-labelledby="supported-title">
      <div className="wrap">
        <div className="supported-band">
          <div className="supported-copy">
            <div className="eyebrow">
              <i />
              Integrations
            </div>
            <h2 id="supported-title">
              Works with the tools <span>your teams already use.</span>
            </h2>
            <p>
              Sariva connects to your Kafka platform and the Git, observability, chat and paging tools around it, so
              investigations and changes stay in your existing workflow.
            </p>
            <div className="supported-links">
              <a className="text-link-rich" href="/integrations">
                See all integrations <Icon name="arrow" />
              </a>
            </div>
          </div>
          <ul className="supported-tiles" aria-label="Integrations">
            {stack.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
