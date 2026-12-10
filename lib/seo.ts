import type { Metadata } from "next";

/** Metadata for a page other than the homepage: title (via the layout template), description, canonical and share cards. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} · Sariva`, description, url: path, siteName: "Sariva", type: "website" },
    twitter: { card: "summary_large_image", title: `${title} · Sariva`, description },
  };
}
