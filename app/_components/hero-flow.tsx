"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Activity,
  ChartLine,
  Check,
  FileCode,
  FilePlus,
  FolderGit2,
  Pause,
  Play,
  ScrollText,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";

type Example = {
  key: string;
  label: string;
  inputs: [string, string][];
  icons: LucideIcon[];
  trace: string;
  hubCaption: string;
  outCaption: string;
  headline: string;
  explanation: string;
  evidence: [string, string];
  nextCaption: string;
  next: string;
};

const signalIcons = [ChartLine, ScrollText, SlidersHorizontal];
const signalTitles = ["Kafka metrics", "Application logs", "Configuration"];

// Illustrative, synthetic examples only. No live data, no network calls.
const examples: Example[] = [
  {
    key: "write-denied",
    label: "Write denied",
    inputs: [
      [signalTitles[0], "Writes fall to zero"],
      [signalTitles[1], "Authorization error"],
      [signalTitles[2], "Destination mismatch"],
    ],
    icons: signalIcons,
    trace: "M1 8l7-1 7 2 7-3 7 2 7 17 10 0",
    hubCaption: "02 / Correlate the signals",
    outCaption: "03 / Example assessment",
    headline: "Check the destination first.",
    explanation: "An authorization failure can point to an incorrect topic, not just a missing permission.",
    evidence: ["Produce attempts continue; successful writes stop.", "Configured and intended destinations differ."],
    nextCaption: "Suggested next check",
    next: "Verify the intended topic and producer identity before changing access.",
  },
  {
    key: "rising-lag",
    label: "Rising lag",
    inputs: [
      [signalTitles[0], "Consumer lag rises"],
      [signalTitles[1], "Processing warnings"],
      [signalTitles[2], "Consumer rate unknown"],
    ],
    icons: signalIcons,
    trace: "M1 24l8-1 7-3 7-1 7-7 7-4 9-5",
    hubCaption: "02 / Correlate the signals",
    outCaption: "03 / Example assessment",
    headline: "Find where lag is building.",
    explanation: "Rising lag means arrivals outpace processing. It does not establish why.",
    evidence: ["The example shows a growing backlog.", "A comparable processing-rate window is missing."],
    nextCaption: "Suggested next check",
    next: "Compare input and processing rates over the same time window.",
  },
  {
    key: "zero-lag",
    label: "Zero lag",
    inputs: [
      [signalTitles[0], "Lag stays at zero"],
      [signalTitles[1], "No recent records"],
      [signalTitles[2], "Producer status unknown"],
    ],
    icons: signalIcons,
    trace: "M1 23l8 0 7 0 7 0 7 0 9 0",
    hubCaption: "02 / Correlate the signals",
    outCaption: "03 / Example assessment",
    headline: "Zero lag is not proof of health.",
    explanation: "A quiet consumer may simply have no new records to process.",
    evidence: ["Consumer backlog remains at zero.", "No successful recent producer writes are established."],
    nextCaption: "Suggested next check",
    next: "Check the producer and recent topic activity before declaring the app healthy.",
  },
  {
    key: "deploy-topic",
    label: "Deploy a topic",
    inputs: [
      ["Deployment intent", "Create orders.events.v1"],
      ["Repository context", "Production settings in Git"],
      ["Proposed configuration", "3 partitions · RF 3"],
    ],
    icons: [FilePlus, FolderGit2, FileCode],
    trace: "M1 23h10V15h12V7h23",
    hubCaption: "02 / Prepare the change",
    outCaption: "03 / Example change proposal",
    headline: "Propose a Kafka topic.",
    explanation: "A deployment request becomes a reviewable infrastructure change, not an unapproved live action.",
    evidence: ["Example topic settings: 3 partitions, replication factor 3.", "Proposed Git change awaits team review."],
    nextCaption: "Next · team review",
    next: "Review and approve the change before your GitOps pipeline applies it.",
  },
];

type Geometry = {
  w: number;
  h: number;
  rows: { x: number; y: number }[];
  hub: { x: number; y: number; r: number };
  panel: { x: number; y: number };
  label: { x: number; y: number; w: number; h: number };
};

function rel(el: Element, origin: DOMRect) {
  const r = el.getBoundingClientRect();
  return { x: r.left - origin.left, y: r.top - origin.top, w: r.width, h: r.height };
}

function curve(x0: number, y0: number, x1: number, y1: number) {
  if (Math.abs(y1 - y0) < 0.5) return `M${x0} ${y0}H${x1}`;
  const d = x1 - x0;
  const a = x0 + d * 0.3;
  const b = x0 + d * 0.78;
  const m = (a + b) / 2;
  return `M${x0} ${y0}H${a}C${m} ${y0} ${m} ${y1} ${b} ${y1}H${x1}`;
}

function Trace({ path }: { path: string }) {
  return (
    <svg className="ac-trace" viewBox="0 0 48 28" aria-hidden="true">
      <path d={path} className="ac-trace-line" />
    </svg>
  );
}

