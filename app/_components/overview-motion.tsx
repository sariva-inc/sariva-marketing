"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { Icon, type IconName } from "./icons";
import styles from "./overview-motion.module.css";

/**
 * Homepage hero: one workflow at a time. Each tab has its own inputs, its own step track and its own output,
 * so nothing on screen belongs to the other workflow. Synthetic example values only.
 */
type Flow = {
  tab: string;
  /** Tab label on narrow phones. */
  short: string;
  inputsCap: string;
  inputs: { icon: IconName; label: string; detail: string }[];
  hubCap: string;
  outputCap: string;
  steps: [string, string, string, string];
};

const flows: Flow[] = [
  {
    tab: "GitOps deployment",
    short: "GitOps",
    inputsCap: "Change request",
    inputs: [
      { icon: "chat", label: "Deployment request", detail: "“Create orders.events.v1 in test”" },
      { icon: "git", label: "Repository context", detail: "Your Terraform · test environment" },
      { icon: "config", label: "Proposed settings", detail: "3 partitions · 7-day retention" },
    ],
    hubCap: "Prepares the change",
    outputCap: "Pull request for your team",
    steps: ["Read the request", "Prepare the change", "Open a pull request", "Wait for team review"],
  },
  {
    tab: "AI-powered SRE",
    short: "AI SRE",
    inputsCap: "Signals you authorize",
    inputs: [
      { icon: "pulse", label: "Kafka metrics", detail: "Consumer lag rising" },
      { icon: "logs", label: "Application logs", detail: "Processing warnings" },
      { icon: "kafka", label: "Kafka metadata", detail: "Consumer group · partitions" },
    ],
    hubCap: "Correlates the evidence",
    outputCap: "Assessment in team chat",
    steps: ["Read the signals", "Correlate the evidence", "Prepare the assessment", "Answer in team chat"],
  },
];

/** One pass through a workflow, in milliseconds. */
const DURATION = 9000;
/** Where each of the four steps starts, as a fraction of the pass. */
const STEP_AT = [0, 0.4, 0.55, 0.75, 1];
/** Each input wire traces over this fraction of the pass, staggered. */
const INPUT_SPAN = 0.2;
const inputStart = (i: number) => 0.03 + i * 0.08;
const OUTPUT_START = 0.55;
const OUTPUT_SPAN = 0.17;
/** Where a step jump lands: the end of that step, so its visuals are complete. */
const JUMP_TO = [0.395, 0.545, 0.745, 0.999];

type Phase = "idle" | "build" | "done";
const stepAt = (t: number) => (t < STEP_AT[1] ? 0 : t < STEP_AT[2] ? 1 : t < STEP_AT[3] ? 2 : 3);
const phaseAt = (t: number): Phase => (t < OUTPUT_START ? "idle" : t < STEP_AT[3] ? "build" : "done");
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Smooth horizontal S-curve. */
const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const mx = (x1 + x2) / 2;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}C${mx.toFixed(1)} ${y1.toFixed(1)} ${mx.toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};

function PullRequestOutput({ phase }: { phase: Phase }) {
  return (
    <>
      <div className={styles.outHead}>
        <Icon name="git" />
        <span>Pull request #214</span>
        <em className={styles.badge}>{phase === "done" ? "Awaiting review" : "Opening"}</em>
      </div>
      <strong className={styles.outTitle}>Create topic orders.events.v1 in test</strong>
      <div className={styles.diff} aria-hidden="true">
        <code>+ partitions_count = 3</code>
        <code>+ retention.ms     = 604800000</code>
      </div>
      <ol className={styles.track}>
        <li data-now="">Team review</li>
        <li>Merge</li>
        <li>CI apply</li>
        <li>Verify</li>
      </ol>
      <p className={styles.outFoot}>Nothing changes in Kafka until your team merges and your CI applies.</p>
    </>
  );
}

