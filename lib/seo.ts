import type { Metadata } from "next";
import { alt as shareImageAlt, size as shareImageSize } from "../app/opengraph-image";

/**
 * The site-wide Sariva share card (app/opengraph-image.tsx and app/twitter-image.tsx). A page that sets its own
 * openGraph or twitter object replaces the inherited one, so the card has to be named again here.
 */
const shareImage = { ...shareImageSize, alt: shareImageAlt, type: "image/png" };

/** Metadata for a page other than the homepage: title (via the layout template), description, canonical and share cards. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · Sariva`,
      description,
      url: path,
      siteName: "Sariva",
      type: "website",
      images: [{ url: "/opengraph-image", ...shareImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · Sariva`,
      description,
      images: [{ url: "/twitter-image", ...shareImage }],
    },
  };
}

/** Metadata for a Learn article: the page metadata, with the share cards marked as an article. */
export function articleMetadata(path: string, title: string, description: string, published: string): Metadata {
  const base = pageMetadata(path, title, description);
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", publishedTime: published, authors: ["Sariva"] },
  };
}
