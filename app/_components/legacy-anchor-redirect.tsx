"use client";

import { useEffect } from "react";
import { DEMO_PAGE, MOVED_ANCHORS, parseDemoHash } from "./demo-links";

/**
 * The homepage used to hold every demo and section. Links shared before the site had separate pages
 * (for example /#gitops or /#sre-consumer-lag) are sent to the page that now holds that content.
 */
export function LegacyAnchorRedirect() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const id = hash.slice(1);
    const moved = MOVED_ANCHORS[id];
    if (moved) {
      window.location.replace(moved);
      return;
    }
    const target = parseDemoHash(hash, (el) => document.getElementById(el) !== null);
    if (target) window.location.replace(`${DEMO_PAGE[target.kind]}${hash}`);
  }, []);
  return null;
}