function AssessmentOutput({ phase }: { phase: Phase }) {
  return (
    <>
      <div className={styles.outHead}>
        <Icon name="chat" />
        <span>Team chat · on-call</span>
        <em className={styles.badge}>{phase === "done" ? "Read-only" : "Analyzing"}</em>
      </div>
      <p className={styles.question}>Why is orders-consumer falling behind?</p>
      <strong className={styles.outTitle}>Backlog grows because arrivals exceed processing.</strong>
      <dl className={styles.stats}>
        <div>
          <dt>Incoming</dt>
          <dd>1,200/min</dd>
        </div>
        <div>
          <dt>Processed</dt>
          <dd>800/min</dd>
        </div>
        <div>
          <dt>Backlog</dt>
          <dd>+400/min</dd>
        </div>
      </dl>
      <p className={styles.outFoot}>
        <b>Next check</b> Compare rates with a healthy window.
      </p>
    </>
  );
}

export function OverviewMotion() {
  const rootRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [lane, setLane] = useState(0);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [working, setWorking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ended, setEnded] = useState(false);
  const [ready, setReady] = useState(false);

  // Mutable playback state read by the animation loop.
  const live = useRef({ lane: 0, t: 0, paused: false, auto: true, visible: false, reduced: false, prev: null as number | null });
  const lengths = useRef<number[]>([0, 0, 0, 0]);
  const frame = useRef(0);

  /** Paints the current moment: wire traces, travelling markers, active cards, step and tab progress. */
  const paint = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const { t } = live.current;
    const routes = root.querySelectorAll<SVGGElement>("[data-route]");
    const cards = root.querySelectorAll<HTMLElement>("[data-input]");
    routes.forEach((group, i) => {
      const progress = i < 3 ? clamp((t - inputStart(i)) / INPUT_SPAN) : clamp((t - OUTPUT_START) / OUTPUT_SPAN);
      const trace = group.querySelector<SVGPathElement>("[data-trace]");
      const marker = group.querySelector<SVGGElement>("[data-marker]");
      const base = group.querySelector<SVGPathElement>("[data-base]");
      if (!trace || !marker || !base) return;
      trace.style.visibility = progress > 0 ? "visible" : "hidden";
      trace.style.strokeDashoffset = String(1 - progress);
      const moving = progress > 0 && progress < 1;
      marker.style.visibility = moving ? "visible" : "hidden";
      if (moving && lengths.current[i]) {
        const point = base.getPointAtLength(lengths.current[i] * progress);
        marker.setAttribute("transform", `translate(${point.x} ${point.y})`);
      }
      if (i < 3) cards[i]?.toggleAttribute("data-active", progress >= 1);
    });
    root.querySelectorAll<HTMLElement>("[data-fill]").forEach((fill, k) => {
      fill.style.transform = `scaleX(${clamp((t - STEP_AT[k]) / (STEP_AT[k + 1] - STEP_AT[k]))})`;
    });
    const tabFill = root.querySelector<HTMLElement>(`[data-tab-fill="${live.current.lane}"]`);
    if (tabFill) tabFill.style.transform = `scaleX(${t})`;
    setStep(stepAt(t));
    setPhase(phaseAt(t));
    setWorking(t >= STEP_AT[1] && t < STEP_AT[2]);
  }, []);

  const tick = useCallback(
    (now: number) => {
      const s = live.current;
      if (s.prev !== null) s.t += (now - s.prev) / DURATION;
      s.prev = now;
      if (s.t >= 1) {
        if (s.auto) {
          s.lane = 1 - s.lane;
          s.t = 0;
          setLane(s.lane);
        } else {
          // After the visitor picks a workflow, finish it and hold the final frame.
          s.t = 0.999;
          s.paused = true;
          setPaused(true);
          setEnded(true);
          paint();
          return;
        }
      }
      paint();
      frame.current = requestAnimationFrame(tick);
    },
    [paint],
  );

  const run = useCallback(() => {
    const s = live.current;
    cancelAnimationFrame(frame.current);
    s.prev = null;
    paint();
    if (!s.paused && s.visible && !document.hidden) frame.current = requestAnimationFrame(tick);
  }, [paint, tick]);

  // Wire geometry: every wire starts on a card edge and ends on the hub, at any width.
  useLayoutEffect(() => {
    const root = rootRef.current;
    const scene = sceneRef.current;
    if (!root || !scene) return;
    const measure = () => {
      const box = scene.getBoundingClientRect();
      const hub = root.querySelector("[data-hub]")?.getBoundingClientRect();
      const out = root.querySelector("[data-output]")?.getBoundingClientRect();
      const cards = Array.from(root.querySelectorAll("[data-input]")).map((el) => el.getBoundingClientRect());
      if (!hub || !out || cards.length !== 3 || box.width === 0) return;
      const svg = root.querySelector("[data-wires]");
      svg?.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      const cy = hub.top + hub.height / 2 - box.top;
      const paths = cards.map((card, i) =>
        curve(card.right - box.left, card.top + card.height / 2 - box.top, hub.left - box.left + 6, cy + (i - 1) * 12),
      );
      paths.push(curve(hub.right - box.left - 6, cy, out.left - box.left, out.top - box.top + Math.min(64, out.height / 2)));
      root.querySelectorAll<SVGGElement>("[data-route]").forEach((group, i) => {
        group.querySelectorAll("path").forEach((path) => path.setAttribute("d", paths[i]));
        lengths.current[i] = group.querySelector<SVGPathElement>("[data-base]")?.getTotalLength() ?? 0;
      });
      paint();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(scene);
    root.querySelectorAll("[data-input], [data-hub], [data-output]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lane, paint]);

  useEffect(() => {
    const root = rootRef.current!;
    const s = live.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyPreference = () => {
      s.reduced = motion.matches;
      if (s.reduced) {
        s.paused = true;
        s.t = 0.999;
        setPaused(true);
      }
      run();
    };
    const visibility = new IntersectionObserver(([entry]) => {
      s.visible = entry.isIntersecting;
      run();
    });
    visibility.observe(root);
    motion.addEventListener("change", applyPreference);
    document.addEventListener("visibilitychange", run);
    applyPreference();
    setReady(true);
    return () => {
      cancelAnimationFrame(frame.current);
      visibility.disconnect();
      motion.removeEventListener("change", applyPreference);
      document.removeEventListener("visibilitychange", run);
    };
  }, [run]);

  const selectLane = (next: number) => {
    const s = live.current;
    s.auto = false;
    s.lane = next;
    // While paused (or with reduced motion), show the finished workflow; otherwise play it from the start.
    s.t = s.paused ? 0.999 : 0;
    setEnded(false);
    setLane(next);
    run();
  };

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = 1 - lane;
    selectLane(next);
    rootRef.current?.querySelector<HTMLButtonElement>(`[data-tab="${next}"]`)?.focus();
  };

  const togglePlayback = () => {
    const s = live.current;
    if (ended) {
      s.t = 0;
      s.paused = false;
      setEnded(false);
    } else {
      s.paused = !s.paused;
      if (!s.paused && s.t >= 0.999) s.t = 0;
    }
    setPaused(s.paused);
    run();
  };

  const jumpTo = (k: number) => {
    const s = live.current;
    s.auto = false;
    s.paused = true;
    s.t = JUMP_TO[k];
    setPaused(true);
    setEnded(false);
    run();
  };

  const flow = flows[lane];
  const playbackLabel = ended ? "Replay" : paused ? "Play" : "Pause";

  return (
    <figure
      id="workflow-overview"
      ref={rootRef}
      className={styles.overview}
      data-lane={lane}
      data-ready={ready ? "" : undefined}
      aria-label="Illustrative GitOps and AI-powered SRE workflows"
    >
      <div className={styles.controls}>
        <div className={styles.tabs} role="tablist" aria-label="Choose a workflow">
          {flows.map((item, i) => (
            <button
              key={item.tab}
              type="button"
              role="tab"
              id={`overview-tab-${i}`}
              aria-selected={i === lane}
              aria-controls="overview-panel"
              tabIndex={i === lane ? 0 : -1}
              data-tab={i}
              onClick={() => selectLane(i)}
              onKeyDown={onTabKey}
            >
              <span className={styles.tabLong}>{item.tab}</span>
              <span className={styles.tabShort}>{item.short}</span>
              <span className={styles.tabTrack} aria-hidden="true">
                <span data-tab-fill={i} />
              </span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className={styles.playback}
          onClick={togglePlayback}
          aria-label={`${playbackLabel} overview animation`}
        >
          <Icon name={paused || ended ? "play" : "pause"} />
          {playbackLabel}
        </button>
      </div>

      <div
        className={styles.panel}
        id="overview-panel"
        role="tabpanel"
        aria-labelledby={`overview-tab-${lane}`}
        data-phase={phase}
        data-step={step}
      >
        <div className={styles.scene} ref={sceneRef}>
          <svg className={styles.wires} data-wires="" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <g key={i} data-route="">
                <path className={styles.wire} data-base="" />
                <path className={styles.trace} data-trace="" pathLength="1" strokeDasharray="1" />
                <g className={styles.marker} data-marker="">
                  <circle r="8" fill="#0a1429" stroke="currentColor" strokeWidth="1.25" />
                  <circle r="3.6" />
                </g>
              </g>
            ))}
          </svg>

          <div className={styles.column} key={`in-${lane}`}>
            <p className={styles.cap}>{flow.inputsCap}</p>
            <ul className={styles.inputs}>
              {flow.inputs.map((input) => (
                <li key={input.label} className={styles.card} data-input="">
                  <Icon name={input.icon} />
                  <div>
                    <strong>{input.label}</strong>
                    <small>{input.detail}</small>
                  </div>
                  <i aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.core} data-working={working ? "" : undefined}>
            <div className={styles.hubWrap}>
              <svg className={styles.rings} viewBox="0 0 280 176" aria-hidden="true" focusable="false">
                <ellipse cx="140" cy="120" rx="83" ry="29" />
                <ellipse cx="140" cy="120" rx="108" ry="41" />
                <ellipse cx="140" cy="120" rx="138" ry="52" />
              </svg>
              <div className={styles.hub} data-hub="">
                <svg className={styles.spinner} viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="47" pathLength="100" />
                </svg>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.symbol} src="/sariva-mark.svg" alt="" width="128" height="128" />
              </div>
            </div>
            <p className={styles.hubLabel}>
              <strong>Sariva</strong>
              <span>{flow.hubCap}</span>
            </p>
          </div>

          <div className={styles.column} key={`out-${lane}`}>
            <p className={styles.cap}>{flow.outputCap}</p>
            <div className={styles.output} data-output="">
              <div className={styles.skeleton} aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <div className={styles.outBody}>
                {lane === 0 ? <PullRequestOutput phase={phase} /> : <AssessmentOutput phase={phase} />}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <ol className={styles.rail} aria-label={`${flow.tab} steps`}>
            {flow.steps.map((label, k) => (
              <li key={label} data-state={k < step ? "done" : k === step ? "now" : "todo"}>
                <button type="button" onClick={() => jumpTo(k)} aria-current={k === step ? "step" : undefined}>
                  <span className={styles.railTrack} aria-hidden="true">
                    <span data-fill="" />
                  </span>
                  <span className={styles.railNum}>{k < step ? <Icon name="check" /> : `0${k + 1}`}</span>
                  <span className={styles.railLabel}>{label}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className={styles.caption} aria-hidden="true">
            <span>{`0${step + 1} / 04`}</span>
            {flow.steps[step]}
          </p>
          <p className={styles.note}>Illustrative example · synthetic data</p>
        </div>
      </div>
    </figure>
  );
}
