import { ImageResponse } from "next/og";

export const alt = "Austin Mirando — Cybersecurity & AI Student";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "64px 72px",
          backgroundColor: "#0b0e17",
          color: "#f4f5f7",
          border: "2px solid rgba(244, 63, 94, 0.35)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "20px",
            color: "#fb7185",
            letterSpacing: "0.08em",
          }}
        >
          <span>[00]</span>
          <span style={{ color: "#94a3b8" }}>AUSTINMIRANDO.COM • RALEIGH, NC</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 700,
              lineHeight: 1.08,
              color: "#ffffff",
            }}
          >
            Austin Mirando
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#fda4af",
            }}
          >
            Cybersecurity &amp; AI Student
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#cbd5e1",
              marginTop: "8px",
            }}
          >
            Wake Tech Dual Enrollment • NDR Capstone • CampusCompass AI • Eagle Scout
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 163, 184, 0.25)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94a3b8",
          }}
        >
          <span>github.com/austinhttps</span>
          <span>linkedin.com/in/austinmirando</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
