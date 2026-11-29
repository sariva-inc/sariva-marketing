import { Activity, GitPullRequest, ScanSearch, UserCheck, type LucideIcon } from "lucide-react";

type Path = "read" | "change";

const steps: { n: string; group: string; title: string; Icon: LucideIcon; lines: string[] }[] = [
  {
    n: "01",
    group: "Signals",
    title: "Kafka and application signals",
    Icon: Activity,
    lines: ["Consumer groups and lag", "Topic metrics and metadata", "Application health"],
  },
  {
    n: "02",
    group: "Analysis",
    title: "Sariva investigates",
    Icon: ScanSearch,
    lines: ["Relates symptoms to evidence", "States what it could not confirm", "Drafts a change as a pull request"],
  },
  {
    n: "03",
    group: "Approval",
    title: "Your team reviews",
    Icon: UserCheck,
    lines: ["Reads evidence and rationale", "Checks validation and rollback", "Approves or rejects the change"],
  },
  {
    n: "04",
    group: "Delivery",
    title: "GitOps pipeline applies",
    Icon: GitPullRequest,
    lines: ["Applies the approved change", "Merge, apply and live state tracked separately"],
  },
];

const connectors: { label: string; path: Path }[] = [
  { label: "read-only", path: "read" },
  { label: "proposes", path: "change" },
  { label: "approves", path: "change" },
];

function Arrow({ path, direction }: { path: Path; direction: "right" | "down" }) {
  const horizontal = direction === "right";
  return (
    <svg
      className={`flow-arrow flow-${path}`}
      viewBox={horizontal ? "0 0 56 12" : "0 0 12 40"}
      width={horizontal ? 56 : 12}
      height={horizontal ? 12 : 40}
      aria-hidden="true"
    >
      {horizontal ? (
        <>
          <line x1="0" y1="6" x2="48" y2="6" />
          <path d="M47 1.5L54 6l-7 4.5z" />
        </>
      ) : (
        <>
          <line x1="6" y1="0" x2="6" y2="32" />
          <path d="M1.5 31L6 38l4.5-7z" />
        </>
      )}
    </svg>
  );
}

export function WorkflowDiagram() {
  return (
    <figure className="workflow" aria-labelledby="workflow-caption">
      <ol className="workflow-grid">
        {steps.map((step, index) => (
          <li key={step.n} className="contents">
            <div className={`workflow-node ${index === 1 ? "workflow-node-primary" : ""}`}>
              <div className="flex items-center justify-between">
                <span className="workflow-group">
                  {step.n} · {step.group}
                </span>
                <step.Icon className="workflow-icon" aria-hidden="true" strokeWidth={1.75} />
              </div>
              <h3 className="mt-3 text-[15px] font-semibold leading-snug text-white">{step.title}</h3>
              <ul className="mt-2.5 space-y-1 text-[13px] leading-5 text-slate-400">
                {step.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            {index < connectors.length && (
              <div className="workflow-connector" aria-hidden="true">
                <span className={`connector-label flow-text-${connectors[index].path}`}>{connectors[index].label}</span>
                <span className="hidden lg:block">
                  <Arrow path={connectors[index].path} direction="right" />
                </span>
                <span className="lg:hidden">
                  <Arrow path={connectors[index].path} direction="down" />
                </span>
              </div>
            )}
          </li>
        ))}
      </ol>

      <figcaption id="workflow-caption" className="workflow-caption">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="legend-item">
            <span className="legend-swatch flow-read" aria-hidden="true" />
            Read and investigate path
          </span>
          <span className="legend-item">
            <span className="legend-swatch flow-change" aria-hidden="true" />
            Human-approved change path
          </span>
        </div>
        <p>
          Example workflow. Confluent Cloud is the example signal source we demonstrate today; other Kafka platforms are
          not listed as supported.
        </p>
      </figcaption>
    </figure>
  );
}