export function HeroFlow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [geo, setGeo] = useState<Geometry | null>(null);

  const sceneRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const discRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const example = examples[active];

  const measure = useCallback(() => {
    const scene = sceneRef.current;
    const disc = discRef.current;
    const panel = panelRef.current;
    const label = labelRef.current;
    if (!scene || !disc || !panel || !label) return;
    // The wire layer is only shown in the horizontal layout.
    if (window.matchMedia("(max-width: 760px)").matches) {
      setGeo(null);
      return;
    }
    const origin = scene.getBoundingClientRect();
    const d = rel(disc, origin);
    const p = rel(panel, origin);
    const rows = rowRefs.current.filter(Boolean).map((row) => {
      const r = rel(row!, origin);
      return { x: r.x + r.w, y: r.y + r.h / 2 };
    });
    setGeo({
      w: origin.width,
      h: origin.height,
      rows,
      hub: { x: d.x + d.w / 2, y: d.y + d.h / 2, r: d.w / 2 },
      panel: { x: p.x, y: p.y + p.h / 2 },
      label: rel(label, origin),
    });
  }, []);

  useLayoutEffect(() => {
    measure();
  }, [measure, active]);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(scene);
    if (panelRef.current) observer.observe(panelRef.current);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const scale = geo ? geo.hub.r / 77 : 1;
  const rings = [113, 134, 155].map((r) => r * scale);
  const outer = rings[2];

  return (
    <figure
      id="investigation"
      className={`ac-stage${paused ? " is-paused" : ""}`}
      aria-labelledby="investigation-title"
    >
      <div className="ac-stage-head">
        <p id="investigation-title" className="ac-stage-title">
          <Activity className="ac-pulse-icon" aria-hidden="true" />
          Kafka deployment &amp; operations
        </p>
        <div className="ac-stage-tools">
          <span className="ac-mono ac-stage-tag">Illustrative example</span>
          <button
            type="button"
            className="ac-pause"
            aria-pressed={paused}
            aria-label="Pause animation"
            title={paused ? "Resume animation" : "Pause animation"}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className="ac-cases" role="group" aria-label="Choose an illustrative example">
        <span className="ac-mono ac-cases-label" aria-hidden="true">
          Example
        </span>
        {examples.map((item, index) => (
          <button
            key={item.key}
            type="button"
            className="ac-case"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="ac-scene" ref={sceneRef}>
        {geo && (
          <svg
            className="ac-wires"
            viewBox={`0 0 ${geo.w} ${geo.h}`}
            width={geo.w}
            height={geo.h}
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <mask id="ac-ring-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={geo.w} height={geo.h}>
                <rect x="0" y="0" width={geo.w} height={geo.h} fill="#fff" />
                <rect
                  x={geo.label.x - 10}
                  y={geo.label.y - 4}
                  width={geo.label.w + 20}
                  height={geo.label.h + 8}
                  rx="6"
                  fill="#000"
                />
              </mask>
            </defs>
            <g className="ac-rings" mask="url(#ac-ring-mask)">
              <circle cx={geo.hub.x} cy={geo.hub.y} r={rings[0]} />
              <circle cx={geo.hub.x} cy={geo.hub.y} r={rings[1]} />
              <circle cx={geo.hub.x} cy={geo.hub.y} r={outer} className="ac-ring-dashed" />
              <path
                className="ac-ticks"
                d={`M${geo.hub.x} ${geo.hub.y - outer - 6}v10M${geo.hub.x - outer - 6} ${geo.hub.y}h10M${
                  geo.hub.x + outer - 4
                } ${geo.hub.y}h10`}
              />
            </g>
            {geo.rows.map((row, index) => {
              const ty = geo.hub.y + (index - 1) * 16 * scale;
              const tx = geo.hub.x - Math.sqrt(Math.max(geo.hub.r ** 2 - (ty - geo.hub.y) ** 2, 0)) - 2;
              const d = curve(row.x, row.y, tx, ty);
              return (
                <g key={index}>
                  <path d={d} className="ac-wire" />
                  <path d={d} className={`ac-wire-pulse ac-anim ac-delay-${index}`} />
                </g>
              );
            })}
            {(() => {
              const d = curve(geo.hub.x + geo.hub.r + 2, geo.hub.y, geo.panel.x, geo.panel.y);
              return (
                <g>
                  <path d={d} className="ac-wire" />
                  <path d={d} className="ac-wire-pulse ac-wire-out ac-anim" />
                </g>
              );
            })()}
          </svg>
        )}

        <div className="ac-col ac-col-in">
          <p className="ac-mono ac-col-cap">01 / Operational evidence</p>
          <ul className="ac-signals">
            {example.inputs.map(([title, value], index) => {
              const Icon = example.icons[index];
              return (
                <li
                  key={index}
                  className="ac-signal"
                  ref={(el) => {
                    rowRefs.current[index] = el;
                  }}
                >
                  <span className="ac-signal-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="ac-signal-text">
                    <span className="ac-signal-title">{title}</span>
                    <span className="ac-signal-sub">{value}</span>
                  </span>
                  {index === 0 && <Trace path={example.trace} />}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="ac-col ac-col-hub">
          <div className="ac-hub">
            <svg className="ac-hub-orbit ac-anim" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="96" />
            </svg>
            <div className="ac-disc" ref={discRef}>
              {/* Existing /sariva-mark.svg, unmodified. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sariva-mark.svg" alt="" className="ac-disc-mark" />
            </div>
          </div>
          <div className="ac-hub-label" ref={labelRef}>
            <p className="ac-hub-name">Sariva</p>
            <p className="ac-mono ac-hub-cap">{example.hubCaption}</p>
          </div>
        </div>

        <div className="ac-col ac-col-out">
          <div className="ac-answer" ref={panelRef} aria-live="polite">
            <div key={example.key} className="ac-answer-inner ac-anim">
              <p className="ac-mono ac-answer-cap">
                <Check aria-hidden="true" />
                {example.outCaption}
              </p>
              <p className="ac-answer-title">{example.headline}</p>
              <p className="ac-answer-body">{example.explanation}</p>
              <ul className="ac-answer-evidence">
                {example.evidence.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="ac-answer-next">
                <p className="ac-mono ac-answer-next-cap">{example.nextCaption}</p>
                <p className="ac-answer-next-text">{example.next}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="ac-stage-note">Synthetic signals · Conceptual workflow, not a product screenshot</p>
    </figure>
  );
}
