import { WALKTHROUGH_CTA } from "../lib/walkthrough";
import type { Metadata } from "next";
import { Inter, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// Fonts are self-hosted at build time by next/font, so visitors never request
// them from Google. All three are variable fonts, so in-between weights such
// as 520 render exactly instead of snapping to the nearest static weight.
const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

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
    <html
      lang="en"
      className={`bg-background ${inter.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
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
