"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { DemoLink, MotionButton, useDemo } from "./demo-state";
import { Icon } from "./icons";

/**
 * Four-case animated evidence-flow explorer (relocated from the hero to Use cases).
 * Synthetic signals only; a conceptual workflow, not a product screenshot.
 */
type EvidenceCase = {
  label: string;
  metric: string;
  log: string;
  conf: string;
  wave: string;
  finding: string;
  result: string;
  e1: string;
  e2: string;
  next: string;
  deploy?: boolean;
};

export const evidenceCases: EvidenceCase[] = [
  {
    label: "Write denied",
    metric: "Writes fall to zero",
    log: "Authorization error",
    conf: "Destination mismatch",
    wave: "M1 8l7-1 7 2 7-3 7 2 7 17 10 0",
    finding: "Check the destination first.",
    result: "An authorization failure can point to an incorrect topic, not just a missing permission.",
    e1: "Produce attempts continue; successful writes stop.",
    e2: "Configured and intended destinations differ.",
    next: "Verify the intended topic and producer identity before changing access.",
  },
  {
    label: "Rising lag",
    metric: "Consumer lag rises",
    log: "Processing warnings",
    conf: "Earlier window missing",
    wave: "M1 24l8-1 7-3 7-1 7-7 7-4 9-5",
    finding: "Find where lag is building.",
    result: "Rising lag means arrivals outpace processing. It does not establish why.",
    e1: "Backlog grows across the example window.",
    e2: "No earlier healthy window to compare rates against.",
    next: "Compare input and processing rates with a comparable healthy window.",
  },
  {
    label: "Zero lag",
    metric: "Lag stays at zero",
    log: "No recent records",
    conf: "Producer status unknown",
    wave: "M1 23l8 0 7 0 7 0 7 0 7 0 9 0",
    finding: "Zero lag is not proof of health.",
    result: "A quiet consumer may simply have no new records to process.",
    e1: "Consumer backlog remains at zero.",
    e2: "No successful recent producer writes are established.",
    next: "Check the producer and recent topic activity before declaring the app healthy.",
  },
  {
    label: "Deploy a topic",
    metric: "Create orders.events.v1",
    log: "Repository and environment: test",
    conf: "3 partitions · 7-day retention",
    wave: "M1 23h10V15h12V7h23",
    finding: "Propose a Kafka topic.",
    result: "A deployment request becomes a reviewable infrastructure change, not an unapproved live action.",
    e1: "Request names the topic, environment and settings.",
    e2: "Output is a pull request for your team, not a live change.",
    next: "Your team reviews; your CI applies. Follow every stage in the deployment walkthrough.",
    deploy: true,
  },
];

const sourceTitles = ["Kafka metrics", "Application logs", "Configuration"];
const deploySourceTitles = ["Deployment intent", "Repository context", "Proposed configuration"];

type Geometry = {
  w: number;
  h: number;
  cx: number;
  cy: number;
  r: number;
  wires: string[];
  out: string;
  joints: [number, number][];
};

/** Smooth horizontal S-curve between two points. */
const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const mx = (x1 + x2) / 2;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}C${mx.toFixed(1)} ${y1.toFixed(1)} ${mx.toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};

/**
 * Measures the rendered signal cards, hub disc and answer card so every wire starts on a
 * card edge and ends on the disc edge at any desktop width (the wires are hidden ≤760px).
 */
function useWireGeometry(scenario: number) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<Geometry | null>(null);

  useLayoutEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const measure = () => {
      const box = scene.getBoundingClientRect();
      const disc = scene.querySelector(".hubdisc")?.getBoundingClientRect();
      const answer = scene.querySelector(".answer")?.getBoundingClientRect();
      const signals = Array.from(scene.querySelectorAll(".signal")).map((el) => el.getBoundingClientRect());
      if (!disc || !answer || signals.length !== 3 || box.width === 0) return;
      const cx = disc.left + disc.width / 2 - box.left;
      const cy = disc.top + disc.height / 2 - box.top;
      const r = disc.width / 2;
      const offsets = [-r * 0.42, 0, r * 0.42];
      const wires = signals.map((sig, i) => {
        const x1 = sig.right - box.left;
        const y1 = sig.top + sig.height / 2 - box.top;
        const y2 = cy + offsets[i];
        const x2 = cx - Math.sqrt(r * r - offsets[i] * offsets[i]);
        return curve(x1, y1, x2, y2);
      });
      const ax = answer.left - box.left;
      const ay = Math.min(answer.top - box.top + 60, answer.bottom - box.top - 20);
      const out = curve(cx + r, cy, ax, ay);
      const joints: [number, number][] = signals.map((sig) => [sig.right - box.left, sig.top + sig.height / 2 - box.top]);
      joints.push([ax, ay]);
      setGeo({ w: box.width, h: box.height, cx, cy, r, wires, out, joints });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(scene);
    scene.querySelectorAll(".signal, .hubdisc, .answer").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // The answer card is re-keyed per scenario, so re-measure and re-observe on change.
  }, [scenario]);

  return { sceneRef, geo };
}

