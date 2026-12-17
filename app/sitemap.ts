import type { MetadataRoute } from "next";
import { LEARN_ARTICLES } from "../lib/learn";

const SITE_URL = "https://www.sariva.ai";

const paths = [
  "",
  "/platform/gitops",
  "/platform/ai-sre",
  "/integrations",
  "/security",
  "/learn",
  ...LEARN_ARTICLES.map((article) => `/learn/${article.slug}`),
  "/about",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
