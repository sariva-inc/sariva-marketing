import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Sariva — Deploy with control. Operate with evidence. AI-powered SRE and GitOps for Kafka and streaming infrastructure. Request early access at www.sariva.ai.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const markSvg = await readFile(join(process.cwd(), "public", "sariva-mark.svg"));
  const markSrc = `data:image/svg+xml;base64,${markSvg.toString("base64")}`;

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
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {/* Original mark, followed by the lowercase website wordmark (as in the site header). */}
          <img src={markSrc} width={128} height={128} alt="" style={{ marginLeft: -24, marginRight: -10 }} />
          <div style={{ display: "flex", fontSize: 60, fontWeight: 600, letterSpacing: -3.2, lineHeight: 1 }}>
            sariva
          </div>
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
            Request early access
          </div>
          <div style={{ fontSize: 26, color: "#94A3B8", fontWeight: 600 }}>www.sariva.ai</div>
        </div>
      </div>
    ),
    size,
  );
}
