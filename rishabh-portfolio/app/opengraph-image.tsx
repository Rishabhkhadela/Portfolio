import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Rishabh Khadela — AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background:
            "radial-gradient(1200px 600px at 20% 0%, rgba(59,130,246,0.18), transparent 60%), radial-gradient(900px 500px at 100% 100%, rgba(59,130,246,0.10), transparent 60%), #0a0a0a",
          color: "#fafafa",
          fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Inter, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#3b82f6",
              boxShadow: "0 0 24px #3b82f6",
            }}
          />
          <div style={{ fontSize: 22, letterSpacing: 4, opacity: 0.7, textTransform: "uppercase" }}>
            rishabhkhadela.com
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            Rishabh Khadela
          </div>
          <div style={{ fontSize: 40, marginTop: 16, color: "#a1a1aa", letterSpacing: -0.5 }}>
            AI Engineer · Generative AI · Computer Vision · IDP
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#a1a1aa",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: 28,
          }}
        >
          <div>@ Wizcoder</div>
          <div>Building production AI for documents &amp; vision</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
