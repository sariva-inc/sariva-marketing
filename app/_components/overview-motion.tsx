"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Icon } from "./icons";
import styles from "./overview-motion.module.css";

/**
 * Homepage hero: one workflow at a time, told as request → Sariva → result, with the lifecycle underneath.
 * Synthetic example values only; the wording reuses claims already made on the site.
 */
type Flow = {
  tab: string;
  /** Tab label on narrow phones. */
  short: string;
  stages: [string, string, string, string];
  /** Fractions of the pass at which the cards reveal their next detail. */
  beats: number[];
  /** Sariva's mark shows as "working" between these fractions of the pass. */
  working: [number, number];
};

const flows: Flow[] = [
  {
    tab: "GitOps deployment",
    short: "GitOps",
    stages: ["You ask in team chat", "Sariva opens a pull request", "Your team merges, CI applies", "Sariva checks live state"],
    beats: [0.06, 0.34, 0.4, 0.46, 0.52, 0.62, 0.72, 0.86],
    working: [0.2, 0.52],
  },
  {
    tab: "AI-powered SRE",
    short: "AI SRE",
    stages: ["You ask in team chat", "Sariva reads signals, read-only", "Sariva correlates the evidence", "Answer with the next check"],
    beats: [0.06, 0.3, 0.38, 0.46, 0.54, 0.62, 0.8],
    working: [0.2, 0.56],
  },
];

/** One pass through a workflow, in milliseconds. */
const DURATION = 10000;
/** Where each lifecycle stage starts, as a fraction of the pass. */
const STAGE_AT = [0, 0.22, 0.52, 0.78, 1];
/** Where a stage jump lands: the end of that stage, so its details are complete. */
const JUMP_TO = [0.215, 0.515, 0.775, 0.999];
const WIRE_IN: [number, number] = [0.08, 0.22];
const WIRE_OUT: [number, number] = [0.24, 0.34];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const span = (t: number, [a, b]: [number, number]) => clamp((t - a) / (b - a));
const stageAt = (t: number) => (t < STAGE_AT[1] ? 0 : t < STAGE_AT[2] ? 1 : t < STAGE_AT[3] ? 2 : 3);
const beatAt = (t: number, beats: number[]) => beats.filter((b) => t >= b).length;

/** A row that keeps its space and shows a placeholder bar until it is revealed. */
function Slot({ on, className, children }: { on: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={`${styles.slot} ${className ?? ""}`} data-on={on ? "" : undefined}>
      {children}
    </div>
  );
}

function ChatRequest({ lane, beat }: { lane: number; beat: number }) {
  const gitops = lane === 0;
  return (
    <div className={styles.request} data-card="in" data-on={beat >= 1 ? "" : undefined}>
      <div className={styles.cardHead}>
        <span className={styles.avatar} aria-hidden="true">
          {gitops ? "PE" : "OC"}
        </span>
        <div>
          <strong>{gitops ? "#kafka-platform" : "#orders-oncall"}</strong>
          <small>{gitops ? "Platform engineer" : "On-call engineer"}</small>
        </div>
      </div>
      {beat >= 1 ? (
        <p className={styles.message}>
          <span className={styles.mention}>@Sariva</span>{" "}
          {gitops
            ? "create orders.events.v1 in test with 3 partitions and 7-day retention."
            : "why is orders-consumer falling behind?"}
        </p>
      ) : (
        <p className={styles.typing} aria-hidden="true">
          <i />
          <i />
          <i />
        </p>
      )}
    </div>
  );
}

const prStatus = ["Writing", "Writing", "Writing", "Writing", "Writing", "Open", "Merged", "Applied", "Verified"];
/** Lifecycle rows inside the pull request: [shown from beat, done from beat, pending text, done text]. */
const prRows: [number, number, string, string][] = [
  [5, 6, "Waiting for your team’s review", "Approved and merged by your team"],
  [6, 7, "Your CI is applying the change", "Applied by your CI"],
  [7, 8, "Checking live state", "Live state matches the request"],
];

