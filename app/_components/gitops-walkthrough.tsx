"use client";

import { useRef, type ReactNode } from "react";
import { useDemo } from "./demo-state";
import { Icon } from "./icons";

/**
 * Every value below is synthetic, for a local illustrative walkthrough only. PR numbers,
 * revisions and run IDs are invented so a reader can trace one change across stages; they are
 * not records from a real repository, pipeline or Kafka cluster.
 */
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
  /** Independent read used at Verify, naming the authorized source for this resource type. */
  read: string;
  /** System holding the record: Kafka (cluster metadata/ACLs) or Confluent Cloud (management/IAM API). */
  system: "Kafka" | "Confluent Cloud";
  /** Verify heading naming the record and its source. */
  verifyTitle: string;
  /** Verify comparison column: where the observed value comes from. */
  observedVia: string;
  /** Verify summary phrase: what was read, through which authorized source. */
  verifySource: string;
  /** What this record does not establish on its own. */
  caveat?: string;
  check: string;
  /** Example repository path: Sariva's Terraform scaffold or an adopted existing repository. */
  path: "scaffold" | "adopted";
  pr: string;
  /** Approved revision, or the proposed head revision when not approved. */
  rev: string;
  /** Synthetic apply run ID when the example has a matching apply record. */
  run?: string;
  /** Optional request facts replacing the default environment/resource/intent rows. */
  requestFacts?: [string, string][];
  /** Scaffold example that stops at a reviewable proposal. */
  proposalOnly?: boolean;
};

