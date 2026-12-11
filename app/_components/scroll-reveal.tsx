"use client";

import { useEffect } from "react";

/**
 * Light scroll motion: blocks below the fold fade up once as they enter the viewport.
 * Content that is already on screen, visitors who prefer reduced motion, and pages without JavaScript
 * see everything immediately; nothing is hidden before this runs.
 */
const TARGETS = "main > section:not(:first-child) > .wrap > *";

export function ScrollReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const fold = window.innerHeight;
    const pending = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter(
      (el) => el.getBoundingClientRect().top > fold * 0.92,
    );
    if (!pending.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add("rv-in");
          observer.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    pending.forEach((el) => {
      // Stagger siblings that enter together (e.g. a heading and the block under it).
      const index = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el);
      el.style.setProperty("--rv-delay", `${Math.min(index, 3) * 70}ms`);
      el.classList.add("rv");
      observer.observe(el);
    });

    // Printing should never leave content hidden.
    const revealAll = () => pending.forEach((el) => el.classList.add("rv-in"));
    window.addEventListener("beforeprint", revealAll);
    return () => {
      observer.disconnect();
      window.removeEventListener("beforeprint", revealAll);
    };
  }, []);
  return null;
}
