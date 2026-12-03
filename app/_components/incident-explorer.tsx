"use client";

import { useDemo } from "./demo-state";
import { Icon } from "./icons";

/** Synthetic investigation examples; not live data or product screenshots. */
type Line = { label: string; color: string; values: number[] };
type Series = {
  metric: string;
  unit: string;
  max: number;
  ticks: number[];
  lines: Line[];
  event?: { i: number; label: string };
  baseline?: { value: number; label: string };
  /** Shorter secondary chart (e.g. backlog under rates). */
  small?: boolean;
};
type Incident = {
  tab: string;
  question: string;
  window: string;
  x: string[];
  charts: Series[];
  facts?: [string, string][];
  table?: { caption: string; cols: string[]; rows: string[][] };
  /** Short, phone-first reading of the selected example, derived from its own data. */
  takeaway: (incident: Incident) => string;
  title: string;
  summary: string;
  supports: string;
  unknown: string;
  next: string;
};

const fmt = (v: number) => v.toLocaleString("en-US");

export const incidents: Incident[] = [
  {
    tab: "Consumer lag",
    question: "Why is orders-consumer falling behind?",
    window: "Five samples · 10:00–10:04 (4 elapsed minutes)",
    x: ["10:00", "10:01", "10:02", "10:03", "10:04"],
    charts: [
      {
        metric: "Arrivals vs. processing",
        unit: "records / min",
        max: 1400,
        ticks: [0, 350, 700, 1050, 1400],
        lines: [
          { label: "Incoming", color: "#77d9f2", values: [1200, 1200, 1200, 1200, 1200] },
          { label: "Processed", color: "#a3a8ff", values: [800, 800, 800, 800, 800] },
        ],
      },
      {
        metric: "Consumer backlog",
        unit: "records",
        max: 4000,
        ticks: [0, 1000, 2000, 3000, 4000],
        lines: [{ label: "Backlog (lag)", color: "#f0b483", values: [2000, 2400, 2800, 3200, 3600] }],
        small: true,
      },
    ],
    facts: [
      ["Incoming rate", "1,200 records/min"],
      ["Processed rate", "800 records/min"],
      ["Backlog", "2,000 → 3,600 records (+400/min)"],
      ["Earlier healthy window", "Not available"],
    ],
    takeaway: (inc) => {
      const [incoming, processed] = inc.charts[0].lines.map((line) => line.values[0]);
      return `${fmt(incoming)} records arrive per minute but only ${fmt(processed)} are processed, so the backlog grows by ${fmt(incoming - processed)} records every minute.`;
    },
    title: "Backlog grows because arrivals exceed processing.",
    summary: "Over the 4 elapsed minutes, about 1,600 more records arrived than were processed.",
    supports:
      "Backlog rises by 400 records per minute, matching the gap between the incoming and processed counters.",
    unknown:
      "A rate gap alone does not show whether traffic rose, per-record processing slowed or consumers were unavailable. No comparable earlier window is available, so the cause is not established.",
    next: "Compare both rates with an earlier healthy window, then inspect processing duration, consumer errors and rebalances.",
  },
  {
    tab: "Deserialization errors",
    question: "Why is payments-consumer failing to deserialize records?",
    window: "Example error timeline · 10:00–10:04",
    x: ["10:00", "10:01", "10:02", "10:03", "10:04"],
    charts: [
      {
        metric: "Consumer deserialization failures",
        unit: "errors / min",
        max: 40,
        ticks: [0, 10, 20, 30, 40],
        lines: [{ label: "Deserialization failures", color: "#f0b483", values: [0, 0, 17, 29, 32] }],
        event: { i: 2, label: "Producer deploy" },
      },
    ],
    facts: [
      ["Failure start", "10:02"],
      ["Producer deploy", "10:02"],
      ["Offset progress", "Stopped since 10:02"],
      ["Schema comparison", "Not yet checked"],
    ],
    takeaway: (inc) => {
      const s = inc.charts[0];
      const at = s.event ? inc.x[s.event.i] : inc.x[0];
      const last = s.lines[0].values[s.lines[0].values.length - 1];
      return `Failures start at ${at}, the same minute as the producer deploy, and reach ${fmt(last)} per minute while offsets stop moving. A clue to check, not yet the cause.`;
    },
    title: "Failures coincide with a producer change.",
    summary: "The error onset and stopped progress are useful clues, not proof of the root cause.",
    supports: "Deserialization failures begin with the example producer deployment, and offset progress stops.",
    unknown: "The exact failing record, schema ID and consumer compatibility have not been verified.",
    next: "Inspect the schema and serializer configuration for the failing records. Coordinate with the producer owner before skipping data or rolling back.",
  },
  {
    tab: "Recovery check",
    question: "Has orders-consumer actually recovered?",
    window: "20-minute observation · 10:00–10:20 · fix deployed 09:58",
    x: ["10:00", "10:05", "10:10", "10:15", "10:20"],
    charts: [
      {
        metric: "Consumer backlog",
        unit: "records",
        max: 2000,
        ticks: [0, 500, 1000, 1500, 2000],
        lines: [{ label: "Consumer lag", color: "#77d9f2", values: [1800, 900, 350, 100, 100] }],
        baseline: { value: 100, label: "Baseline ≈100" },
      },
    ],
    table: {
      caption: "Synthetic before/after values over the 20-minute window, against a comparable healthy baseline",
      cols: ["Signal", "10:00", "10:20", "Baseline*"],
      rows: [
        ["Consumer lag", "1,800 records", "100 records", "≈100 records"],
        ["Error rate", "2.4%", "0.1%", "0.1%"],
        ["Throughput", "620 /min", "1,150 /min", "≈1,200 /min"],
      ],
    },
    takeaway: (inc) => {
      const lag = inc.charts[0].lines[0].values;
      const base = inc.charts[0].baseline?.value ?? lag[lag.length - 1];
      return `Lag fell from ${fmt(lag[0])} to ${fmt(lag[lag.length - 1])} records, back to its ≈${fmt(base)} baseline, with errors and throughput also near baseline. Consistent with recovery; confirm with the application owner before closing.`;
    },
    title: "Several signals point toward recovery.",
    summary: "Lag, error rate and throughput all moved back toward the baseline within the 20-minute window.",
    supports:
      "Three independent signals are consistent with recovery by 10:20. Lag has held at baseline for the last 5 minutes.",
    unknown:
      "Whether downstream business processing caught up, and whether 20 minutes covers the next traffic peak. A merged fix alone is not recovery proof.",
    next: "Confirm expected processing and error behavior with the application owner before closing the incident.",
  },
];

