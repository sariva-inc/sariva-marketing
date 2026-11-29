import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const SITE_URL = "https://www.sariva.ai";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Sariva",
      url: SITE_URL,
      logo: `${SITE_URL}/sariva-mark.svg`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Sariva",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export const metadata: Metadata = {
  icons: { icon: "/sariva-favicon.svg" },
  title: "Sariva — AI-powered SRE for Kafka and streaming infrastructure",
  description:
    "Sariva is in development: an AI-powered SRE being built to help Kafka, platform and SRE teams investigate incidents with operational evidence, understand application health, and plan changes with human approval.",
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Sariva — AI-powered SRE for Kafka and streaming infrastructure",
    description:
      "In development: an AI-powered SRE for Kafka, being built to investigate incidents with operational evidence and plan GitOps changes for human approval.",
    url: "/",
    siteName: "Sariva",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sariva — AI-powered SRE for Kafka and streaming infrastructure",
    description:
      "In development: evidence-led Kafka incident investigation and GitOps change plans that people approve.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