function PullRequestResult({ beat }: { beat: number }) {
  return (
    <>
      <div className={styles.cardHead}>
        <span className={styles.glyph} aria-hidden="true">
          <Icon name="git" />
        </span>
        <div>
          <strong>Pull request #214</strong>
          <small>kafka-infra · test</small>
        </div>
        <em className={styles.pill} data-final={beat >= 8 ? "" : undefined}>
          {prStatus[beat]}
        </em>
      </div>
      <p className={styles.resultTitle}>Create topic orders.events.v1</p>
      <div className={styles.diff} aria-hidden="true">
        <Slot on={beat >= 2}>
          <code>+ topic_name       = &quot;orders.events.v1&quot;</code>
        </Slot>
        <Slot on={beat >= 3}>
          <code>+ partitions_count = 3</code>
        </Slot>
        <Slot on={beat >= 4}>
          <code>+ retention.ms     = 604800000</code>
        </Slot>
      </div>
      <ul className={styles.checks}>
        {prRows.map(([from, done, pending, finished]) => (
          <li key={finished}>
            <Slot on={beat >= from}>
              <span data-done={beat >= done ? "" : undefined}>
                {beat >= done ? <Icon name="check" /> : <i aria-hidden="true" />}
                {beat >= done ? finished : pending}
              </span>
            </Slot>
          </li>
        ))}
      </ul>
    </>
  );
}

const signals = ["Consumer lag", "Application logs", "Group metadata"];

function AnswerResult({ beat }: { beat: number }) {
  return (
    <>
      <div className={styles.cardHead}>
        <span className={styles.glyph} aria-hidden="true">
          <Icon name="chat" />
        </span>
        <div>
          <strong>Sariva</strong>
          <small>Reply in #orders-oncall</small>
        </div>
        <em className={styles.pill} data-final={beat >= 7 ? "" : undefined}>
          Read-only
        </em>
      </div>
      <ul className={styles.signals}>
        {signals.map((label, i) => (
          <li key={label} data-read={beat >= i + 2 ? "" : undefined}>
            {beat >= i + 2 ? <Icon name="check" /> : <i aria-hidden="true" />}
            {label}
          </li>
        ))}
      </ul>
      <Slot on={beat >= 5}>
        <p className={styles.resultTitle}>Backlog grows because arrivals exceed processing.</p>
      </Slot>
      <Slot on={beat >= 6}>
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
      </Slot>
      <Slot on={beat >= 7} className={styles.note}>
        <span>
          <b>Next check:</b> compare rates with a healthy window.
        </span>
      </Slot>
    </>
  );
}

