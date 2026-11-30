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

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** First tabbable, rendered element that follows `node` in document order. */
function firstFocusableAfter(node: HTMLElement): HTMLElement | null {
  const candidates = Array.from(document.querySelectorAll<HTMLElement>(FOCUSABLE));
  return (
    candidates.find(
      (el) =>
        !node.contains(el) &&
        !!(node.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) &&
        el.tabIndex >= 0 &&
        el.getClientRects().length > 0,
    ) ?? null
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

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
    // DOM order keeps the desktop reading order (brand → links → CTA). While the mobile menu is
    // open, Tab follows the visual order instead: brand → CTA → menu button → open links → page.
    // The last link hands focus to the first focusable element after the header and closes the
    // menu, so forward Tab never cycles inside the header. Shift+Tab walks the same order back.
    const onTab = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const header = headerRef.current;
      const button = buttonRef.current;
      if (!header || !button || !navRef.current) return;
      const links = Array.from(navRef.current.querySelectorAll<HTMLAnchorElement>("a"));
      const brand = header.querySelector<HTMLElement>(".brand");
      const cta = ctaRef.current;
      const order = [brand, cta, button, ...links].filter((el): el is HTMLElement => !!el);
      const active = document.activeElement as HTMLElement | null;
      const after = firstFocusableAfter(header);
      const i = active ? order.indexOf(active) : -1;
      if (event.shiftKey) {
        if (active && active === after && links.length) {
          event.preventDefault();
          links[links.length - 1].focus();
        } else if (i > 0) {
          event.preventDefault();
          order[i - 1].focus();
        }
        return;
      }
      if (i === -1) return;
      event.preventDefault();
      if (i < order.length - 1) {
        order[i + 1].focus();
      } else {
        setOpen(false);
        after?.focus();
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
    <header className="nav" ref={headerRef}>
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
          <a ref={ctaRef} className="cta" href={MAILTO}>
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
