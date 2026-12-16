"use client";

import { useEffect, useRef } from "react";
import { Icon, type IconName } from "./icons";
import styles from "./overview-motion.module.css";

const lanes = ["GitOps deployment", "AI-powered SRE"];
const nodes: { label: string; detail?: string; description?: string; icon: IconName; lane: number; start: number; end: number }[] = [
  { label: "Deployment intent", description: "Requested infrastructure change", icon: "git", lane: 0, start: .06, end: .39 },
  { label: "Kafka metrics", description: "Traffic, offsets and lag", icon: "pulse", lane: 1, start: .04, end: .37 },
  { label: "Application logs", description: "Approved log evidence", icon: "logs", lane: 1, start: .14, end: .48 },
  { label: "Configuration", description: "Client and Kafka settings", icon: "config", lane: 1, start: .24, end: .59 },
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
      return `M ${from} ${nodeY} H ${side} V ${top - 19} Q ${side} ${top - 13} ${side + (left ? 6 : -6)} ${top - 13} H ${centerX} V ${top - 2}`;
    }
    const fromX = outgoing ? centerX : nodeX;
    const fromY = (outgoing ? core.bottom + 2 : node.bottom) - scene.y;
    const toX = outgoing ? nodeX : centerX;
    const toY = outgoing ? node.top - scene.y : top - 2;
    const mid = (fromY + toY) / 2;
    return `M ${fromX} ${fromY} C ${fromX} ${mid} ${toX} ${mid} ${toX} ${toY}`;
  }

  // Like the access diagram, signals converge into a clean shared trunk
  // before entering the Sariva hub; results fan out from its opposite edge.
  const fromX = (outgoing ? hub.right : node.right) - scene.x;
  const toX = (outgoing ? node.left - 2 : hub.left - 2) - scene.x;
  const mid = (fromX + toX) / 2;
  if (outgoing) {
    const bend = mid + (toX - mid) * .55;
    return `M ${fromX} ${centerY} H ${mid} C ${bend} ${centerY} ${bend} ${nodeY} ${toX} ${nodeY}`;
  }
  const bend = fromX + (mid - fromX) * .6;
  return `M ${fromX} ${nodeY} C ${bend} ${nodeY} ${bend} ${centerY} ${mid} ${centerY} H ${toX}`;
}

function Card({ index }: { index: number }) {
  const { icon, label, detail, description, lane } = nodes[index];
  return (
    <div className={styles.card} data-node="" data-flow-lane={lane}>
      <span className={styles.tile}><Icon name={icon} /></span>
      <div className={styles.cardText}><strong>{label}</strong><small>{detail ?? description}</small></div>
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
    const wires = Array.from(root.querySelectorAll<SVGPathElement>("[data-wire]"));
    const beams = Array.from(root.querySelectorAll<SVGPathElement>("[data-beam]"));
    const routes = Array.from(root.querySelectorAll<SVGGElement>("[data-route]")).map((group, i) => ({
      path: wires[i],
      trace: group.querySelector("path")!,
      beam: beams[i],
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
      routes.forEach(({ trace, beam, length }, i) => {
        const node = nodes[i];
        const active = node.lane === lane && t >= node.start;
        const moving = active && t < node.end;
        trace.style.visibility = active ? "visible" : "hidden";
        beam.style.visibility = moving ? "visible" : "hidden";
        cards[i].toggleAttribute("data-active", active && (!node.detail || t >= node.end));
        if (!active) return;
        const progress = Math.min(1, (t - node.start) / (node.end - node.start));
        trace.style.strokeDashoffset = String(1 - progress);
        trace.style.opacity = moving ? "1" : ".78";
        if (moving && length) {
          // A short illuminated dash follows the route, as in the access diagram.
          beam.style.strokeDashoffset = String(-Math.max(0, length * progress - 3));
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
        route.beam.setAttribute("d", d);
        route.length = route.path.getTotalLength();
        // One six-unit pulse, with a gap longer than the entire route.
        route.beam.style.strokeDasharray = `6 ${route.length + 6}`;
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
          <defs>
            <marker id="overview-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
              <path d="M0 0 10 5 0 10z" fill="#56799d" />
            </marker>
            <marker id="overview-active-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
              <path d="M0 0 10 5 0 10z" fill="context-stroke" />
            </marker>
          </defs>
          {/* Paint the entire static network first so an inactive wire cannot cover an active shared trunk. */}
          {nodes.map((node) => (
            <g key={node.label} data-flow-lane={node.lane}>
              <path data-wire="" className={styles.wire} markerEnd="url(#overview-arrow)" />
            </g>
          ))}
          {nodes.map((node) => (
            <g key={node.label} data-route="">
              <path className={styles.trace} pathLength="1" strokeDasharray="1" markerEnd="url(#overview-active-arrow)" />
            </g>
          ))}
          {/* Draw moving pulses last, above every route's static and active stroke. */}
          {nodes.map((node) => (
            <path key={node.label} data-beam="" className={styles.beam} />
          ))}
        </svg>
        <div className={styles.inputs}>{[0, 1, 2, 3].map(i => <Card index={i} key={i} />)}</div>
        <div className={styles.core}>
          <div className={styles.hub} data-mark="">
            <svg className={styles.rings} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
              <circle className={styles.outerRing} cx="100" cy="100" r="98" />
              <circle className={styles.middleRing} cx="100" cy="100" r="80" />
              <circle className={styles.ringArc} cx="100" cy="100" r="80" pathLength="100" strokeDasharray="20 80" transform="rotate(55 100 100)" />
              <circle className={styles.disc} cx="100" cy="100" r="65" />
            </svg>
            <img className={styles.symbol} src="/sariva-mark.svg" alt="" width="128" height="128" />
          </div>
          <strong className={styles.hubName}>Sariva</strong>
          <div className={styles.receipts} aria-hidden="true">
            {[0, 1, 2].map(i => <i key={i} data-receipt="" hidden={i > 0} />)}
          </div>
        </div>
        <div className={styles.outputs}><Card index={4} /><Card index={5} /></div>
      </div>
      <figcaption className={styles.status}><span data-counter="">01 / 04</span><span data-caption="">Reading the change request</span><span className={styles.illustrative}>Illustrative workflow</span></figcaption>
    </figure>
  );
}