const REPO = { adopted: "example-org/kafka-platform", scaffold: "example-org/kafka-scaffold" };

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
    read: "Kafka topic metadata and configuration (authorized Kafka metadata read)",
    system: "Kafka",
    verifyTitle: "Read topic metadata from Kafka",
    observedVia: "Observed · Kafka topic metadata",
    verifySource: "Kafka topic metadata and configuration",
    check: "Check naming, environment, partition count and retention policy.",
    path: "adopted",
    pr: "#214",
    rev: "3f9c2a1",
    run: "apply-8841",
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
    desired: "retention = 14 days",
    observed: "retention = 14 days",
    read: "Kafka topic configuration · retention.ms (authorized Kafka metadata read)",
    system: "Kafka",
    verifyTitle: "Read the topic configuration from Kafka",
    observedVia: "Observed · Kafka topic configuration",
    verifySource: "Kafka topic configuration",
    check: "Review storage impact and retention policy. Reversing retention cannot restore expired records.",
    path: "adopted",
    pr: "#215",
    rev: "7b41e0d",
  },
  {
    label: "Service account",
    title: "Create an application service account",
    request: "Create orders-producer-sa for the orders application, which runs in the test environment.",
    resource: "orders-producer-sa",
    change: "Service account creation",
    config: "Organization-wide identity · no grants",
    before: "Account absent",
    diff: ["+ service_account: orders-producer-sa", "+ description: Orders producer identity"],
    desired: "Service account exists",
    observed: "Service account exists",
    read: "Organization service-account record via the authorized Confluent Cloud management (IAM) API",
    system: "Confluent Cloud",
    verifyTitle: "Read the service-account record from Confluent Cloud",
    observedVia: "Observed · Confluent Cloud IAM API",
    verifySource: "the organization service-account record through the authorized Confluent Cloud management (IAM) API",
    caveat:
      "The record shows the identity exists. It does not show any Kafka access; grants are checked separately.",
    check:
      "Confirm the application owner and identity. A service account is an organization-wide identity; creating it grants no Kafka access. Scope grants separately.",
    path: "adopted",
    pr: "#216",
    rev: "c08d5f2",
    run: "apply-8853",
    requestFacts: [
      ["Workload environment", "test"],
      ["Identity scope", "Organization-wide service account"],
      ["Grants", "None · added separately (ACL or RBAC)"],
    ],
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
    desired: "Kafka-scoped key for orders-producer-sa",
    observed: "Key metadata matches account and cluster",
    read: "API key management metadata via the authorized Confluent Cloud API · owner and scope, no secret values",
    system: "Confluent Cloud",
    verifyTitle: "Read API key metadata from Confluent Cloud",
    observedVia: "Observed · Confluent Cloud key metadata",
    verifySource:
      "the key's management metadata (owner, cluster scope; no secret values) through the authorized Confluent Cloud API",
    caveat:
      "Key metadata shows owner and scope only. It does not prove the application can produce; test data-plane access separately.",
    check:
      "Confirm the account, target cluster and key scope. Customer Terraform creates and stores the secret; never display key values.",
    path: "adopted",
    pr: "#217",
    rev: "91ae6b4",
    run: "apply-8860",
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
    read: "Topic ACL listing via an authorized Kafka ACL read",
    system: "Kafka",
    verifyTitle: "Read the topic ACL from Kafka",
    observedVia: "Observed · Kafka ACL read",
    verifySource: "the topic's ACLs through an authorized Kafka ACL read",
    check:
      "Confirm the real producer identity, intended destination and least-privilege scope. Avoid blanket grants.",
    path: "adopted",
    pr: "#218",
    rev: "5d2f7c9",
    run: "apply-8872",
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
    read: "Role-binding record via the authorized Confluent Cloud management (IAM) API",
    system: "Confluent Cloud",
    verifyTitle: "Read the role binding from Confluent Cloud",
    observedVia: "Observed · Confluent Cloud role bindings",
    verifySource: "the role-binding record through the authorized Confluent Cloud management (IAM) API",
    caveat:
      "The binding record shows the grant exists. It does not prove the consumer can read; test data-plane access separately.",
    check:
      "Confirm the cluster tier supports the role and the identity and group scope are correct. Basic clusters use ACLs for topic and group access.",
    path: "adopted",
    pr: "#219",
    rev: "e6a03b8",
    run: "apply-8879",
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
    observed: "Not checked",
    read: "Current cluster inventory · not checked",
    system: "Confluent Cloud",
    verifyTitle: "Proposal not applied",
    observedVia: "Observed · not checked",
    verifySource: "current cluster inventory",
    check:
      "Confirm the environment, cloud/region, tier and cost before review. Unknowns: region, networking and cost approval.",
    path: "scaffold",
    pr: "#41",
    rev: "b27d9e3",
    proposalOnly: true,
  },
];

