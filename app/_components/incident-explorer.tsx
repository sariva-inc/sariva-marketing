"use client";

import { useDemo } from "./demo-state";
import { Icon } from "./icons";

/** Synthetic investigation examples; not live data or product screenshots. */
type Line = { label: string; color: string; values: number[] };
type Incident = {
  tab: string;
  question: string;
  label: string;
  metric: string;
  unit: string;
  max: number;
  ticks: number[];
  x: string[];
  lines: Line[];
  event?: { i: number; label: string };
  facts: [string, string][];
  title: string;
  summary: string;
  supports: string;
  unknown: string;
  next: string;
};

export const incidents: Incident[] = [
  {
    tab: "Consumer lag",
    question: "Why is orders-consumer falling behind?",
    label: "Comparable 5-minute window",
    metric: "Arrivals vs. processing",
    unit: "records / min",
    max: 1400,
    ticks: [0, 350, 700, 1050, 1400],
    x: ["10:00", "10:01", "10:02", "10:03", "10:04"],
    lines: [
      { label: "Incoming", color: "#77d9f2", values: [1200, 1200, 1200, 1200, 1200] },
      { label: "Processed", color: "#a3a8ff", values: [800, 800, 800, 800, 800] },
    ],
    facts: [
      ["Incoming rate", "1,200/min"],
      ["Processed rate", "800/min"],
      ["Backlog growth", "400/min"],
      ["Processing time", "Not established"],
    ],
    title: "Arrivals exceed processing.",
    summary: "The same-window counters show more records arriving than being processed.",
    supports:
      "The example backlog grows by 400 records per minute. Arrivals exceed processing capacity in this window.",
    unknown: "These counters alone do not tell us whether traffic increased, processing slowed, or both.",
    next: "Compare rates with an earlier healthy window, then inspect processing duration, consumer errors and rebalances.",
  },
  {
    tab: "Deserialization errors",
    question: "Why is payments-consumer failing to deserialize records?",
    label: "Example error timeline",
    metric: "Consumer deserialization failures",
    unit: "errors / min",
    max: 40,
    ticks: [0, 10, 20, 30, 40],
    x: ["10:00", "10:01", "10:02", "10:03", "10:04"],
    lines: [{ label: "Deserialization failures", color: "#f0b483", values: [0, 0, 17, 29, 32] }],
    event: { i: 2, label: "Producer deploy" },
    facts: [
      ["Failure start", "10:02"],
      ["Producer deploy", "10:02"],
      ["Offset progress", "Stopped in example"],
      ["Schema comparison", "Not yet checked"],
    ],
    title: "Failures coincide with a producer change.",
    summary: "The error onset and stopped progress are useful clues, not proof of the root cause.",
    supports: "Deserialization failures begin after the example producer deployment and offset progress stops.",
    unknown: "The exact failing record, schema ID and consumer compatibility have not been verified.",
    next: "Inspect the schema and serializer configuration for the failing records. Coordinate with the producer owner before skipping data or rolling back.",
  },
  {
    tab: "Recovery check",
    question: "Has orders-consumer actually recovered?",
    label: "Example post-change observation",
    metric: "Consumer backlog",
    unit: "records",
    max: 2000,
    ticks: [0, 500, 1000, 1500, 2000],
    x: ["10:00", "10:05", "10:10", "10:15", "10:20"],
    lines: [{ label: "Consumer lag", color: "#77d9f2", values: [1800, 900, 350, 100, 100] }],
    facts: [
      ["Lag", "Near baseline"],
      ["Error rate", "Down"],
      ["Throughput", "Near normal"],
      ["Observation", "15 min example"],
    ],
    title: "Several signals point toward recovery.",
    summary: "The example has improving lag, lower errors and sustained processing near its baseline.",
    supports: "Independent operational signals are consistent with recovery over the shown observation window.",
    unknown:
      "A longer observation or application-specific business check may still be needed. A merged fix alone is not recovery proof.",
    next: "Confirm expected processing and error behavior with the application owner before closing the incident.",
  },
];

const X = (i: number) => 61 + i * 88.5;

