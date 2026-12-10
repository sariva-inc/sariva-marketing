import { DemoLink } from "./demo-state";
import { Icon } from "./icons";
import { SUPPORT_MATRIX_URL } from "./site-header";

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

const path01 = ["Confluent Cloud", "AWS EC2 · Docker", "GitHub", "Terraform", "New Relic", "xMatters", "Microsoft Teams"];

/** Compact statement of the supported deployment path, with the detail on /integrations. */
export function SupportedTodaySection() {
  return (
    <section className="product-section supported-section" aria-labelledby="supported-title">
      <div className="wrap">
        <div className="supported-band">
          <div className="supported-copy">
            <div className="eyebrow">
              <i />
              Supported today
            </div>
            <h2 id="supported-title">
              Start where your stack already is. <span>Confluent Cloud first.</span>
            </h2>
            <p>
              Path 01 is supported in early access: Sariva runs in Docker on your AWS EC2 instance and connects to
              Confluent Cloud and the tools below. More paths, including Amazon EKS, are on the roadmap.
            </p>
            <div className="supported-links">
              <a className="text-link-rich" href="/integrations">
                Integrations &amp; support <Icon name="arrow" />
              </a>
              <a className="supported-matrix" href={SUPPORT_MATRIX_URL}>
                Support matrix <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <ul className="supported-tiles" aria-label="Path 01 components">
            {path01.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
