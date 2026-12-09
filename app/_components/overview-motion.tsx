"use client";

import { useEffect, useRef } from "react";
import { Icon, type IconName } from "./icons";
import styles from "./overview-motion.module.css";

const lanes = ["GitOps deployment", "AI-powered SRE"];
const nodes: { label: string; detail?: string; icon: IconName; lane: number; start: number; end: number }[] = [
  { label: "Deployment intent", icon: "git", lane: 0, start: .06, end: .39 },
  { label: "Kafka metrics", icon: "pulse", lane: 1, start: .04, end: .37 },
  { label: "Application logs", icon: "logs", lane: 1, start: .14, end: .48 },
  { label: "Configuration", icon: "config", lane: 1, start: .24, end: .59 },
  { label: lanes[0], detail: "Terraform pull request → Team review", icon: "code", lane: 0, start: .49, end: .75 },
  { label: lanes[1], detail: "Operational evidence → Assessment", icon: "inspect", lane: 1, start: .67, end: .89 },
];
const captions = [
  ["Reading the change request", "Preparing the Terraform proposal", "Sending the pull request for review", "Awaiting team review"],
  ["Reading metrics, logs and configuration", "Correlating the evidence", "Preparing the assessment", "Assessment ready for review"],
];
const duration = 8400;

function connector(index: number, node: DOMRect, hub: DOMRect, core: DOMRect, scene: DOMRect, stacked: boolean) {
  const outgoing = Boolean(nodes[index].detail);
  const centerX = hub.x + hub.width / 2 - scene.x;
  const centerY = hub.y + hub.height / 2 - scene.y;
  const nodeX = node.x + node.width / 2 - scene.x;
  const nodeY = node.y + node.height / 2 - scene.y;

  if (stacked) {
    const top = hub.top - scene.y;
    // The first row reaches the hub via the gutters around the second row.
    if (index < 2) {
      const left = index === 0;
      const side = left ? -6 : scene.width + 6;
      const from = (left ? node.left : node.right) - scene.x;
      return `M ${from} ${nodeY} H ${side} V ${top - 19} Q ${side} ${top - 13} ${side + (left ? 6 : -6)} ${top - 13} H ${centerX} V ${top + 4}`;
    }
    const fromX = outgoing ? centerX : nodeX;
    const fromY = (outgoing ? core.bottom + 2 : node.bottom) - scene.y;
    const toX = outgoing ? nodeX : centerX;
    const toY = outgoing ? node.top - scene.y : top + 4;
    const mid = (fromY + toY) / 2;
    return `M ${fromX} ${fromY} C ${fromX} ${mid} ${toX} ${mid} ${toX} ${toY}`;
  }

  const fromX = (outgoing ? hub.right - 8 : node.right) - scene.x;
  const toX = (outgoing ? node.left : hub.left + 8) - scene.x;
  const fromY = outgoing ? centerY + (index === 4 ? -8 : 8) : nodeY;
  const toY = outgoing ? nodeY : centerY + (index - 1.5) * 7;
  const mid = (fromX + toX) / 2;
  return `M ${fromX} ${fromY} C ${mid} ${fromY} ${mid} ${toY} ${toX} ${toY}`;
}

function Card({ index }: { index: number }) {
  const { icon, label, detail } = nodes[index];
  return (
    <div className={styles.card} data-node="">
      <Icon name={icon} />
      {detail ? <div><strong>{label}</strong><small>{detail}</small></div> : <><span>{label}</span><i aria-hidden="true" /></>}
    </div>
  );
}

