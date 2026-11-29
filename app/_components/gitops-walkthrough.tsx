"use client";

import { useRef, useState, type ReactNode } from "react";
import { Icon } from "./icons";

/** Every value below is synthetic, for a local illustrative walkthrough only. */
type DeploymentExample = {
  label: string;
  title: string;
  request: string;
  resource: string;
  change: string;
  config: string;
  before: string;
  diff: string[];
  desired: string;
  observed: string;
  read: string;
  check: string;
  /** Whether the fictional example has matching apply evidence. */
  matched: boolean;
  /** Scaffold example that stops at a reviewable proposal. */
  proposalOnly?: boolean;
};

const examples: DeploymentExample[] = [
  {
    label: "Create topic",
    title: "Create orders.events.v1",
    request: "Create orders.events.v1 in the test environment with 3 partitions and 7-day retention.",
    resource: "orders.events.v1",
    change: "Topic creation",
    config: "3 partitions · 7 days",
    before: "Topic absent",
    diff: ["+ topic: orders.events.v1", "+ partitions: 3", "+ retention_ms: 604800000"],
    desired: "Topic present · 3 partitions · 7 days",
    observed: "Topic present · 3 partitions · 7 days",
    read: "Kafka topic metadata and configuration",
    check: "Check naming, environment, partition count and retention policy.",
    matched: true,
  },
  {
    label: "Change retention",
    title: "Change orders retention",
    request: "Increase orders.events.v1 retention from 7 days to 14 days in test.",
    resource: "orders.events.v1",
    change: "Retention update",
    config: "7 → 14 days",
    before: "7 days",
    diff: ["  topic: orders.events.v1", "- retention_ms: 604800000", "+ retention_ms: 1209600000"],
    desired: "14 days",
    observed: "14 days",
    read: "Kafka topic retention setting",
    check: "Review storage impact and retention policy. Reversing retention cannot restore expired records.",
    matched: false,
  },
  {
    label: "Service account",
    title: "Create an application service account",
    request: "Create orders-producer-sa for the orders application in the test environment.",
    resource: "orders-producer-sa",
    change: "Service account creation",
    config: "Application identity",
    before: "Account absent",
    diff: ["+ service_account: orders-producer-sa", "+ description: Orders producer identity"],
    desired: "Service account exists",
    observed: "Service account exists",
    read: "Service account metadata",
    check: "Confirm the application owner and identity. Creating an account does not itself grant Kafka access.",
    matched: true,
  },
  {
    label: "Kafka API key",
    title: "Prepare a Kafka API key",
    request: "Create a Kafka-scoped API key for orders-producer-sa on the test Kafka cluster.",
    resource: "orders-producer-sa / Kafka key",
    change: "API key entry",
    config: "Kafka scope · existing account",
    before: "Key entry absent",
    diff: ["+ api_key: orders-producer-test", "+ owner: orders-producer-sa", "+ scope: kafka", "+ cluster: test-kafka"],
    desired: "Kafka-scoped key associated with account",
    observed: "Key metadata matches account and cluster",
    read: "Authorized API key metadata (no secret)",
    check:
      "Confirm the account, target cluster and key scope. Customer Terraform creates and stores the secret; never display key values.",
    matched: true,
  },
  {
    label: "Topic ACL",
    title: "Grant topic WRITE access",
    request: "Allow orders-producer-sa to write only to orders.events.v1 in test.",
    resource: "orders.events.v1 / ACL",
    change: "Topic WRITE ACL",
    config: "Literal topic · WRITE · ALLOW",
    before: "Matching WRITE grant absent",
    diff: [
      "+ principal: orders-producer-sa",
      "+ resource_type: TOPIC",
      "+ resource_name: orders.events.v1",
      "+ pattern: LITERAL",
      "+ operation: WRITE",
      "+ permission: ALLOW",
    ],
    desired: "Exact topic WRITE ACL",
    observed: "Matching ACL present",
    read: "Authorized Kafka ACL read",
    check:
      "Confirm the real producer identity, intended destination and least-privilege scope. Avoid blanket grants.",
    matched: true,
  },
  {
    label: "RBAC binding",
    title: "Grant consumer-group access",
    request:
      "Grant DeveloperRead to orders-consumer-sa for the orders-consumer group on the appropriate test cluster.",
    resource: "orders-consumer / role binding",
    change: "RBAC role binding",
    config: "DeveloperRead · consumer-group scope",
    before: "Matching binding absent",
    diff: ["+ principal: orders-consumer-sa", "+ role: DeveloperRead", "+ scope: consumer-group/orders-consumer"],
    desired: "Scoped DeveloperRead binding",
    observed: "Matching role binding present",
    read: "Authorized role-binding metadata",
    check:
      "Confirm the cluster tier supports the role and the identity and group scope are correct. Basic clusters use ACLs for topic and group access.",
    matched: true,
  },
  {
    label: "New cluster",
    title: "Plan a new Standard Kafka cluster",
    request: "Add a Standard Kafka cluster named analytics-test to the test environment using the Terraform scaffold.",
    resource: "analytics-test",
    change: "Scaffold cluster addition",
    config: "Standard cluster · test environment",
    before: "Cluster not declared",
    diff: ["+ environment: test", "+ cluster: analytics-test", "+ type: STANDARD"],
    desired: "Standard Kafka cluster in test",
    observed: "Live state not established",
    read: "Cluster inventory would be checked after apply",
    check: "Confirm the scaffold, environment, cloud/region, tier and cost before opening a reviewable change.",
    matched: false,
    proposalOnly: true,
  },
];