export function OverviewMotion() {
  const rootRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [lane, setLane] = useState(0);
  const [stage, setStage] = useState(0);
  const [beat, setBeat] = useState(0);
  const [working, setWorking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ended, setEnded] = useState(false);
  const [ready, setReady] = useState(false);

  // Mutable playback state read by the animation loop.
  const live = useRef({ lane: 0, t: 0, paused: false, auto: true, visible: false, prev: null as number | null });
  const lengths = useRef<number[]>([0, 0]);
  const frame = useRef(0);

  /** Paints the current moment: wire traces and travelling markers, stage and tab progress, revealed details. */
  const paint = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const { t, lane: current } = live.current;
    const flow = flows[current];
    root.querySelectorAll<SVGGElement>("[data-route]").forEach((group, i) => {
      const progress = span(t, i === 0 ? WIRE_IN : WIRE_OUT);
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
    });
    root.querySelectorAll<HTMLElement>("[data-fill]").forEach((fill, k) => {
      fill.style.transform = `scaleX(${span(t, [STAGE_AT[k], STAGE_AT[k + 1]])})`;
    });
    const tabFill = root.querySelector<HTMLElement>(`[data-tab-fill="${current}"]`);
    if (tabFill) tabFill.style.transform = `scaleX(${t})`;
    setStage(stageAt(t));
    setBeat(beatAt(t, flow.beats));
    setWorking(t >= flow.working[0] && t < flow.working[1]);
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

  // Wire geometry: one straight line from the request into Sariva's mark, one from the mark to the result.
  useLayoutEffect(() => {
    const root = rootRef.current;
    const scene = sceneRef.current;
    if (!root || !scene) return;
    const measure = () => {
      const box = scene.getBoundingClientRect();
      const hub = root.querySelector("[data-hub]")?.getBoundingClientRect();
      const input = root.querySelector('[data-card="in"]')?.getBoundingClientRect();
      const output = root.querySelector('[data-card="out"]')?.getBoundingClientRect();
      if (!hub || !input || !output || box.width === 0) return;
      root.querySelector("[data-wires]")?.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      const y = hub.top + hub.height / 2 - box.top;
      const paths = [
        `M${(input.right - box.left).toFixed(1)} ${y.toFixed(1)}H${(hub.left - box.left + 4).toFixed(1)}`,
        `M${(hub.right - box.left - 4).toFixed(1)} ${y.toFixed(1)}H${(output.left - box.left).toFixed(1)}`,
      ];
      root.querySelectorAll<SVGGElement>("[data-route]").forEach((group, i) => {
        group.querySelectorAll("path").forEach((path) => path.setAttribute("d", paths[i]));
        lengths.current[i] = group.querySelector<SVGPathElement>("[data-base]")?.getTotalLength() ?? 0;
      });
      paint();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(scene);
    root.querySelectorAll("[data-hub], [data-card]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lane, paint]);

  useEffect(() => {
    const root = rootRef.current!;
    const s = live.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyPreference = () => {
      if (motion.matches) {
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
          <span>{playbackLabel}</span>
        </button>
      </div>

      <div className={styles.panel} id="overview-panel" role="tabpanel" aria-labelledby={`overview-tab-${lane}`}>
        <div className={styles.scene} ref={sceneRef}>
          <svg className={styles.wires} data-wires="" aria-hidden="true">
            {[0, 1].map((i) => (
              <g key={i} data-route="">
                <path className={styles.wire} data-base="" />
                <path className={styles.trace} data-trace="" pathLength="1" strokeDasharray="1" />
                <g className={styles.marker} data-marker="">
                  <circle r="9" className={styles.markerHalo} />
                  <circle r="3.5" />
                </g>
              </g>
            ))}
          </svg>

          <div className={styles.side} key={`in-${lane}`}>
            <ChatRequest lane={lane} beat={beat} />
          </div>

          <div className={styles.core} data-working={working ? "" : undefined} data-done={stage === 3 ? "" : undefined}>
            <div className={styles.hub} data-hub="">
              <span className={styles.ring} aria-hidden="true" />
              <span className={styles.ring} aria-hidden="true" />
              <span className={styles.arc} aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.mark} src="/sariva-mark.svg" alt="Sariva" width="136" height="136" />
            </div>
          </div>

          <div className={styles.side} key={`out-${lane}`}>
            <div className={styles.result} data-card="out" data-on={beat >= 2 ? "" : undefined}>
              {lane === 0 ? <PullRequestResult beat={beat} /> : <AnswerResult beat={beat} />}
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <ol className={styles.stages} aria-label={`${flow.tab}, step by step`}>
            {flow.stages.map((label, k) => (
              <li key={label} data-state={k < stage ? "done" : k === stage ? "now" : "todo"}>
                <button type="button" onClick={() => jumpTo(k)} aria-current={k === stage ? "step" : undefined}>
                  <span className={styles.stageTrack} aria-hidden="true">
                    <span data-fill="" />
                  </span>
                  <span className={styles.stageNum}>{k < stage ? <Icon name="check" /> : k + 1}</span>
                  <span className={styles.stageLabel}>{label}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className={styles.caption} aria-hidden="true">
            <span>{stage + 1} of 4</span>
            {flow.stages[stage]}
          </p>
        </div>
      </div>
      <figcaption className={styles.disclaimer}>Illustrative example with synthetic data.</figcaption>
    </figure>
  );
}
