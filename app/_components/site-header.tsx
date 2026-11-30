"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";

export const DOCS_URL = "https://sariva.mintlify.app/";
export const MAILTO = "mailto:hello@sariva.ai";

const navItems = [
  { label: "GitOps", href: "#gitops" },
  { label: "AI SRE", href: "#sre" },
  { label: "Use cases", href: "#use-cases" },
  { label: "How it works", href: "#workflow" },
  { label: "Integrations", href: "#integrations" },
  { label: "Trust", href: "#control" },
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
  const navRef = useRef<HTMLElement>(null);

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
    // The links precede the menu button in DOM order (so desktop reads brand → links → CTA).
    // When the mobile menu is open, Tab from the button moves into the open links, and
    // Shift+Tab from the first link returns to the button.
    const onTab = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const links = navRef.current ? Array.from(navRef.current.querySelectorAll<HTMLAnchorElement>("a")) : [];
      if (!links.length) return;
      if (!event.shiftKey && document.activeElement === buttonRef.current) {
        event.preventDefault();
        links[0].focus();
      } else if (event.shiftKey && document.activeElement === links[0]) {
        event.preventDefault();
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("keydown", onTab);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("keydown", onTab);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="nav">
      <div className="wrap">
        <Brand />
        <nav ref={navRef} aria-label="Main navigation" className={open ? "navlinks open" : "navlinks"} id="navlinks">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
              {item.href === DOCS_URL ? <span aria-hidden="true"> ↗</span> : null}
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
