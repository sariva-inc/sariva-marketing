/**
 * Shareable fragment URLs for the product-page examples (see DEMO_PAGE for which page hosts each demo).
 * Each example is identified by a URL fragment so it can be copied, opened in a fresh tab, refreshed
 * and reached with back/forward.
 *
 *   GitOps walkthrough  #gitops-<resource>-<stage>   e.g. #gitops-topic-acl-verify   (7 × 5 = 35 URLs)
 *   AI SRE investigation #sre-<investigation>          e.g. #sre-deserialization-errors
 *   Evidence flow        #evidence-<scenario>          e.g. #evidence-write-denied
 *
 * Legacy section anchors (#gitops-demo, #sre-demo, #investigation, …) are real element ids and keep their
 * native behavior. A fragment with a known prefix but an unknown example falls back to that demo's first
 * example, so mistyped or outdated links still land somewhere sensible.
 */

export const GITOPS_EXAMPLE_SLUGS = [
  "create-topic",
  "change-retention",
  "service-account",
  "kafka-api-key",
  "topic-acl",
  "rbac-binding",
  "new-cluster",
] as const;

export const GITOPS_STAGE_SLUGS = ["request", "proposal", "review", "pipeline", "verify"] as const;

export const INCIDENT_SLUGS = ["consumer-lag", "deserialization-errors", "recovery-check"] as const;

export const EVIDENCE_SLUGS = ["write-denied", "rising-lag", "zero-lag", "deploy-topic"] as const;

export type DemoKind = "gitops" | "incident" | "evidence";

/** Element id of each demo's container (also the legacy anchor), used as the scroll target. */
export const DEMO_ANCHOR: Record<DemoKind, string> = {
  gitops: "gitops-demo",
  incident: "sre-demo",
  evidence: "investigation",
};

/**
 * Page that hosts each demo. A link to a demo on another page navigates there with the example's fragment;
 * that page's DemoProvider restores the example on load.
 */
export const DEMO_PAGE: Record<DemoKind, string> = {
  gitops: "/platform/gitops",
  incident: "/platform/ai-sre",
  evidence: "/platform/ai-sre",
};

/**
 * Legacy homepage section anchors that now live elsewhere. Demo containers keep their fragment so the browser
 * scrolls to them on the new page; whole sections open at the top of their page.
 */
export const MOVED_ANCHORS: Record<string, string> = {
  gitops: "/platform/gitops",
  "gitops-demo": "/platform/gitops#gitops-demo",
  "gitops-stage": "/platform/gitops#gitops-stage",
  sre: "/platform/ai-sre",
  "sre-demo": "/platform/ai-sre#sre-demo",
  investigation: "/platform/ai-sre#investigation",
  integrations: "/integrations",
  documentation: "https://sariva.mintlify.app/",
};

export const gitopsHash = (example: number, step = 0) =>
  `#gitops-${GITOPS_EXAMPLE_SLUGS[example] ?? GITOPS_EXAMPLE_SLUGS[0]}-${GITOPS_STAGE_SLUGS[step] ?? GITOPS_STAGE_SLUGS[0]}`;
export const incidentHash = (index: number) => `#sre-${INCIDENT_SLUGS[index] ?? INCIDENT_SLUGS[0]}`;
export const evidenceHash = (index: number) => `#evidence-${EVIDENCE_SLUGS[index] ?? EVIDENCE_SLUGS[0]}`;

export type DemoTarget =
  | { kind: "gitops"; example: number; step: number }
  | { kind: "incident"; index: number }
  | { kind: "evidence"; index: number };

export function hashFor(target: DemoTarget) {
  if (target.kind === "gitops") return gitopsHash(target.example, target.step);
  if (target.kind === "incident") return incidentHash(target.index);
  return evidenceHash(target.index);
}

/**
 * Parse a fragment (with or without "#") into a demo selection. Returns null for anything that is not an
 * example link, including every fragment that names a real element on the page.
 */
export function parseDemoHash(rawHash: string, hasElement: (id: string) => boolean): DemoTarget | null {
  let id = rawHash.replace(/^#/, "");
  try {
    id = decodeURIComponent(id);
  } catch {
    return null;
  }
  id = id.trim().toLowerCase();
  if (!id || hasElement(id)) return null;

  if (id.startsWith("gitops-")) {
    const rest = id.slice("gitops-".length);
    // Longest slug first so "create-topic" never shadows a longer, similar slug.
    const slugs = GITOPS_EXAMPLE_SLUGS.map((slug, i) => [slug, i] as const).sort((a, b) => b[0].length - a[0].length);
    for (const [slug, example] of slugs) {
      if (rest === slug) return { kind: "gitops", example, step: 0 };
      if (rest.startsWith(`${slug}-`)) {
        const step = GITOPS_STAGE_SLUGS.indexOf(rest.slice(slug.length + 1) as (typeof GITOPS_STAGE_SLUGS)[number]);
        return { kind: "gitops", example, step: step < 0 ? 0 : step };
      }
    }
    return { kind: "gitops", example: 0, step: 0 };
  }
  if (id.startsWith("sre-")) {
    const index = INCIDENT_SLUGS.indexOf(id.slice(4) as (typeof INCIDENT_SLUGS)[number]);
    return { kind: "incident", index: index < 0 ? 0 : index };
  }
  if (id.startsWith("evidence-")) {
    const index = EVIDENCE_SLUGS.indexOf(id.slice(9) as (typeof EVIDENCE_SLUGS)[number]);
    return { kind: "evidence", index: index < 0 ? 0 : index };
  }
  return null;
}
