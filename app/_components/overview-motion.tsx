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
  const centerY = hub.y + hub.height / 2 - scene.y;
  const nodeX = node.x + node.width / 2 - scene.x;
  const nodeY = node.y + node.height / 2 - scene.y;

  if (stacked) {
    // Enter/exit the runtime horizontally even on phones, keeping the environment
    // label and the separate model-provider connection clear of workflow wires.
    const joinIn = core.top - scene.y - 17;
    const joinOut = core.bottom - scene.y + 17;
    const leftGutter = core.left - scene.x - 8;
    const rightGutter = core.right - scene.x + 8;
    const hubLeft = hub.left - scene.x - 2;
    const hubRight = hub.right - scene.x;
    if (outgoing) {
      const endY = node.top - scene.y - 2;
      return `M ${hubRight} ${centerY} H ${rightGutter - 5} Q ${rightGutter} ${centerY} ${rightGutter} ${centerY + 5} V ${joinOut - 5} Q ${rightGutter} ${joinOut} ${rightGutter - 5} ${joinOut} H ${nodeX + 5} Q ${nodeX} ${joinOut} ${nodeX} ${joinOut + 5} V ${endY}`;
    }
    const tail = `V ${centerY - 5} Q ${leftGutter} ${centerY} ${leftGutter + 5} ${centerY} H ${hubLeft}`;
    if (index < 2) {
      const side = index === 0 ? -6 : scene.width + 6;
      const from = (index === 0 ? node.left : node.right) - scene.x;
      return `M ${from} ${nodeY} H ${side} V ${joinIn} H ${leftGutter} ${tail}`;
    }
    const fromY = node.bottom - scene.y;
    return `M ${nodeX} ${fromY} C ${nodeX} ${joinIn} ${leftGutter} ${joinIn} ${leftGutter} ${joinIn} ${tail}`;
  }

  // Both junctions must sit outside the environment boundary.
  // Only the straight, shared trunk enters/exits the runtime's side ports.
  const fromX = (outgoing ? hub.right : node.right) - scene.x;
  const toX = (outgoing ? node.left - 2 : hub.left - 2) - scene.x;
  if (outgoing) {
    const split = core.right - scene.x + 8;
    const bend = (split + toX) / 2;
    return `M ${fromX} ${centerY} H ${split} C ${bend} ${centerY} ${bend} ${nodeY} ${toX} ${nodeY}`;
  }
  const join = core.left - scene.x - 8;
  const bend = (fromX + join) / 2;
  return `M ${fromX} ${nodeY} C ${bend} ${nodeY} ${bend} ${centerY} ${join} ${centerY} H ${toX}`;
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
    const core = root.querySelector<HTMLElement>("[data-core]")!;
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-workflow]"));
    const pause = root.querySelector<HTMLButtonElement>("[data-playback]")!;
    const caption = root.querySelector<HTMLElement>("[data-caption]")!;
    const counter = root.querySelector<HTMLElement>("[data-counter]")!;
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
    }

    function layout() {
      const area = scene.getBoundingClientRect();
      const mark = hub.getBoundingClientRect();
      const brand = core.getBoundingClientRect();
      // Align the two small openings in the dashed border to the runtime's
      // measured centerline on every desktop and phone layout.
      core.style.setProperty("--port-y", `${mark.top + mark.height / 2 - brand.top}px`);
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
      sync();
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
      // Recompute visibility from current geometry instead of retaining an
      // intersection value from a prior responsive layout.
      const bounds = root.getBoundingClientRect();
      const visible = bounds.bottom > 0 && bounds.top < window.innerHeight
        && bounds.right > 0 && bounds.left < window.innerWidth;
      const playing = !paused && visible && !document.hidden;
      root.toggleAttribute("data-playing", playing);
      if (playing) frame = requestAnimationFrame(tick);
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
    const visibility = new IntersectionObserver(sync);
    visibility.observe(root);
    tabs.forEach((tab) => tab.addEventListener("click", select));
    pause.addEventListener("click", toggle);
    motion.addEventListener("change", preference);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("resize", sync);
    layout();
    sync();
    root.dataset.ready = "";
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("resize", sync);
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
        <div className={styles.core} data-core="">
          <div className={styles.host}>
            <span className={styles.environment}>Your environment</span>
            <div className={styles.hub} data-mark="">
              <svg className={styles.rings} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
                <defs>
                  <radialGradient id="overview-disc" cx="50%" cy="42%" r="62%">
                    <stop offset="0" stopColor="#1b4677" />
                    <stop offset=".63" stopColor="#101e37" />
                    <stop offset="1" stopColor="#102b48" />
                  </radialGradient>
                </defs>
                <circle className={styles.outerRing} cx="100" cy="100" r="98" />
                <circle className={styles.middleRing} cx="100" cy="100" r="80" />
                <circle className={styles.ringArc} cx="100" cy="100" r="80" pathLength="100" strokeDasharray="16 84" />
                <circle className={styles.disc} cx="100" cy="100" r="65" fill="url(#overview-disc)" />
              </svg>
              <img className={styles.symbol} src="/sariva-mark.svg" alt="" width="128" height="128" />
            </div>
            <strong className={styles.hubName}>Sariva</strong>
            <span className={styles.runtime}>Self-hosted runtime</span>
            <ul className={styles.chips}>
              <li><Icon name="container" />Container you operate</li>
              <li><Icon name="key" />Your secret store</li>
            </ul>
          </div>
          <span className={styles.modelLink} aria-hidden="true" />
          <span className={styles.model}><Icon name="spark" />Model provider you configure</span>
        </div>
        <div className={styles.outputs}><Card index={4} /><Card index={5} /></div>
      </div>
      <figcaption className={styles.status}><span data-counter="">01 / 04</span><span data-caption="">Reading the change request</span><span className={styles.illustrative}>Illustrative workflow</span></figcaption>
    </figure>
  );
}
