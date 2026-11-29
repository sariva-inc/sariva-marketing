"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";

export const DOCS_URL = "https://sariva.mintlify.app/";
export const MAILTO = "mailto:hello@sariva.ai";

const navItems = [
  { label: "GitOps", href: "#gitops" },
  { label: "AI SRE", href: "#sre" },
  { label: "Use cases", href: "#use-cases" },
  { label: "Architecture", href: "#workflow" },
  { label: "Platform", href: "#integrations" },
  { label: "Docs", href: DOCS_URL },
];

export function Brand() {
  return (
    <a aria-label="Sariva home" className="brand" href="#main">
      {/* Existing /public/sariva-mark.svg, unmodified. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" className="mark" src="/sariva-mark.svg" />
      <span aria-hidden="true">sariva</span>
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
      if (window.innerWidth > 900) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="nav">
      <div className="wrap">
        <Brand />
        <nav aria-label="Main navigation" className={open ? "navlinks open" : "navlinks"} id="navlinks">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="navright">
          <a className="cta" href={MAILTO}>
            Request early access <Icon name="arrow" />
          </a>
          <button
            ref={buttonRef}
            type="button"
            aria-controls="navlinks"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            className="menu"
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}