export function OverviewMotion() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current!;
    const scene = root.querySelector<HTMLElement>("[data-scene]")!;
    const hub = root.querySelector<HTMLElement>("[data-mark]")!;
    const core = hub.parentElement!;
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-workflow]"));
    const pause = root.querySelector<HTMLButtonElement>("[data-playback]")!;
    const caption = root.querySelector<HTMLElement>("[data-caption]")!;
    const counter = root.querySelector<HTMLElement>("[data-counter]")!;
    const receipts = Array.from(root.querySelectorAll<HTMLElement>("[data-receipt]"));
    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-node]"));
    const routes = Array.from(root.querySelectorAll<SVGGElement>("[data-route]")).map((group) => ({
      path: group.querySelector("path")!,
      trace: group.querySelectorAll("path")[1],
      marker: group.querySelector("g")!,
      length: 0,
    }));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let paused = motion.matches;
    let elapsed = paused ? duration * .96 : 0;
    let previous: number | null = null;
    let frame = 0;
    let visible = false;
    let lastPhase = -1;

    function draw() {
      const lane = Math.floor(elapsed / duration);
      const t = elapsed % duration / duration;
      const phase = t < nodes[lane ? 3 : 0].end ? 0 : t < nodes[lane + 4].start ? 1 : t < nodes[lane + 4].end ? 2 : 3;
      if (lastPhase !== lane * 4 + phase) {
        lastPhase = lane * 4 + phase;
        root.dataset.lane = String(lane);
        tabs.forEach((tab, i) => tab.setAttribute("aria-pressed", String(i === lane)));
        caption.textContent = captions[lane][phase];
        counter.textContent = `0${phase + 1} / 04`;
      }
      routes.forEach(({ path, trace, marker, length }, i) => {
        const node = nodes[i];
        const active = node.lane === lane && t >= node.start;
        const moving = active && t < node.end;
        trace.style.visibility = active ? "visible" : "hidden";
        marker.style.visibility = moving ? "visible" : "hidden";
        cards[i].toggleAttribute("data-active", active && (!node.detail || t >= node.end));
        if (!active) return;
        const progress = Math.min(1, (t - node.start) / (node.end - node.start));
        trace.style.strokeDashoffset = String(1 - progress);
        trace.style.opacity = moving ? "1" : ".78";
        if (moving && length) {
          const point = path.getPointAtLength(length * progress);
          marker.setAttribute("transform", `translate(${point.x} ${point.y})`);
        }
      });
      receipts.forEach((bar, i) => {
        bar.hidden = lane === 0 && i > 0;
        bar.toggleAttribute("data-received", t >= nodes[lane ? i + 1 : 0].end);
      });
    }

    function layout() {
      const area = scene.getBoundingClientRect();
      const mark = hub.getBoundingClientRect();
      const brand = core.getBoundingClientRect();
      const stacked = getComputedStyle(scene).getPropertyValue("--stacked").trim() === "1";
      routes.forEach((route, i) => {
        const d = connector(i, cards[i].getBoundingClientRect(), mark, brand, area, stacked);
        route.path.setAttribute("d", d);
        route.trace.setAttribute("d", d);
        route.length = route.path.getTotalLength();
      });
      draw();
    }

    function tick(now: number) {
      if (previous !== null) elapsed = (elapsed + now - previous) % (duration * 2);
      previous = now;
      draw();
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      previous = null;
      pause.textContent = paused ? "Play" : "Pause";
      pause.setAttribute("aria-label", paused ? "Play overview animation" : "Pause overview animation");
      draw();
      if (!paused && visible && !document.hidden) frame = requestAnimationFrame(tick);
    }
    function select(event: Event) {
      const tab = event.currentTarget as HTMLButtonElement;
      elapsed = (Number(tab.dataset.workflow) + (paused ? .96 : 0)) * duration;
      sync();
    }
    function toggle() { paused = !paused; sync(); }
    function preference() {
      paused = motion.matches;
      if (paused) elapsed = (Math.floor(elapsed / duration) + .96) * duration;
      sync();
    }

    const resize = new ResizeObserver(layout);
    [scene, core, ...cards].forEach((item) => resize.observe(item));
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    visibility.observe(root);
    tabs.forEach((tab) => tab.addEventListener("click", select));
    pause.addEventListener("click", toggle);
    motion.addEventListener("change", preference);
    document.addEventListener("visibilitychange", sync);
    layout();
    sync();
    root.dataset.ready = "";
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", preference);
      pause.removeEventListener("click", toggle);
      tabs.forEach((tab) => tab.removeEventListener("click", select));
    };
  }, []);

  return (
    <figure id="workflow-overview" ref={ref} className={styles.overview} data-lane="0" aria-label="Illustrative GitOps and AI-powered SRE workflows">
      <div className={styles.controls}>
        <div className={styles.tabs} role="group" aria-label="Choose workflow">
          {lanes.map((label, i) => <button key={label} type="button" aria-pressed={i === 0} data-workflow={i}>{label}</button>)}
        </div>
        <button type="button" data-playback="">Pause</button>
      </div>
      <div className={styles.scene} data-scene="">
        <svg className={styles.wires} aria-hidden="true">
          {nodes.map((node) => (
            <g key={node.label} data-route="">
              <path className={styles.wire} />
              <path className={styles.trace} pathLength="1" strokeDasharray="1" />
              <g className={styles.marker}>
                <circle r="9" fill="#0a1429" stroke="currentColor" strokeWidth="1.25" />
                {node.lane === 0 ? <rect x="-3.8" y="-3.8" width="7.6" height="7.6" rx="1" transform="rotate(45)" /> : <circle r="4.1" />}
              </g>
            </g>
          ))}
        </svg>
        <div className={styles.inputs}>{[0, 1, 2, 3].map(i => <Card index={i} key={i} />)}</div>
        <div className={styles.core}>
          <div className={styles.mark} data-mark="">
            <img src="/sariva-mark.svg" alt="" width="80" height="80" />
          </div>
          <img className={styles.wordmark} src="/sariva-wordmark-light.svg" alt="Sariva" width="140" height="42" />
          <svg className={styles.rings} viewBox="0 0 260 78" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="overview-ring-edge" x2="0.85" y2="1" gradientUnits="objectBoundingBox">
                <stop stopColor="#b7daff" />
                <stop offset=".38" stopColor="#6488cc" />
                <stop offset="1" stopColor="#55a9c4" />
              </linearGradient>
            </defs>
            {[{ rx: 124, ry: 29 }, { rx: 93, ry: 21 }, { rx: 63, ry: 13 }].map(({ rx, ry }) => (
              <g key={rx}>
                <path
                  fill="#253e63"
                  d={`M ${130 - rx} 38 a ${rx} ${ry} 0 0 0 ${2 * rx} 0 v 3 a ${rx} ${ry} 0 0 1 ${-2 * rx} 0 Z`}
                />
                <ellipse cx="130" cy="38" rx={rx} ry={ry} fill="none" stroke="url(#overview-ring-edge)" strokeWidth="1.5" />
              </g>
            ))}
          </svg>
          <div className={styles.receipts} aria-hidden="true">{[0, 1, 2].map(i => <i key={i} data-receipt="" hidden={i > 0} />)}</div>
        </div>
        <div className={styles.outputs}><Card index={4} /><Card index={5} /></div>
      </div>
      <figcaption className={styles.status}><span data-counter="">01 / 04</span><span data-caption="">Reading the change request</span></figcaption>
    </figure>
  );
}
