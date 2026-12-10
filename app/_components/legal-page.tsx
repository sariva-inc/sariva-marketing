import type { ReactNode } from "react";
import { SitePage } from "./site-shell";

/** Plain reading layout for legal pages. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <SitePage contact={false}>
      <article className="legal" aria-labelledby="legal-title">
        <div className="wrap legal-wrap">
          <div className="eyebrow">
            <i />
            Legal
          </div>
          <h1 id="legal-title">{title}</h1>
          <p className="legal-updated">Last updated {updated}</p>
          {children}
        </div>
      </article>
    </SitePage>
  );
}
