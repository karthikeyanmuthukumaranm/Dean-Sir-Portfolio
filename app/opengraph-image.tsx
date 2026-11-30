import { ImageResponse } from "next/og";

export const alt =
  "Dr. K. Seetharaman — Professor & Dean (Ranking & Accreditation), Takshashila University";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #060f1e 0%, #0b1e3d 60%, #1e3a8a 100%)",
          color: "#ffffff",
          padding: "64px 72px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 12,
                background: "rgba(255,255,255,0.12)",
                border: "2px solid #f59e0b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 800,
                color: "#fcd34d",
              }}
            >
              KS
            </div>
            <div style={{ fontSize: 18, color: "#bae6fd", fontFamily: "sans-serif" }}>
              ACADEMIC RESEARCH PORTFOLIO · M.Sc., M.S., Ph.D.
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ fontSize: 64, fontWeight: 800, letterSpacing: -1 }}>
            Dr. K. Seetharaman
          </div>
          <div style={{ fontSize: 30, color: "#7dd3fc", fontFamily: "sans-serif", fontWeight: 600 }}>
            Professor &amp; Dean (Ranking &amp; Accreditation) · Takshashila University
          </div>
          <div style={{ fontSize: 22, color: "#cbd5e1", fontFamily: "sans-serif" }}>
            Former Professor, Dept. of Computer &amp; Information Science, Annamalai University
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 36,
            borderTop: "1px solid rgba(255,255,255,0.2)",
            paddingTop: 24,
            fontSize: 20,
            color: "#e2e8f0",
            fontFamily: "sans-serif",
          }}
        >
          <span>115+ Research Articles</span>
          <span>·</span>
          <span>30+ Years Research</span>
          <span>·</span>
          <span>16 Ph.D. Scholars</span>
          <span>·</span>
          <span style={{ color: "#fcd34d" }}>Granted Patent #418134</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
