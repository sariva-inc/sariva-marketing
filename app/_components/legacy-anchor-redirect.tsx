"use client";

import { useEffect } from "react";
import { DEMO_PAGE, MOVED_ANCHORS, parseDemoHash } from "./demo-links";

/** Where a homepage fragment that moved off the homepage now lives, or null if it still belongs here. */
function movedTarget(hash: string) {
  let id = hash.replace(/^#/, "");
  try {
    id = decodeURIComponent(id);
  } catch {
    return null;
  }
  const moved = MOVED_ANCHORS[id.trim().toLowerCase()];
  if (moved) return moved;
  const target = parseDemoHash(hash, (el) => document.getElementById(el) !== null);
  return target ? `${DEMO_PAGE[target.kind]}${hash}` : null;
}

/**
 * The homepage used to hold every demo and section. Links shared before the site had separate pages
 * (for example /#gitops-demo or /#sre-consumer-lag) are sent to the page that now holds that content,
 * on a direct visit and when the fragment changes on the homepage.
 */
export function LegacyAnchorRedirect() {
  useEffect(() => {
    const redirect = () => {
      const target = movedTarget(window.location.hash);
      if (target) window.location.replace(target);
    };
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, []);
  return null;
}
