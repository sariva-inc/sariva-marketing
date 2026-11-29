"use client";

import { useEffect, useRef, useState } from "react";

const MAILTO = "mailto:hello@sariva.ai";

export const navItems = [
  { label: "Explore workflows", href: "#investigation" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Documentation", href: "https://sariva.mintlify.app/", external: true },
];

function Brand() {
  return (
    <a href="#top" className="ac-brand" aria-label="Sariva home">
      {/* Existing /sariva-mark.svg, unmodified (its own padding is kept). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/sariva-mark.svg" alt="" className="ac-brand-mark" />
      <span className="ac-brand-word" aria-hidden="true">
        sariva
      </span>
    </a>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 760) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="ac-header">
      <div className="ac-wrap ac-header-row">
        <Brand />

        <nav aria-label="Primary" className="ac-nav">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
              className="ac-nav-link"
            >
              {item.label}
              {item.external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          ))}
        </nav>

        <div className="ac-header-actions">
          <a href={MAILTO} className="ac-header-cta">
            Request early access
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="ac-menu-button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
              {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="ac-mobile-menu" hidden={!open}>
        <nav aria-label="Mobile" className="ac-wrap ac-mobile-nav">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
              className="ac-mobile-link"
              onClick={() => setOpen(false)}
            >
              {item.label}
              {item.external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