const stageNav = [
  { name: "Request", hint: "Define the change" },
  { name: "Proposal", hint: "Inspect the Git diff" },
  { name: "Team review", hint: "Approval and merge" },
  { name: "Pipeline", hint: "Match the apply record" },
  { name: "Verify", hint: "Inspect observed state" },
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

type CompareState = "match" | "missing" | "unknown";
/** [field, left value, right value, state] */
type CompareRow = [string, string, string, CompareState];

const compareText: Record<CompareState, string> = { match: "Matches", missing: "Not found", unknown: "Unknown" };

/** Two-column evidence comparison, e.g. approved change vs. apply record. */
function Compare({ left, right, rows, caption }: { left: string; right: string; rows: CompareRow[]; caption: string }) {
  return (
    <div className="compare">
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Field</th>
            <th scope="col">{left}</th>
            <th scope="col">{right}</th>
            <th scope="col">
              <span className="sr-only">Comparison</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([field, a, b, state]) => (
            <tr key={field}>
              <th scope="row">{field}</th>
              <td data-label={left}>{a}</td>
              <td data-label={right} className={state === "match" ? undefined : "gap"}>
                {b}
              </td>
              <td>
                <span className={`cmp cmp-${state}`}>{compareText[state]}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function stagesFor(e: DeploymentExample): Stage[] {
  const ok = !!e.run;
  const po = !!e.proposalOnly;
  const repo = REPO[e.path];
  const pathLabel = e.path === "scaffold" ? "Sariva Terraform scaffold" : "Adopted repository";
  const prRef = `PR ${e.pr}`;
  return [
    {
      label: "Step 1 · Request",
      title: e.title,
      status: "Request captured",
      summary:
        "A natural-language request from your configured chat or API context. Check the intended resource, environment and repository before a change is prepared.",
      content: (
        <>
          <div className="request-box">
            <div className="mini-label">Example request</div>
            <p>“{e.request}”</p>
          </div>
          <Facts
            rows={
              e.requestFacts ?? [
                ["Environment", "test"],
                ["Resource", e.resource],
                ["Intent", e.change],
              ]
            }
          />
          <p className="code-note">
            Path: {pathLabel} · <span className="mono">{repo}</span>
          </p>
        </>
      ),
      nextTitle: "What to check",
      next: e.check,
    },
    {
      label: "Step 2 · Proposal",
      title: "Review the configuration diff",
      status: "Awaiting approval",
      summary: `Sariva opens ${prRef} with the proposed change. Nothing in ${e.system} changes at this stage.`,
      content: (
        <>
          <div className="code-window">
            <div className="code-top">
              <span>
                {repo} · {prRef}
              </span>
              <span>rev {e.rev}</span>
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
          <p className="code-note">Simplified example, not executable Terraform. PR and revision IDs are synthetic.</p>
          <Facts
            rows={[
              ["Target", `test · ${pathLabel.toLowerCase()}`],
              ["Requested change", e.config],
              ["Git state", `${prRef} open · rev ${e.rev}`],
            ]}
          />
        </>
      ),
      nextTitle: "Review before applying",
      next: e.check,
    },
    {
      label: "Step 3 · Team review",
      title: "Separate approval from execution",
      status: po ? `${prRef} awaits review` : `${prRef} merged`,
      summary: po
        ? "This scaffold proposal stops at a reviewable PR. It has not been approved, merged or applied."
        : `Your team approved rev ${e.rev} and merged ${prRef}. Merge records intent; it does not prove a change reached ${e.system}.`,
      content: (
        <Events
          rows={[
            ["Pull request", `${prRef} · ${repo}`, "Opened"],
            [
              "Team approval",
              po ? "No approval recorded" : `Approved at rev ${e.rev}`,
              po ? "Pending" : "Approved",
              po,
            ],
            ["Git merge", po ? "Awaiting team review" : `Merged rev ${e.rev} to main`, po ? "Pending" : "Merged", po],
            ["Pipeline apply", "Not established by the PR", "Unverified", true],
          ]}
        />
      ),
      nextTitle: "What merge does not prove",
      next: "Merge records repository intent. Look for a pipeline apply that matches this revision and environment before concluding a deployment occurred.",
    },
    {
      label: "Step 4 · Pipeline",
      title: ok ? "Match the apply record" : po ? "Not executed" : "No matching apply record",
      status: ok ? `Apply ${e.run} matches` : po ? "Proposal only" : "Apply unverified",
      summary: ok
        ? `Your CI reports run ${e.run}. Its repository, revision, environment and resource match the approved change.`
        : po
          ? "The proposal was never approved, so there is no plan or apply to compare."
          : `The pipeline exposes no apply record for rev ${e.rev}. Apply stays unverified: not assumed failed, not assumed done.`,
      content: (
        <Compare
          caption={`Approved change vs. apply record for ${e.resource} (synthetic)`}
          left={po ? "Proposed (not approved)" : `Approved · ${prRef}`}
          right={ok ? `Apply record · ${e.run}` : "Apply record"}
          rows={[
            ["Repository", repo, ok ? repo : "—", ok ? "match" : po ? "unknown" : "missing"],
            ["Revision", e.rev, ok ? e.rev : "—", ok ? "match" : po ? "unknown" : "missing"],
            ["Environment", "test", ok ? "test" : "—", ok ? "match" : po ? "unknown" : "missing"],
            ["Resource", e.resource, ok ? e.resource : "—", ok ? "match" : po ? "unknown" : "missing"],
            [
              "Outcome",
              po ? "Not approved" : "Merged",
              ok ? "Apply succeeded" : po ? "Not executed" : "No record",
              ok ? "match" : po ? "unknown" : "missing",
            ],
          ]}
        />
      ),
      nextTitle: "Next evidence",
      next: ok
        ? `The apply record says what the pipeline did, not what ${e.system} now holds. Inspect the resource independently.`
        : po
          ? "Unknowns remain: approval, region and networking choices, cost, plan output and any apply."
          : "If CI evidence is unavailable or not authorized, keep apply unverified. Inspect live state as a separate fact.",
    },
    {
      label: "Step 5 · Verify",
      title: e.verifyTitle,
      status: ok ? "Apply and observed state agree" : po ? "Not applied · inventory not checked" : "Live state observed · apply unverified",
      summary: ok
        ? `An independent read of ${e.verifySource} matches the requested state. Apply ${e.run} for rev ${e.rev} is a separate fact, and the two agree.`
        : po
          ? "No independent read was run: nothing was applied, so there is no observed state to compare. Inspecting the target environment would follow an approved apply."
          : `An independent read of the ${e.verifySource} shows the requested setting, but no matching apply record explains how or when it changed.`,
      content: (
        <>
          <Compare
            caption={`Requested vs. independently observed state for ${e.resource} (synthetic)`}
            left="Requested"
            right={e.observedVia}
            rows={[
              ["Resource", e.resource, po ? "Not checked" : e.resource, po ? "unknown" : "match"],
              ["State", e.desired, e.observed, po ? "unknown" : "match"],
            ]}
          />
          <Events
            rows={[
              ["Independent read", po ? e.read : `${e.read} · previously: ${e.before}`, po ? "Not run" : "Observed", po],
              [
                "Apply record",
                ok ? `${e.run} · rev ${e.rev} · test · succeeded` : po ? "No apply executed" : `None found for rev ${e.rev}`,
                ok ? "Matches" : "Unverified",
                !ok,
              ],
            ]}
          />
        </>
      ),
      nextTitle: "A grounded conclusion",
      next: ok
        ? `Matching apply evidence and the observed record support the change.${e.caveat ? ` ${e.caveat}` : ""} Application health is a separate check.`
        : po
          ? "This proposal was never applied. Current cluster inventory was not checked. Do not claim success."
          : "The setting is live, but do not attribute it to the PR without matching apply evidence.",
    },
  ];
}

export function GitOpsWalkthrough() {
  // Example and stage live in the shared demo state (mirrored in the URL fragment) so shared links and
  // contextual links elsewhere on the page can open a specific example at a specific stage.
  const { gitopsExample: exampleIndex, gitopsStep: step, setGitopsStep: setStep, selectGitopsExample } = useDemo();
  const nextRef = useRef<HTMLButtonElement>(null);
  const example = examples[exampleIndex];
  const stage = stagesFor(example)[step];

  const selectExample = selectGitopsExample;

  return (
    <div className="demo-shell" id="gitops-demo" tabIndex={-1} aria-label="GitOps deployment walkthrough">
      <div className="demo-top">
        <div className="demo-title">
          <Icon name="git" className="icon" /> <strong>From intent to infrastructure</strong>
        </div>
        <div className="example-tag">Illustrative example · synthetic data</div>
      </div>
      <div className="demo-selector-mobile">
        <label htmlFor="gitops-example-select">Explore a resource</label>
        <select
          id="gitops-example-select"
          value={exampleIndex}
          onChange={(event) => selectExample(Number(event.target.value))}
        >
          {examples.map((item, i) => (
            <option key={item.label} value={i}>
              {item.label}
            </option>
          ))}
        </select>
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
            <Icon name="shield" className="icon" /> Synthetic walkthrough. It does not connect to Git, Kafka or a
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
