import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: "/sariva-favicon.svg" },
  title: "Sariva — AI-powered SRE for Kafka and streaming infrastructure",
  description:
    "Sariva is in development: an AI-powered SRE being built to help Kafka, platform and SRE teams investigate incidents with operational evidence, understand application health, and plan changes with human approval.",
  metadataBase: new URL("https://sariva.ai"),
  openGraph: {
    title: "Sariva — AI-powered SRE for Kafka and streaming infrastructure",
    description:
      "In development: an AI-powered SRE for Kafka, being built to investigate incidents with operational evidence and plan GitOps changes for human approval.",
    url: "https://sariva.ai",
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
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