const stageNav = [
  { name: "Request", hint: "Define the change" },
  { name: "Proposal", hint: "Inspect the Git diff" },
  { name: "Team review", hint: "Approval and merge" },
  { name: "Pipeline", hint: "Check apply evidence" },
  { name: "Verify", hint: "Inspect live Kafka state" },
];

const nextLabels = [
  "View proposed change",
  "View team review",
  "Check pipeline evidence",
  "Inspect live state",
  "Restart example",
];

type Stage = {
  label: string;
  title: string;
  status: string;
  summary: string;
  content: ReactNode;
  nextTitle: string;
  next: string;
};

function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <div className="fact-grid">
      {rows.map(([key, value]) => (
        <div key={key}>
          <small>{key}</small>
          <strong>{value}</strong>
        </div>
      ))}
    </div>
  );
}

/** [title, detail, status, pending?] */
type EventRow = [string, string, string, boolean?];

function Events({ rows }: { rows: EventRow[] }) {
  return (
    <div className="event-list">
      {rows.map(([title, detail, status, pending]) => (
        <div className="event-row" key={title}>
          <div>
            <strong>{title}</strong>
            <p>{detail}</p>
          </div>
          <span className={pending ? "event-status pending" : "event-status"}>{status}</span>
        </div>
      ))}
    </div>
  );
}

function stagesFor(e: DeploymentExample): Stage[] {
  const ok = e.matched;
  const po = !!e.proposalOnly;
  return [
    {
      label: "01 / Infrastructure request",
      title: e.title,
      status: "Request captured",
      summary:
        "Check the intended resource, environment and repository context before preparing a reviewable change.",
      content: (
        <>
          <div className="request-box">
            <div className="mini-label">Example request</div>
            <p>“{e.request}”</p>
          </div>
          <Facts
            rows={[
              ["Environment", "Test"],
              ["Resource", e.resource],
              ["Intent", e.change],
            ]}
          />
        </>
      ),
      nextTitle: "What to check",
      next: e.check,
    },
    {
      label: "02 / Proposed change",
      title: "Review the configuration diff",
      status: "Awaiting approval",
      summary: "Inspect the proposed change to infrastructure configuration. This is not a live update.",
      content: (
        <>
          <div className="code-window">
            <div className="code-top">
              <span>Example Git diff</span>
              <span>Configuration</span>
            </div>
            <pre aria-label={`Example Git diff for ${e.resource}`}>
              {e.diff.map((line, i) => (
                <span key={line} className={line[0] === "+" ? "plus" : line[0] === "-" ? "minus" : "context"}>
                  {line}
                  {i < e.diff.length - 1 ? "\n" : null}
                </span>
              ))}
            </pre>
          </div>
          <p className="code-note">
            Simplified illustrative configuration; not executable Terraform or an actual product response.
          </p>
          <Facts
            rows={[
              ["Target", "Test"],
              ["Requested change", e.config],
              ["Git state", "Proposed, not merged"],
            ]}
          />
        </>
      ),
      nextTitle: "Review before applying",
      next: e.check,
    },
    {
      label: "03 / Human review",
      title: "Separate approval from execution",
      status: po ? "Example PR awaits review" : "Example PR merged",
      summary: po
        ? "This fictional scaffold example stops at a reviewable PR. There is no established merge or deployment."
        : "In this fictional example, the proposal was approved, the PR was opened and the team merged it. Merge alone does not prove an infrastructure change.",
      content: (
        <Events
          rows={[
            ["Proposed Git change", `${e.change} · ${e.resource}`, "Prepared"],
            ["Approval to open PR", "Example authorization recorded", "Authorized"],
            ["Git merge", po ? "Awaiting team review" : "Merged in example repository", po ? "Pending" : "Merged", po],
            ["Pipeline execution", "No apply established by the PR", "Unverified", true],
          ]}
        />
      ),
      nextTitle: "What merge does not prove",
      next: "Review and merge record repository intent. Check a matching successful pipeline apply before concluding deployment occurred.",
    },
    {
      label: "04 / Pipeline evidence",
      title: ok ? "Inspect the apply record" : po ? "Deployment evidence unavailable" : "A green plan is not an apply",
      status: ok ? "Example apply recorded" : "Apply unverified",
      summary: ok
        ? "In this fictional walkthrough, the pipeline reports a successful apply matching the approved repository, revision and environment. Resource state still needs an independent check."
        : po
          ? "The scaffold example has only a proposed PR. No matching apply record is established."
          : "This fictional example has a successful plan after merge, but no matching apply record.",
      content: (
        <Events
          rows={[
            ["Git PR", po ? "Awaiting review" : "Example PR merged", po ? "Pending" : "Merged", po],
            [
              "Terraform plan",
              po ? "No plan result established" : "Synthetic plan reports intended changes",
              po ? "Unverified" : "Plan passed",
              po,
            ],
            [
              "Terraform apply",
              ok ? "Example successful apply matches approved revision and environment" : "No matching apply evidence available",
              ok ? "Apply recorded" : "Unverified",
              !ok,
            ],
            ["Resource state", "Independent check required", "Unknown", true],
          ]}
        />
      ),
      nextTitle: "Next evidence",
      next: "Check the apply record for the exact repository, revision and environment, then inspect the resource independently. If CI access is unavailable, keep apply status unverified.",
    },
    {
      label: "05 / Independent verification",
      title: "Inspect the target resource",
      status: ok ? "Example live state matches" : po ? "Live state unverified" : "Live state observed · apply unverified",
      summary: ok
        ? "In this fictional example, an independent resource check matches the requested configuration. Apply evidence and observed state are separate facts."
        : po
          ? "The scaffold proposal alone establishes no live resource. The next check would inspect the actual target environment."
          : "The fictional live-state check shows the requested setting. It does not establish how or when the change was applied.",
      content: (
        <>
          <Facts
            rows={[
              ["Previously observed", e.before],
              ["Requested state", e.desired],
              ["Example observed state", e.observed],
            ]}
          />
          <Events
            rows={[
              ["Independent evidence", e.read, po ? "Unverified" : "Matches intent", po],
              [
                "Apply record",
                ok ? "Matching example apply record available" : "No matching pipeline apply evidence",
                ok ? "Apply recorded" : "Unverified",
                !ok,
              ],
            ]}
          />
        </>
      ),
      nextTitle: "A grounded conclusion",
      next: ok
        ? "In this simulated example, matching apply evidence and observed resource state support the change. Application health is a separate check."
        : po
          ? "No deployment or live resource has been established in this example. Do not claim success."
          : "The requested setting is present in this example; apply is still unverified. Do not attribute the live state to the PR without matching evidence.",
    },
  ];
}

