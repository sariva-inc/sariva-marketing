"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { DEMO_ANCHOR, DEMO_PAGE, hashFor, parseDemoHash, type DemoKind, type DemoTarget } from "./demo-links";

/**
 * Local, synthetic page state shared between sections: which evidence-flow scenario,
 * SRE investigation and GitOps walkthrough example/stage are selected, plus a single motion
 * preference. Nothing here talks to a network or a real system.
 *
 * The selection is mirrored in the URL fragment (see demo-links.ts) so a copied link, a fresh tab,
 * a refresh and back/forward all show the same example. Link clicks push a history entry; choosing
 * an example with the in-demo controls replaces the current entry, so stepping through a demo does
 * not flood the back button.
 */
type DemoState = {
  evidenceCase: number;
  setEvidenceCase: (index: number) => void;
  incident: number;
  setIncident: (index: number) => void;
  gitopsExample: number;
  gitopsStep: number;
  setGitopsStep: (step: number | ((step: number) => number)) => void;
  /** Select a GitOps walkthrough example and reset it to step 1 (Request). */
  selectGitopsExample: (index: number) => void;
  /** Open an example from a link: select it, record a history entry and bring the demo into view. */
  openDemo: (target: DemoTarget) => void;
  paused: boolean;
  togglePaused: () => void;
};

const DemoContext = createContext<DemoState | null>(null);

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function replaceHash(hash: string) {
  if (window.location.hash === hash) return;
  window.history.replaceState(window.history.state, "", hash);
}

function revealDemo(kind: DemoKind, smooth: boolean) {
  const el = document.getElementById(DEMO_ANCHOR[kind]);
  if (!el) return;
  // "instant" (not "auto") so a fresh load or reduced-motion preference never inherits smooth scrolling from CSS.
  el.scrollIntoView({ behavior: smooth && !prefersReducedMotion() ? "smooth" : "instant", block: "start" });
  // Match native fragment navigation for keyboard and screen-reader users: move focus to the demo
  // without a second scroll jump.
  el.focus({ preventScroll: true });
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [evidenceCase, setEvidenceCaseState] = useState(0);
  const [incident, setIncidentState] = useState(0);
  const [gitopsExample, setGitopsExample] = useState(0);
  const [gitopsStep, setGitopsStepState] = useState(0);
  const [paused, setPaused] = useState(false);
  const gitopsRef = useRef({ example: 0, step: 0 });
  gitopsRef.current = { example: gitopsExample, step: gitopsStep };

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) setPaused(true);
  }, []);

  const apply = useCallback((target: DemoTarget) => {
    if (target.kind === "gitops") {
      setGitopsExample(target.example);
      setGitopsStepState(target.step);
    } else if (target.kind === "incident") {
      setIncidentState(target.index);
    } else {
      setEvidenceCaseState(target.index);
    }
  }, []);

  const readLocation = useCallback(
    () => parseDemoHash(window.location.hash, (id) => document.getElementById(id) !== null),
    [],
  );

  // Fresh load or refresh: restore the example named in the URL before first paint, then scroll to it
  // (the fragment names no element, so the browser cannot scroll there by itself).
  useLayoutEffect(() => {
    const target = readLocation();
    if (!target) return;
    apply(target);
    const frame = requestAnimationFrame(() => revealDemo(target.kind, false));
    return () => cancelAnimationFrame(frame);
  }, [apply, readLocation]);

  // Back/forward (popstate) and typed or native fragment changes (hashchange). The browser restores
  // scroll for history traversal; a newly entered fragment is brought into view.
  useEffect(() => {
    const onPop = () => {
      const target = readLocation();
      if (target) apply(target);
    };
    const onHash = () => {
      const target = readLocation();
      if (!target) return;
      apply(target);
      revealDemo(target.kind, true);
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onHash);
    };
  }, [apply, readLocation]);

  const setEvidenceCase = useCallback((index: number) => {
    setEvidenceCaseState(index);
    replaceHash(hashFor({ kind: "evidence", index }));
  }, []);
  const setIncident = useCallback((index: number) => {
    setIncidentState(index);
    replaceHash(hashFor({ kind: "incident", index }));
  }, []);
  const setGitopsStep = useCallback((update: number | ((step: number) => number)) => {
    const { example, step } = gitopsRef.current;
    const next = typeof update === "function" ? update(step) : update;
    gitopsRef.current = { example, step: next };
    setGitopsStepState(next);
    replaceHash(hashFor({ kind: "gitops", example, step: next }));
  }, []);
  const selectGitopsExample = useCallback((index: number) => {
    gitopsRef.current = { example: index, step: 0 };
    setGitopsExample(index);
    setGitopsStepState(0);
    replaceHash(hashFor({ kind: "gitops", example: index, step: 0 }));
  }, []);

  const openDemo = useCallback(
    (target: DemoTarget) => {
      const hash = hashFor(target);
      if (window.location.hash !== hash) window.history.pushState(window.history.state, "", hash);
      if (target.kind === "gitops") gitopsRef.current = { example: target.example, step: target.step };
      apply(target);
      revealDemo(target.kind, true);
    },
    [apply],
  );

  const togglePaused = useCallback(() => setPaused((value) => !value), []);

  const value = useMemo(
    () => ({
      evidenceCase,
      setEvidenceCase,
      incident,
      setIncident,
      gitopsExample,
      gitopsStep,
      setGitopsStep,
      selectGitopsExample,
      openDemo,
      paused,
      togglePaused,
    }),
    [
      evidenceCase,
      setEvidenceCase,
      incident,
      setIncident,
      gitopsExample,
      gitopsStep,
      setGitopsStep,
      selectGitopsExample,
      openDemo,
      paused,
      togglePaused,
    ],
  );

  return (
    <DemoContext.Provider value={value}>
      <div className={paused ? "sv-site paused" : "sv-site"}>{children}</div>
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("useDemo must be used inside DemoProvider");
  return context;
}

/**
 * Link to a specific example. The href is the example's own shareable URL, so copying the link or
 * opening it in a new tab works natively; a plain click opens the example in place.
 */
export function DemoLink({
  target,
  className,
  children,
}: {
  target: DemoTarget;
  className?: string;
  children: ReactNode;
}) {
  const { openDemo } = useDemo();
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    // The demo lives on another page: let the browser navigate there.
    if (!document.getElementById(DEMO_ANCHOR[target.kind])) return;
    event.preventDefault();
    openDemo(target);
  };
  return (
    <a className={className} href={`${DEMO_PAGE[target.kind]}${hashFor(target)}`} onClick={onClick}>
      {children}
    </a>
  );
}

export function MotionButton({ className, label }: { className: string; label?: string }) {
  const { paused, togglePaused } = useDemo();
  // Toggle button: a stable name with aria-pressed conveys the state (no label swap).
  return (
    <button
      type="button"
      className={className}
      aria-pressed={paused}
      aria-label={label ? `Pause ${label} motion` : "Pause motion"}
      title={paused ? "Resume motion" : "Pause motion"}
      onClick={togglePaused}
    >
      <svg aria-hidden="true" focusable="false">
        <use href={paused ? "#sv-play" : "#sv-pause"} />
      </svg>
    </button>
  );
}
