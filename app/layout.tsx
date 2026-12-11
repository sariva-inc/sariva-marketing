import { WALKTHROUGH_CTA } from "../lib/walkthrough";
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
  title: {
    default: "Sariva — AI-powered SRE and GitOps for Kafka and streaming infrastructure",
    template: "%s · Sariva",
  },
  description:
    `Investigate Kafka incidents and plan reviewable infrastructure changes with Sariva. Your team controls approval and apply. ${WALKTHROUGH_CTA}.`,
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Sariva — AI-powered SRE and GitOps for Kafka and streaming infrastructure",
    description:
      "Deploy with control. Operate with evidence. Plan reviewable Kafka infrastructure changes and investigate Kafka incidents using operational evidence. Your team controls approval and apply.",
    url: "/",
    siteName: "Sariva",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sariva — AI-powered SRE and GitOps for Kafka and streaming infrastructure",
    description:
      "Deploy with control. Operate with evidence. Reviewable Kafka infrastructure changes and evidence-led Kafka incident investigation.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background">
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