export function GitOpsWalkthrough() {
  const [exampleIndex, setExampleIndex] = useState(0);
  const [step, setStep] = useState(0);
  const nextRef = useRef<HTMLButtonElement>(null);
  const example = examples[exampleIndex];
  const stage = stagesFor(example)[step];

  const selectExample = (index: number) => {
    setExampleIndex(index);
    setStep(0);
  };

  return (
    <div className="demo-shell" id="gitops-demo">
      <div className="demo-top">
        <div className="demo-title">
          <Icon name="git" className="icon" /> <strong>From intent to infrastructure</strong>
        </div>
        <div className="example-tag">Interactive example · synthetic data</div>
      </div>
      <div className="demo-selector" role="group" aria-label="Choose deployment example">
        <span>Explore a resource</span>
        {examples.map((item, i) => (
          <button
            key={item.label}
            type="button"
            className="choice"
            aria-pressed={i === exampleIndex}
            onClick={() => selectExample(i)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="deploy-layout">
        <div className="deploy-nav" role="group" aria-label="Explore deployment stages">
          {stageNav.map((item, i) => (
            <button
              key={item.name}
              type="button"
              className="deploy-step"
              aria-pressed={i === step}
              aria-controls="gitops-stage"
              onClick={() => setStep(i)}
            >
              <span className="step-no">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <strong>{item.name}</strong>
                <small>{item.hint}</small>
              </span>
              <span className="step-arr" aria-hidden="true">
                ›
              </span>
            </button>
          ))}
          <p className="demo-side-note">
            <Icon name="shield" className="icon" /> This walkthrough does not connect to Git, Kafka or a deployment
            pipeline.
          </p>
        </div>
        <div className="deploy-main" id="gitops-stage">
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {`${example.label} example, step ${step + 1} of 5, ${stageNav[step].name}: ${stage.title}. Status: ${stage.status}.`}
          </p>
          <div className="deploy-main-top">
            <div>
              <div className="mini-label">{stage.label}</div>
              <h3>{stage.title}</h3>
            </div>
            <span className="state-tag">{stage.status}</span>
          </div>
          <p className="demo-summary">{stage.summary}</p>
          <div className="d-content">{stage.content}</div>
          <div className="demo-takeaway">
            <Icon name="inspect" className="icon" />
            <div>
              <strong>{stage.nextTitle}</strong>
              <p>{stage.next}</p>
            </div>
          </div>
          <div className="demo-actions">
            <button
              type="button"
              className="text-action"
              disabled={step === 0}
              onClick={() => {
                const target = Math.max(0, step - 1);
                setStep(target);
                // The Previous button disables itself on step 1; keep keyboard focus in the control row.
                if (target === 0) nextRef.current?.focus();
              }}
            >
              ← Previous
            </button>
            <span className="mini-label" aria-hidden="true">
              Step {step + 1} of 5
            </span>
            <button ref={nextRef} type="button" className="cta" onClick={() => setStep((value) => (value + 1) % 5)}>
              {nextLabels[step]} <Icon name="arrow" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
