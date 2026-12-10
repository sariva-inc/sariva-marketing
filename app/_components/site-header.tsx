"use client";

import { WALKTHROUGH_CTA } from "../../lib/walkthrough";
import { useCallback, useEffect, useRef, useState, type FocusEvent } from "react";
import { Icon } from "./icons";

export const DOCS_URL = "https://sariva.mintlify.app/";
export const SUPPORT_MATRIX_URL = "https://sariva.mintlify.app/reference/support-matrix";
export const CONTACT_EMAIL = "hello@sariva.ai";
export const MAILTO = `mailto:${CONTACT_EMAIL}`;

type NavLink = { label: string; href: string; description?: string; external?: boolean };
type NavGroup = { id: string; label: string; links: NavLink[] };
type NavEntry = NavGroup | NavLink;

/** Header navigation. Every destination is an existing on-page section or the existing docs URL. */
const navEntries: NavEntry[] = [
  {
    id: "platform",
    label: "Platform",
    links: [
      { label: "Platform overview", href: "#capabilities", description: "Two core capabilities at a glance" },
      {
        label: "Infrastructure Deployment",
        href: "#gitops",
        description: "Reviewable Terraform pull requests for Confluent Cloud",
      },
      { label: "AI-Powered SRE", href: "#sre", description: "Evidence-led Kafka incident investigation" },
      { label: "How It Works", href: "#workflow", description: "Runs in your environment; your team approves" },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    links: [
      {
        label: "Infrastructure Management",
        href: "#gitops",
        description: "Plan and review Confluent Cloud changes through GitOps",
      },
      {
        label: "Incident Investigation",
        href: "#sre-demo",
        description: "Producer, consumer and access investigation examples",
      },
      {
        label: "Application Reliability",
        href: "#sre",
        description: "Lag, errors and recovery checked against evidence",
      },
      { label: "Use Cases", href: "#use-cases", description: "Questions Kafka teams ask, with worked examples" },
    ],
  },
  { label: "Integrations", href: "#integrations" },
  { label: "Security", href: "#control" },
  {
    id: "resources",
    label: "Resources",
    links: [{ label: "Documentation", href: DOCS_URL, description: "Product guides and setup", external: true }],
  },
];

const isGroup = (entry: NavEntry): entry is NavGroup => "links" in entry;

/** The header collapses into the mobile menu at this width and below (kept in sync with home.css). */
const MOBILE_QUERY = "(max-width: 960px)";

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

function Chevron() {
  return (
    <svg aria-hidden="true" focusable="false" className="nav-chevron" viewBox="0 0 12 12">
      <path
        d="M3 4.5 6 7.5l3-3"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/**
 * Disclosure navigation (not an ARIA menu): each category is a button with aria-expanded that reveals a
 * list of real links. Tab order follows the DOM — brand → menu toggle (mobile only) → navigation → CTA →
 * page — so no document-level Tab handling is needed and focus cannot cycle inside the header.
 * Collapsed panels use `hidden`, so their links are never tabbable.
 */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeAll = useCallback(() => {
    setOpenGroup(null);
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    if (!menuOpen && !openGroup) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (openGroup) {
        // Close the open category first and return focus to its button.
        setOpenGroup(null);
        document.getElementById(`nav-btn-${openGroup}`)?.focus();
      } else {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (target && headerRef.current?.contains(target)) return;
      closeAll();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen, openGroup, closeAll]);

  // Leaving the mobile layout closes the mobile menu.
  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY);
    const onChange = () => {
      if (!query.matches) setMenuOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // Keyboard focus leaving a category closes it; focus leaving the navigation closes the mobile menu.
  const onGroupBlur = (id: string) => (event: FocusEvent<HTMLElement>) => {
    const next = event.relatedTarget;
    // Pointer focus moves on press. Keep the target still until its click lands.
    if (next instanceof Element && !event.currentTarget.contains(next) && next.matches(":focus-visible")) {
      setOpenGroup((current) => (current === id ? null : current));
    }
  };
  const onNavAreaBlur = (event: FocusEvent<HTMLElement>) => {
    const next = event.relatedTarget as Node | null;
    if (next && !event.currentTarget.contains(next)) closeAll();
  };

  return (
    <header className="nav" ref={headerRef}>
      <div className="wrap">
        <Brand />
        <div className="nav-area" onBlur={onNavAreaBlur}>
          <button
            ref={menuButtonRef}
            type="button"
            aria-controls="navlinks"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="menu"
            onClick={() => {
              setMenuOpen((value) => !value);
              setOpenGroup(null);
            }}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
          <nav aria-label="Main navigation" className={menuOpen ? "navlinks open" : "navlinks"} id="navlinks">
            <ul className="nav-list">
              {navEntries.map((entry) =>
                isGroup(entry) ? (
                  <li key={entry.id} className="nav-group" onBlur={onGroupBlur(entry.id)}>
                    <button
                      type="button"
                      id={`nav-btn-${entry.id}`}
                      className="nav-trigger"
                      aria-expanded={openGroup === entry.id}
                      aria-controls={`nav-panel-${entry.id}`}
                      onClick={() => setOpenGroup((current) => (current === entry.id ? null : entry.id))}
                    >
                      {entry.label}
                      <Chevron />
                    </button>
                    <div className="nav-panel" id={`nav-panel-${entry.id}`} hidden={openGroup !== entry.id}>
                      <ul>
                        {entry.links.map((link) => (
                          <li key={link.label}>
                            <a className="nav-item" href={link.href} onClick={closeAll}>
                              <span className="nav-item-label">
                                {link.label}
                                {link.external ? <span aria-hidden="true"> ↗</span> : null}
                              </span>
                              {link.description ? <span className="nav-item-desc">{link.description}</span> : null}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={entry.href}>
                    <a className="nav-link" href={entry.href} onClick={closeAll}>
                      {entry.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </nav>
        </div>
        <a className="cta" href="#contact" onClick={closeAll}>
          {WALKTHROUGH_CTA} <Icon name="arrow" />
        </a>
      </div>
    </header>
  );
}