function Chart({ s, x, compact }: { s: Series; x: string[]; compact?: boolean }) {
  // Two geometries: the desktop chart scales down a little; the compact chart is drawn near
  // 1:1 at phone widths so tick labels stay ~12–13 CSS px instead of shrinking.
  const w = compact ? 300 : 440;
  const h = compact ? (s.small ? 150 : 190) : s.small ? 160 : 210;
  const fs = compact ? 13 : 11;
  const left = compact ? 50 : 60;
  const right = w - 14;
  const top = s.event || s.baseline ? 26 : 14;
  const bottom = h - 30;
  const n = x.length;
  const X = (i: number) => left + 14 + (i * (right - left - 28)) / (n - 1);
  const Y = (v: number) => bottom - (v / s.max) * (bottom - top);
  const mid = Math.floor((s.ticks.length - 1) / 2);
  const yTicks = compact ? [s.ticks[0], s.ticks[mid], s.ticks[s.ticks.length - 1]] : s.ticks;
  const xIdx = compact ? [0, Math.floor((n - 1) / 2), n - 1] : x.map((_, i) => i);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false" className={compact ? "chart-compact" : "chart-wide"}>
      <rect x={left} y={top} width={right - left} height={bottom - top} rx="3" fill="#0d1c30" />
      {yTicks.map((tick) => (
        <g key={tick}>
          <path d={`M${left} ${Y(tick)}H${right}`} stroke="#2c405c" strokeWidth="1" />
          <text x={left - 7} y={Y(tick) + 4.5} fill="#b4c6df" fontSize={fs} textAnchor="end" fontFamily="monospace">
            {fmt(tick)}
          </text>
        </g>
      ))}
      {xIdx.map((i) => (
        <text
          key={x[i]}
          x={X(i)}
          y={bottom + 20}
          textAnchor={compact && i === n - 1 ? "end" : compact && i === 0 ? "start" : "middle"}
          dx={compact && i === n - 1 ? 14 : compact && i === 0 ? -14 : 0}
          fontSize={fs}
          fill="#b4c6df"
          fontFamily="monospace"
        >
          {x[i]}
        </text>
      ))}
      {s.baseline ? (
        <>
          <path
            d={`M${left} ${Y(s.baseline.value)}H${right}`}
            stroke="#9fe3c1"
            strokeWidth="1.2"
            strokeDasharray="5 4"
          />
          <text x={left + 6} y={Y(s.baseline.value) - 7} fill="#b9efd3" fontSize="12" textAnchor="start">
            {s.baseline.label}
          </text>
        </>
      ) : null}
      {s.event ? (
        <>
          <path d={`M${X(s.event.i)} ${top - 4}V${bottom}`} stroke="#a7b9d4" strokeWidth="1" strokeDasharray="3 4" />
          <text x={X(s.event.i)} y={top - 9} fill="#c9d8ee" fontSize="12" textAnchor="middle">
            {s.event.label}
          </text>
        </>
      ) : null}
      {s.lines.map((line) => (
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

function ChartBlock({ s, x }: { s: Series; x: string[] }) {
  const summary = `${s.metric} (${s.unit}), ${x[0]} to ${x[x.length - 1]}: ${s.lines
    .map((line) => `${line.label} ${line.values.map(fmt).join(", ")}`)
    .join("; ")}${s.event ? `; ${s.event.label} at ${x[s.event.i]}` : ""}${
    s.baseline ? `; baseline ${fmt(s.baseline.value)}` : ""
  }. Synthetic data.`;
  return (
    <div className={s.small ? "chart-block small" : "chart-block"}>
      <div className="chart-top">
        <h3>{s.metric}</h3>
        <span className="chart-unit">{s.unit}</span>
      </div>
      <p className="sr-only">{summary}</p>
      <Chart s={s} x={x} />
      <Chart s={s} x={x} compact />
      <div className="chart-legend" aria-hidden="true">
        {s.lines.map((line) => (
          <span key={line.label}>
            <i style={{ background: line.color }} />
            {line.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function IncidentExplorer() {
  const { incident: index, setIncident } = useDemo();
  const incident = incidents[index];

  return (
    <div className="investigate-shell" id="sre-demo" tabIndex={-1} aria-label="AI SRE investigation examples">
      <div className="investigate-head">
        <strong>
          <Icon name="pulse" className="icon" /> Evidence-led investigation
        </strong>
        <span className="example-tag">Illustrative examples · synthetic data</span>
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
      {/* Phone-only visual summary placed before the charts. Hidden from assistive technology because the
          same facts are already announced and listed in the evidence and assessment below. */}
      <p className="incident-takeaway" aria-hidden="true">
        <span>In short</span>
        {incident.takeaway(incident)}
      </p>
      <div className="incident-layout">
        <div className="incident-signal">
          <div className="incident-question">{incident.question}</div>
          <div className="chart-frame">
            <div className="chart-window">
              <span>{incident.window}</span>
              <span className="chart-synthetic">Synthetic data</span>
            </div>
            {incident.charts.map((series) => (
              <ChartBlock key={series.metric} s={series} x={incident.x} />
            ))}
          </div>
          {incident.facts ? (
            <div className="incident-evidence">
              {incident.facts.map(([key, value]) => (
                <div key={key}>
                  <small>{key}</small>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          ) : null}
          {incident.table ? (
            <div className="incident-table">
              <table>
                <caption className="sr-only">{incident.table.caption}</caption>
                <thead>
                  <tr>
                    {incident.table.cols.map((col) => (
                      <th key={col} scope="col">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {incident.table.rows.map(([head, ...cells]) => (
                    <tr key={head}>
                      <th scope="row">{head}</th>
                      {cells.map((cell, i) => (
                        <td key={i}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>*Baseline: last comparable healthy window, 09:00–09:20 the previous weekday. All values synthetic.</p>
            </div>
          ) : null}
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
          <div className="answer-disclaimer">Example assessment from synthetic data, not a product screenshot.</div>
        </div>
      </div>
    </div>
  );
}