export function EvidenceFlow() {
  const { evidenceCase: index, setEvidenceCase } = useDemo();
  const item = evidenceCases[index];
  const deploy = !!item.deploy;
  const titles = deploy ? deploySourceTitles : sourceTitles;
  const { sceneRef, geo } = useWireGeometry(index);

  return (
    <div className="stage" id="investigation" tabIndex={-1} aria-label="Evidence flow scenarios">
      <div className="stagehead">
        <div className="left">
          <Icon name="pulse" /> Kafka deployment &amp; operations
        </div>
        <div className="right">
          Illustrative example <MotionButton className="motion" label="evidence flow" />
        </div>
      </div>
      <div className="scene" ref={sceneRef}>
        {geo ? (
          <svg aria-hidden="true" className="wires" viewBox={`0 0 ${geo.w} ${geo.h}`}>
            <defs>
              <radialGradient id="sv-rad">
                <stop stopColor="#79adf5" stopOpacity=".15" />
                <stop offset="1" stopColor="#79adf5" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx={geo.cx} cy={geo.cy} fill="url(#sv-rad)" r={geo.r * 2.4} />
            <g className="orbit">
              <circle cx={geo.cx} cy={geo.cy} r={geo.r + 36} />
              <circle cx={geo.cx} cy={geo.cy} r={geo.r + 57} />
              <circle cx={geo.cx} cy={geo.cy} r={geo.r + 78} strokeDasharray="2 8" />
            </g>
            <g className="wire">
              {geo.wires.map((d) => (
                <path key={d} d={d} />
              ))}
              <path d={geo.out} />
            </g>
            {geo.wires.map((d, i) => (
              <g key={d} className={i === 0 ? "beam" : i === 1 ? "beam b2" : "beam b3"}>
                <path d={d} />
              </g>
            ))}
            <g className="beam out">
              <path d={geo.out} />
            </g>
            <g fill="#789fd9">
              {geo.joints.map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" />
              ))}
            </g>
          </svg>
        ) : null}
        <div className="source">
          <div className="source-cap">{deploy ? "01 / Change inputs" : "01 / Operational evidence"}</div>
          <div className="signal">
            <div className="sym">
              <Icon name="pulse" />
            </div>
            <div>
              <strong>{titles[0]}</strong>
              <small>{item.metric}</small>
            </div>
            <svg aria-hidden="true" className="mini" viewBox="0 0 48 28">
              <path d={item.wave} />
            </svg>
          </div>
          <div className="signal">
            <div className="sym">
              <Icon name="logs" />
            </div>
            <div>
              <strong>{titles[1]}</strong>
              <small>{item.log}</small>
            </div>
            <svg aria-hidden="true" className="mini" viewBox="0 0 48 28">
              <path d="M1 5h36M1 11h43M1 17h23M1 23h32" />
            </svg>
          </div>
          <div className="signal">
            <div className="sym">
              <Icon name="config" />
            </div>
            <div>
              <strong>{titles[2]}</strong>
              <small>{item.conf}</small>
            </div>
            <svg aria-hidden="true" className="mini" viewBox="0 0 48 28">
              <path d="M1 8h12v12h11V8h11v12h11" />
            </svg>
          </div>
        </div>
        <div className="hub">
          <div className="hubdisc">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Sariva original mark" src="/sariva-mark.svg" />
          </div>
          <h3>Sariva</h3>
          <p>
            <span>{deploy ? "02 / Prepare the change" : "02 / Correlate the signals"}</span>
          </p>
        </div>
        {/* Keyed so the brief "appear" transition replays when the scenario changes. */}
        <div className="answer flash" key={index}>
          <div className="outcap">
            <Icon name="inspect" />
            <span>{deploy ? "03 / Example change proposal" : "03 / Example assessment"}</span>
          </div>
          <h3>{item.finding}</h3>
          <p className="result">{item.result}</p>
          <ul className="evidence-list">
            <li>
              <Icon name="check" />
              <span>{item.e1}</span>
            </li>
            <li>
              <Icon name="check" />
              <span>{item.e2}</span>
            </li>
          </ul>
          <div className="next">
            <Icon name="arrow" />
            <div>
              <strong>{deploy ? "Next · team review" : "Suggested next check"}</strong>
              <p>{item.next}</p>
              {deploy ? (
                // Opens the same proposal in the walkthrough: Create topic, step 1.
                <DemoLink className="answer-link" target={{ kind: "gitops", example: 0, step: 0 }}>
                  Open the deployment walkthrough <span aria-hidden="true">→</span>
                </DemoLink>
              ) : null}
            </div>
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {`${item.label} scenario: ${item.finding} ${item.result}`}
      </p>
      <div className="stagefoot">
        <div aria-label="Select operational example" className="casebar" role="group">
          <span className="label">Explore</span>
          {evidenceCases.map((option, i) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={i === index}
              className="case"
              onClick={() => setEvidenceCase(i)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="note">Synthetic signals · conceptual workflow, not a product screenshot</div>
      </div>
    </div>
  );
}
