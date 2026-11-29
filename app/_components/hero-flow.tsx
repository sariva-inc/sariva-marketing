"use client";

import { MotionButton, useDemo } from "./demo-state";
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
    conf: "Consumer rate unknown",
    wave: "M1 24l8-1 7-3 7-1 7-7 7-4 9-5",
    finding: "Find where lag is building.",
    result: "Rising lag means arrivals outpace processing. It does not establish why.",
    e1: "The example shows a growing backlog.",
    e2: "A comparable processing-rate window is missing.",
    next: "Compare input and processing rates over the same time window.",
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
    log: "Production settings in Git",
    conf: "3 partitions · RF 3",
    wave: "M1 23h10V15h12V7h23",
    finding: "Propose a Kafka topic.",
    result: "A deployment request becomes a reviewable infrastructure change, not an unapproved live action.",
    e1: "Example topic settings: 3 partitions, replication factor 3.",
    e2: "Proposed Git change awaits team review.",
    next: "Review and approve the change before your GitOps pipeline applies it.",
    deploy: true,
  },
];

const sourceTitles = ["Kafka metrics", "Application logs", "Configuration"];
const deploySourceTitles = ["Deployment intent", "Repository context", "Proposed configuration"];

const WIRE_TOP = "M254 90 H310 Q339 90 353 119 T405 157 H440";
const WIRE_MID = "M254 173H440";
const WIRE_LOW = "M254 256 H310 Q339 256 353 213 T405 173 H440";
const WIRE_OUT = "M592 157H650Q679 157 701 177 H834";

export function EvidenceFlow() {
  const { evidenceCase: index, setEvidenceCase } = useDemo();
  const item = evidenceCases[index];
  const deploy = !!item.deploy;
  const titles = deploy ? deploySourceTitles : sourceTitles;

  return (
    <div className="stage" id="investigation">
      <div className="stagehead">
        <div className="left">
          <Icon name="pulse" /> Kafka deployment &amp; operations
        </div>
        <div className="right">
          ILLUSTRATIVE EXAMPLE <MotionButton className="motion" />
        </div>
      </div>
      <div className="scene">
        <svg aria-hidden="true" className="wires" preserveAspectRatio="none" viewBox="0 0 1248 352">
          <defs>
            <radialGradient id="sv-rad">
              <stop stopColor="#79adf5" stopOpacity=".15" />
              <stop offset="1" stopColor="#79adf5" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="516" cy="157" fill="url(#sv-rad)" r="190" />
          <g className="orbit">
            <circle cx="516" cy="157" r="113" />
            <circle cx="516" cy="157" r="134" />
            <circle cx="516" cy="157" r="155" strokeDasharray="2 8" />
            <path d="M516 5v44m0 216v52M370 157h-47m339 0h47M409 50l-25-25m240 240 25 25M409 264l-25 25M623 50l25-25" />
          </g>
          <g className="wire">
            <path d={WIRE_TOP} />
            <path d={WIRE_MID} />
            <path d={WIRE_LOW} />
            <path d={WIRE_OUT} />
            <path d="M592 165H654Q680 165 702 185H834" opacity=".32" />
          </g>
          <g className="beam">
            <path d={WIRE_TOP} />
          </g>
          <g className="beam b2">
            <path d={WIRE_MID} />
          </g>
          <g className="beam b3">
            <path d={WIRE_LOW} />
          </g>
          <g className="beam out">
            <path d={WIRE_OUT} />
          </g>
          <g fill="#789fd9">
            <circle cx="310" cy="90" r="2" />
            <circle cx="310" cy="256" r="2" />
            <circle cx="310" cy="173" r="2" />
            <circle cx="701" cy="177" r="2" />
          </g>
        </svg>
        <div className="source">
          <div className="source-cap">01 / Operational evidence</div>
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
            </div>
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {`${item.label} scenario: ${item.finding} ${item.result}`}
      </p>
      <div className="stagefoot">
        <div aria-label="Select operational example" className="casebar" role="group">
          <span className="label">EXPLORE</span>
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
        <div className="note">Synthetic signals · Conceptual workflow, not a product screenshot</div>
      </div>
    </div>
  );
}
