"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

/**
 * Local, synthetic page state shared between sections: which evidence-flow scenario
 * and which SRE investigation are selected (so use-case links can open the right demo),
 * plus a single motion preference. Nothing here talks to a network or a real system.
 */
type DemoState = {
  evidenceCase: number;
  setEvidenceCase: (index: number) => void;
  incident: number;
  setIncident: (index: number) => void;
  paused: boolean;
  togglePaused: () => void;
};

const DemoContext = createContext<DemoState | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [evidenceCase, setEvidenceCase] = useState(0);
  const [incident, setIncident] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) setPaused(true);
  }, []);

  const togglePaused = useCallback(() => setPaused((value) => !value), []);

  const value = useMemo(
    () => ({ evidenceCase, setEvidenceCase, incident, setIncident, paused, togglePaused }),
    [evidenceCase, incident, paused, togglePaused],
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

/** Link that scrolls to a demo (native anchor) and selects the matching example. */
export function DemoLink({
  href,
  target,
  index,
  children,
}: {
  href: string;
  target: "evidence" | "incident";
  index: number;
  children: ReactNode;
}) {
  const { setEvidenceCase, setIncident } = useDemo();
  return (
    <a href={href} onClick={() => (target === "evidence" ? setEvidenceCase(index) : setIncident(index))}>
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
