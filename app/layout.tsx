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
    "Sariva helps Kafka, platform and SRE teams investigate incidents from operational evidence, understand application health, and prepare GitOps changes that people review and approve. Request early access.",
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Sariva — AI-powered SRE for Kafka and streaming infrastructure",
    description:
      "Evidence-led Kafka incident investigation, application health context, and GitOps changes that your team reviews and approves. Request early access.",
    url: "/",
    siteName: "Sariva",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sariva — AI-powered SRE for Kafka and streaming infrastructure",
    description:
      "Evidence-led Kafka incident investigation and GitOps changes that your team reviews and approves.",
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
