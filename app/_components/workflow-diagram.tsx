"use client";

import { useEffect, useId, useState } from "react";

const STATUS_PENDING = "Approval required";
const STATUS_ILLUSTRATED = "Approval illustrated · apply unverified";

type IconName = "doc" | "signal" | "shield" | "branch" | "kafka";

/* Thin line icons on a 16px grid; stroke set in CSS (1.7px). */
function IconPaths({ name }: { name: IconName }) {
  switch (name) {
    case "doc":
      return (
        <>
          <path d="M4 1.5h5.5L13 5v9.5H4z" />
          <path d="M9.5 1.5V5H13M6.5 8.5h4M6.5 11.5h4" />
        </>
      );
    case "signal":
      return <path d="M1 9h3l2-5 3.5 9 2-6 1.2 2H15" />;
    case "shield":
      return (
        <>
          <path d="M8 1.5l5.5 2v4.2c0 3.2-2.3 5.6-5.5 6.8-3.2-1.2-5.5-3.6-5.5-6.8V3.5z" />
          <path d="M5.6 8l1.7 1.7 3.2-3.4" />
        </>
      );
    case "branch":
      return (
        <>
          <circle cx="4.5" cy="3.5" r="1.8" />
          <circle cx="4.5" cy="12.5" r="1.8" />
          <circle cx="11.5" cy="5.5" r="1.8" />
          <path d="M4.5 5.3v5.4M11.5 7.3c0 2.4-2.4 3-5.4 3.8" />
        </>
      );
    case "kafka":
      return (
        <>
          <circle cx="8" cy="8" r="1.9" />
          <circle cx="8" cy="2.6" r="1.5" />
          <circle cx="8" cy="13.4" r="1.5" />
          <circle cx="2.8" cy="8" r="1.5" />
          <circle cx="13.2" cy="8" r="1.5" />
          <path d="M8 4.1v2M8 9.9v2M4.3 8h1.8M9.9 8h1.8" />
        </>
      );
  }
}

function HtmlIcon({ name }: { name: IconName }) {
  return (
    <svg className="lc-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <IconPaths name={name} />
    </svg>
  );
}

type NodeSpec = {
  x: number;
  y: number;
  w: number;
  h: number;
  icon: IconName;
  title: string;
  sub: string;
  variant?: "gate" | "pending";
};

function SvgNode({ x, y, w, h, icon, title, sub, variant }: NodeSpec) {
  return (
    <g className={`lc-node${variant ? ` lc-node-${variant}` : ""}`}>
      <rect x={x} y={y} width={w} height={h} rx={4} />
      <g transform={`translate(${x + 12} ${y + h / 2 - 8})`} className="lc-node-icon">
        <IconPaths name={icon} />
      </g>
      <text x={x + 37} y={y + h / 2 - 2.5} className="lc-node-title">
        {title}
      </text>
      <text x={x + 37} y={y + h / 2 + 13} className="lc-node-sub">
        {sub}
      </text>
    </g>
  );
}

