import type { ReactNode } from "react";
import { WALKTHROUGH_CTA } from "../../lib/walkthrough";
import { DemoProvider } from "./demo-state";
import { Icon, IconSprite } from "./icons";
import { ScrollReveal } from "./scroll-reveal";
import { Brand, CONTACT_EMAIL, DOCS_URL, MAILTO, SiteHeader } from "./site-header";
import { WalkthroughRequest } from "./walkthrough-request";

/** Company details shown in the footer and on the About page. */
export const COMPANY = {
  legalName: "Sariva Inc.",
  location: "Toronto, Ontario, Canada",
};

/**
 * Social profiles. Leave empty until each profile is live; empty entries are not rendered.
 * Example: { label: "LinkedIn", href: "https://www.linkedin.com/company/…" }
 */
export const SOCIAL_LINKS: { label: string; href: string }[] = [];

function AnnouncementBar() {
  return (
    <div className="announce">
      <div className="wrap">
        <span className="announce-tag">Early access</span>
        <span className="announce-text">See a Kafka incident investigated in 35 seconds.</span>
        <a href="/#see-it">
          Watch the demo <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}

/** Closing call to action with the walkthrough request form. Every page ends with it, so #contact always resolves. */
export function ContactSection() {
  return (
    <section className="final-cta" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="walkthrough-offer">
          <div className="eyebrow">
            <i /> Early access
          </div>
          <h2 id="contact-title">{WALKTHROUGH_CTA}.</h2>
          <p>
            Walk through a Kafka incident with Sariva’s founder. See how Sariva connects application logs, consumer
            lag and cluster activity, then follow a proposed infrastructure change through team review.
          </p>
          <p className="walkthrough-email">
            Prefer email? <a href={MAILTO}>{CONTACT_EMAIL}</a>
          </p>
        </div>
        <WalkthroughRequest />
      </div>
    </section>
  );
}

type FooterLink = { label: string; href: string; external?: boolean };

function footerColumns(contactHref: string): { title: string; links: FooterLink[] }[] {
  return [
  {
    title: "Platform",
    links: [
      { label: "GitOps for Kafka", href: "/platform/gitops" },
      { label: "AI SRE for Kafka", href: "/platform/ai-sre" },
      { label: "How it works", href: "/#workflow" },
      { label: "Use cases", href: "/#use-cases" },
    ],
  },
  {
    title: "Trust & support",
    links: [
      { label: "Security", href: "/security" },
      { label: "Integrations", href: "/integrations" },
      { label: "Learn", href: "/learn" },
      { label: "Documentation", href: DOCS_URL, external: true },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Sariva", href: "/about" },
      { label: WALKTHROUGH_CTA, href: contactHref },
      { label: CONTACT_EMAIL, href: MAILTO },
    ],
  },
  ];
}

function SiteFooter({ contactHref }: { contactHref: string }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Brand />
            <p>AI-powered SRE and GitOps for Kafka and streaming infrastructure.</p>
            <p className="footer-address">{COMPANY.location}</p>
            {SOCIAL_LINKS.length > 0 ? (
              <ul className="footer-social" aria-label="Sariva on social media">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} rel="noopener">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          {footerColumns(contactHref).map((column) => (
            <nav key={column.title} className="footer-col" aria-label={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>
                      {link.label}
                      {link.external ? <span aria-hidden="true"> ↗</span> : null}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>
            © 2026 {COMPANY.legalName} <span aria-hidden="true">·</span> <a href="/privacy">Privacy</a>{" "}
            <span aria-hidden="true">·</span> <a href="/terms">Terms</a>
          </p>
          <p>
            Apache Kafka is a trademark of the Apache Software Foundation. Other product names are trademarks of their
            owners and are listed for compatibility only.
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Page frame shared by every route: skip link, announcement bar, header, content, closing CTA and footer. */
export function SitePage({ children, contact = true }: { children: ReactNode; contact?: boolean }) {
  // Pages without the walkthrough form send its links to the homepage form.
  const contactHref = contact ? "#contact" : "/#contact";
  return (
    <DemoProvider>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <IconSprite />
      <AnnouncementBar />
      <SiteHeader contactHref={contactHref} />
      <main id="main" tabIndex={-1}>
        {children}
        {contact ? <ContactSection /> : null}
      </main>
      <SiteFooter contactHref={contactHref} />
      <ScrollReveal />
    </DemoProvider>
  );
}

/** Opening band for pages other than the homepage. */
export function PageHero({
  eyebrow,
  title,
  accent,
  lede,
  points,
  children,
  visual,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  lede: string;
  points?: string[];
  children?: ReactNode;
  /** Optional product visual; when given, the copy stacks on the left and the visual sits on the right. */
  visual?: ReactNode;
}) {
  if (visual) {
    return (
      <section className="page-hero has-visual" aria-labelledby="page-title">
        <div className="wrap">
          <div className="page-hero-split">
            <div className="page-hero-copy">
              <div className="eyebrow">
                <i />
                {eyebrow}
              </div>
              <h1 id="page-title">
                {title} {accent ? <span>{accent}</span> : null}
              </h1>
              <p className="page-hero-lede">{lede}</p>
              {points ? (
                <ul className="page-hero-points">
                  {points.map((point) => (
                    <li key={point}>
                      <Icon name="check" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="page-hero-actions">
                <a className="cta" href="#contact">
                  {WALKTHROUGH_CTA} <Icon name="arrow" />
                </a>
                {children}
              </div>
            </div>
            <div className="page-hero-visual">{visual}</div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <div className="wrap">
        <div className="page-hero-grid">
          <div>
            <div className="eyebrow">
              <i />
              {eyebrow}
            </div>
            <h1 id="page-title">
              {title} {accent ? <span>{accent}</span> : null}
            </h1>
          </div>
          <div>
            <p className="page-hero-lede">{lede}</p>
            {points ? (
              <ul className="page-hero-points">
                {points.map((point) => (
                  <li key={point}>
                    <Icon name="check" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="page-hero-actions">
              <a className="cta" href="#contact">
                {WALKTHROUGH_CTA} <Icon name="arrow" />
              </a>
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
