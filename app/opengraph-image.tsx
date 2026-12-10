import { WALKTHROUGH_CTA } from "../lib/walkthrough";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  `Sariva — Deploy with control. Operate with evidence. AI-powered SRE and GitOps for Kafka and streaming infrastructure. ${WALKTHROUGH_CTA} at www.sariva.ai.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function publicSvgDataUrl(filename: string) {
  const svg = await readFile(join(process.cwd(), "public", filename));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}

export default async function Image() {
  const [markSrc, wordmarkSrc] = await Promise.all([
    publicSvgDataUrl("sariva-mark.svg"),
    publicSvgDataUrl("sariva-wordmark-light.svg"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#050B16",
          backgroundImage: "radial-gradient(circle at 85% 0%, rgba(42,72,240,0.28), transparent 55%)",
          color: "#F8FAFC",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* The wordmark has fixed outlines so the card renders the same lettering as the website. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={markSrc} width={128} height={128} alt="" style={{ marginLeft: -24, marginRight: -10 }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={wordmarkSrc} width={155} height={47} alt="sariva" />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* Two deliberate lines, matching the homepage headline. */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: -1.5,
            }}
          >
            <div style={{ display: "flex" }}>Deploy with control.</div>
            <div style={{ display: "flex", color: "#7C93FF" }}>Operate with evidence.</div>
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#CBD5E1", lineHeight: 1.35, maxWidth: 980 }}>
            AI-powered SRE and GitOps for Kafka and streaming infrastructure.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px 26px",
              borderRadius: 10,
              backgroundColor: "#2A48F0",
              color: "#FFFFFF",
              fontSize: 24,
              fontWeight: 600,
            }}
          >
            {WALKTHROUGH_CTA}
          </div>
          <div style={{ fontSize: 26, color: "#94A3B8", fontWeight: 600 }}>www.sariva.ai</div>
        </div>
      </div>
    ),
    size,
  );
}