function MobileNode({
  icon,
  title,
  sub,
  variant,
  hub,
}: {
  icon?: IconName;
  title: string;
  sub: string;
  variant?: "gate" | "pending";
  hub?: boolean;
}) {
  return (
    <div className={`lc-m-node${variant ? ` lc-m-${variant}` : ""}${hub ? " lc-m-hub" : ""}`}>
      {hub ? (
        <span className="lc-m-mark">
          {/* Existing /sariva-mark.svg, unmodified. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sariva-mark.svg" alt="" />
        </span>
      ) : (
        icon && <HtmlIcon name={icon} />
      )}
      <span className="lc-m-text">
        <span className="lc-m-title">{title}</span>
        <span className="lc-m-sub">{sub}</span>
      </span>
    </div>
  );
}

function MobileLink({ kind, label }: { kind: "change" | "pending"; label?: string }) {
  return (
    <div className={`lc-m-link lc-m-link-${kind}`}>
      <span className="lc-m-line" />
      {label && <span className="lc-m-link-label">{label}</span>}
    </div>
  );
}

const PATHS = {
  intent: "M160 93H185Q205 93 216 125L223 137",
  signals: "M160 257H185Q205 257 216 227L223 217",
  proposal: "M289 177H327Q347 177 347 149V103H384",
  apply: "M466 126V168",
  live: "M466 221V263",
  feedback: "M384 295H337Q310 295 310 323H94Q66 323 66 299V285",
};

export function LifecycleDiagram() {
  const [approved, setApproved] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ids = {
    change: `lc-arrow-change-${uid}`,
    pending: `lc-arrow-pending-${uid}`,
    evidence: `lc-arrow-evidence-${uid}`,
    clip: `lc-hub-clip-${uid}`,
    desc: `lc-desc-${uid}`,
    status: `lc-status-${uid}`,
  };

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const status = approved ? STATUS_ILLUSTRATED : STATUS_PENDING;
  const downstream = approved ? "change" : "pending";
  const downstreamMarker = approved ? ids.change : ids.pending;
  const downstreamVariant = approved ? undefined : "pending";

  return (
    <div className="lc-grid">
      <div className="lc-copy">
        <p className="ac-eyebrow">
          <span className="ac-eyebrow-dot" aria-hidden="true" />
          The infrastructure lifecycle
        </p>
        <h2 id="how-it-works-title" className="lc-h2">
          Build. Deploy.
          <br />
          <span className="lc-h2-accent">Understand.</span>
        </h2>
        <p className="lc-lede">
          From a deployment request to a live Kafka estate, keep changes reviewable and investigate what actually
          happens.
        </p>
        <ol className="lc-steps">
          <li>
            <span className="lc-step-n">01</span>
            <span>
              <span className="lc-step-title">Plan &amp; investigate</span>
              <span className="lc-step-body">Prepare a Git change or assess operational evidence.</span>
            </span>
          </li>
          <li>
            <span className="lc-step-n">02</span>
            <span>
              <span className="lc-step-title">Review &amp; deploy</span>
              <span className="lc-step-body">Your team approves changes. Your GitOps pipeline applies them.</span>
            </span>
          </li>
          <li>
            <span className="lc-step-n">03</span>
            <span>
              <span className="lc-step-title">Verify independently</span>
              <span className="lc-step-body">
                A merged PR is not proof of apply, live configuration or application recovery.
              </span>
            </span>
          </li>
        </ol>
        <div className="lc-approve-row">
          <button
            type="button"
            className="lc-approve"
            aria-pressed={approved}
            aria-controls={ids.status}
            onClick={() => setApproved((value) => !value)}
          >
            {approved ? "Reset example" : "Illustrate approval →"}
          </button>
          {/* Visual mirror of the diagram status for stacked layouts; the single live region stays in the footer. */}
          <span className={`lc-status lc-status-mirror${approved ? " is-approved" : ""}`} aria-hidden="true">
            <span className="lc-status-dot" />
            {status}
          </span>
        </div>
        <p className="lc-note">Example workflow · no live changes</p>
      </div>

      <figure
        className={`lc-panel${approved ? " is-approved" : ""}${paused ? " is-paused" : ""}`}
        aria-describedby={ids.desc}
      >
        <div className="lc-panel-head">
          <span className="lc-panel-cap">Sariva · the operational lifecycle</span>
          {!reducedMotion && (
            <button
              type="button"
              className="lc-pause"
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? "Resume motion" : "Pause motion"}
            </button>
          )}
        </div>

        <p id={ids.desc} className="sr-only">
          Conceptual diagram, not a live system. Deploy intent from Git and configuration, and live signals from logs
          and metrics, flow into Sariva, which plans changes or investigates evidence. Investigation alone does not
          request approval or change anything. A proposed change goes to team review, the approval gate. Only after
          your team approves would your GitOps pipeline apply it to the Kafka estate. Live state from the Kafka estate
          returns as independent live-state evidence, separate from deployment status.
        </p>

        <div className="lc-stage" aria-hidden="true">
          <svg className="lc-svg" viewBox="0 0 620 368" focusable="false">
            <defs>
              {(
                [
                  [ids.change, "#2A48F0"],
                  [ids.pending, "#8ca4ce"],
                  [ids.evidence, "#1484AE"],
                ] as const
              ).map(([id, fill]) => (
                <marker
                  key={id}
                  id={id}
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="8"
                  markerHeight="8"
                  markerUnits="userSpaceOnUse"
                  orient="auto"
                >
                  <path d="M0 0.8L9.5 5 0 9.2z" fill={fill} />
                </marker>
              ))}
              <clipPath id={ids.clip}>
                <circle cx="252" cy="177" r="47" />
              </clipPath>
            </defs>

            <g className="lc-guides">
              <circle cx="252" cy="177" r="96" />
              <circle cx="252" cy="177" r="115" />
              <path d="M252 47V307M123 177H381" />
            </g>

            <path className="lc-path lc-path-change" d={PATHS.intent} markerEnd={`url(#${ids.change})`} />
            <path className="lc-path lc-path-change" d={PATHS.proposal} markerEnd={`url(#${ids.change})`} />
            <path className="lc-path lc-path-evidence" d={PATHS.signals} markerEnd={`url(#${ids.evidence})`} />
            <path className={`lc-path lc-path-${downstream}`} d={PATHS.apply} markerEnd={`url(#${downstreamMarker})`} />
            <path className={`lc-path lc-path-${downstream}`} d={PATHS.live} markerEnd={`url(#${downstreamMarker})`} />
            <path className="lc-path lc-path-evidence" d={PATHS.feedback} markerEnd={`url(#${ids.evidence})`} />

            {!reducedMotion && (
              <g className="lc-pulses">
                <path className="lc-pulse lc-pulse-change" d={PATHS.intent} />
                <path className="lc-pulse lc-pulse-change lc-pulse-late" d={PATHS.proposal} />
                <path className="lc-pulse lc-pulse-evidence" d={PATHS.signals} />
                <path className="lc-pulse lc-pulse-evidence lc-pulse-late" d={PATHS.feedback} />
                {approved && (
                  <>
                    <path className="lc-pulse lc-pulse-change lc-pulse-down" d={PATHS.apply} />
                    <path className="lc-pulse lc-pulse-change lc-pulse-down lc-pulse-late" d={PATHS.live} />
                  </>
                )}
              </g>
            )}

            <text x="346" y="93" textAnchor="middle" className="lc-path-label lc-path-label-proposed lc-halo">
              proposed
            </text>

            <circle cx="252" cy="177" r="48" className="lc-hub" />
            <image
              href="/sariva-mark.svg"
              x="210"
              y="135"
              width="84"
              height="84"
              clipPath={`url(#${ids.clip})`}
              preserveAspectRatio="xMidYMid meet"
            />
            <text x="264" y="243" textAnchor="middle" className="lc-hub-name">
              Sariva
            </text>
            <text x="266" y="260" textAnchor="middle" className="lc-node-sub lc-halo">
              Plan · investigate
            </text>

            <SvgNode x={27} y={65} w={133} h={56} icon="doc" title="Deploy intent" sub="Git · config" />
            <SvgNode x={27} y={229} w={133} h={56} icon="signal" title="Live signals" sub="Logs · metrics" />
            <SvgNode x={384} y={73} w={164} h={53} icon="shield" title="Team review" sub="Approval gate" variant="gate" />
            <SvgNode
              x={384}
              y={168}
              w={164}
              h={53}
              icon="branch"
              title="GitOps pipeline"
              sub="Apply changes"
              variant={downstreamVariant}
            />
            <SvgNode
              x={384}
              y={263}
              w={164}
              h={53}
              icon="kafka"
              title="Kafka estate"
              sub="Live state"
              variant={downstreamVariant}
            />

            <text x="220" y="345" textAnchor="middle" className="lc-path-label lc-path-label-evidence">
              Independent live-state evidence
            </text>
          </svg>

          {/* Native layout for narrow screens (replaces the scaled SVG). */}
          <div className="lc-mobile">
            <div className="lc-m-sources">
              <MobileNode icon="doc" title="Deploy intent" sub="Git · config" />
              <MobileNode icon="signal" title="Live signals" sub="Logs · metrics" />
            </div>
            <div className="lc-m-join">
              <span className="lc-m-join-a" />
              <span className="lc-m-join-b" />
            </div>
            <MobileNode hub title="Sariva" sub="Plan changes or investigate evidence" />
            <MobileLink kind="change" label="proposed change" />
            <MobileNode icon="shield" title="Team review" sub="Human approval required" variant="gate" />
            <MobileLink kind={downstream} label={approved ? "approval illustrated" : "after approval"} />
            <MobileNode icon="branch" title="GitOps pipeline" sub="Apply approved changes" variant={downstreamVariant} />
            <MobileLink kind={downstream} />
            <MobileNode icon="kafka" title="Kafka estate" sub="Verify actual live state" variant={downstreamVariant} />
            <div className="lc-m-feedback">
              <span className="lc-m-feedback-arrow">↺</span>
              Independent live-state evidence returns to live signals, separate from deployment status
            </div>
          </div>
        </div>

        <figcaption className="lc-panel-foot">
          <span className="lc-legend">
            <span className="lc-legend-item">
              <span className="lc-swatch lc-swatch-change" aria-hidden="true" />
              Change path
            </span>
            <span className="lc-legend-item">
              <span className="lc-swatch lc-swatch-evidence" aria-hidden="true" />
              Evidence path
            </span>
          </span>
          <span id={ids.status} className="lc-status" role="status" aria-live="polite">
            <span className="lc-status-dot" aria-hidden="true" />
            {status}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
