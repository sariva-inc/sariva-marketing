import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Sariva — AI-powered SRE for Kafka and streaming infrastructure. In development.";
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
          backgroundImage:
            "radial-gradient(circle at 85% 10%, rgba(42,72,240,0.35), transparent 55%), radial-gradient(circle at 10% 100%, rgba(34,211,238,0.16), transparent 50%)",
          color: "#F8FAFC",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={markSrc} width={128} height={128} alt="" style={{ marginLeft: -18 }} />
          <div style={{ display: "flex", flexDirection: "column", marginLeft: 12 }}>
            <div style={{ fontSize: 64, fontWeight: 800, letterSpacing: -2, lineHeight: 1 }}>Sariva</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              maxWidth: 960,
            }}
          >
            AI-powered SRE for Kafka and streaming infrastructure.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#CBD5E1", lineHeight: 1.35, maxWidth: 980 }}>
            Evidence-led incident investigation and GitOps change plans that people approve.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: 999,
              border: "2px solid rgba(34,211,238,0.45)",
              color: "#67E8F9",
              fontSize: 24,
              fontWeight: 600,
            }}
          >
            In development
          </div>
          <div style={{ fontSize: 26, color: "#94A3B8", fontWeight: 600 }}>www.sariva.ai</div>
        </div>
      </div>
    ),
    size,
  );
}
