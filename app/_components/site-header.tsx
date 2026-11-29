"use client";

import { useEffect, useRef, useState } from "react";
import { LogoMark } from "./logo-mark";

export const navItems = [
  { label: "Use cases", href: "#use-cases" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Control", href: "#control" },
  { label: "Docs", href: "https://sariva.mintlify.app/", external: true },
];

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
      if (window.innerWidth >= 768) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2.5 rounded-md" aria-label="Sariva home">
          <LogoMark />
          <span className="text-[17px] font-semibold tracking-[-0.01em] text-white">Sariva</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
              className="nav-link"
            >
              {item.label}
              {item.external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contact" className="btn btn-secondary hidden md:inline-flex">
            Request early access
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="menu-button md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu md:hidden" hidden={!open}>
        <nav aria-label="Mobile" className="container-x flex flex-col py-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
              className="mobile-link"
              onClick={() => setOpen(false)}
            >
              {item.label}
              {item.external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary mt-3 mb-2 w-full" onClick={() => setOpen(false)}>
            Request early access
          </a>
        </nav>
      </div>
    </header>
  );
}