function IncidentChart({ incident }: { incident: Incident }) {
  const Y = (v: number) => 172 - (v / incident.max) * 140;
  const summary = `${incident.metric} (${incident.unit}), ${incident.x[0]} to ${incident.x[incident.x.length - 1]}: ${incident.lines
    .map((line) => `${line.label} ${line.values.join(", ")}`)
    .join("; ")}${incident.event ? `; ${incident.event.label} at ${incident.x[incident.event.i]}` : ""}. Synthetic data.`;

  return (
    <svg viewBox="0 0 440 210" role="img" aria-label={summary}>
      <rect x="60" y="28" width="357" height="144" rx="3" fill="#0d1c30" />
      {incident.ticks.map((tick) => (
        <g key={tick}>
          <path d={`M60 ${Y(tick)}H417`} stroke="#2c405c" strokeWidth="1" />
          <text x="53" y={Y(tick) + 4} fill="#a8bdd8" fontSize="13" textAnchor="end" fontFamily="monospace">
            {tick}
          </text>
        </g>
      ))}
      {incident.x.map((value, i) => (
        <text key={value} x={X(i)} y="190" textAnchor="middle" fontSize="13" fill="#a8bdd8" fontFamily="monospace">
          {value}
        </text>
      ))}
      {incident.event ? (
        <>
          <path
            d={`M${X(incident.event.i)} 26V172`}
            stroke="#a7b9d4"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <text x={X(incident.event.i)} y="18" fill="#b9cce6" fontSize="11" textAnchor="middle">
            {incident.event.label}
          </text>
        </>
      ) : null}
      {incident.lines.map((line) => (
        <g key={line.label}>
          <polyline
            points={line.values.map((v, i) => `${X(i)},${Y(v)}`).join(" ")}
            fill="none"
            stroke={line.color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {line.values.map((v, i) => (
            <circle key={i} cx={X(i)} cy={Y(v)} r="3.2" fill={line.color} />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function IncidentExplorer() {
  const { incident: index, setIncident } = useDemo();
  const incident = incidents[index];

  return (
    <div className="investigate-shell">
      <div className="investigate-head">
        <strong>
          <Icon name="pulse" className="icon" /> Evidence-led investigation
        </strong>
        <span className="example-tag">Illustrative scenarios</span>
      </div>
      <div className="incident-tabs" role="group" aria-label="Choose investigation">
        {incidents.map((item, i) => (
          <button key={item.tab} type="button" aria-pressed={i === index} onClick={() => setIncident(i)}>
            {item.tab}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {`${incident.tab} investigation: ${incident.title}`}
      </p>
      <div className="incident-layout">
        <div className="incident-signal">
          <div className="incident-question">{incident.question}</div>
          <div className="chart-frame">
            <div className="chart-top">
              <div>
                <span className="mini-label">{incident.label}</span>
                <h3>{incident.metric}</h3>
              </div>
              <span className="chart-unit">{incident.unit}</span>
            </div>
            <IncidentChart incident={incident} />
            <div className="chart-legend">
              {incident.lines.map((line) => (
                <span key={line.label}>
                  <i style={{ background: line.color }} />
                  {line.label}
                </span>
              ))}
            </div>
          </div>
          <div className="incident-evidence">
            {incident.facts.map(([key, value]) => (
              <div key={key}>
                <small>{key}</small>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>
        <div className="incident-answer">
          <div className="answer-kicker">
            <span className="dot-accent" /> Example assessment
          </div>
          <h3>{incident.title}</h3>
          <p>{incident.summary}</p>
          <div className="answer-detail">
            <h4>Evidence supports</h4>
            <p>{incident.supports}</p>
          </div>
          <div className="answer-detail uncertainty">
            <h4>Still unknown</h4>
            <p>{incident.unknown}</p>
          </div>
          <div className="answer-detail">
            <h4>Suggested next check</h4>
            <p>{incident.next}</p>
          </div>
          <div className="answer-disclaimer">Synthetic data. Not a live investigation or product screenshot.</div>
        </div>
      </div>
    </div>
  );
}
