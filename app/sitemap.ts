import type { MetadataRoute } from "next";

const SITE_URL = "https://www.sariva.ai";

const paths = ["", "/platform/gitops", "/platform/ai-sre", "/integrations", "/security", "/about", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
