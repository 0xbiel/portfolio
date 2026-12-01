import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "0xbiel | Portfolio";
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
          backgroundColor: "#0a0a0a",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 80px",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(255,255,255,0.14)",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", fontSize: 64, fontWeight: 600, letterSpacing: "-0.04em" }}>
            <span>0xbiel</span>
            <span style={{ color: "#a564e3" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              fontSize: 18,
              letterSpacing: "0.08em",
              color: "#93939d",
            }}
          >
            <span style={{ color: "#f4f4f5" }}>BIEL OLIVER</span>
            <span>COMPUTER ENGINEERING & BUSINESS · UPV</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <div style={{ fontSize: 42, lineHeight: 1.2, letterSpacing: "-0.025em", color: "#f4f4f5" }}>
            Building macOS software, low-level graphics ports, and AI tools.
          </div>
          <div style={{ display: "flex", gap: "14px", fontSize: 18, fontWeight: 600 }}>
            <span style={{ backgroundColor: "#a564e3", color: "#ffffff", padding: "8px 18px" }}>
              KERBFORM
            </span>
            <span style={{ backgroundColor: "#83d136", color: "#0a0a0a", padding: "8px 18px" }}>
              PALLADIUM
            </span>
            <span style={{ backgroundColor: "#f4f4f5", color: "#0a0a0a", padding: "8px 18px" }}>
              UPV GRADE STATS
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            color: "#93939d",
            letterSpacing: "0.06em",
          }}
        >
          <span>biel.codes</span>
          <span>github.com/0xbiel · linkedin.com/in/bieloliver</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
