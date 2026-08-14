import { ImageResponse } from "next/og";

export const alt = "Deshmukh Technologies — Digital Solutions Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#06101f",
        color: "white",
        padding: "72px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 18,
            background: "#0a1a33",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#22d3ee",
            fontSize: 42,
            fontWeight: 700,
          }}
        >
          D
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, letterSpacing: 4, fontWeight: 700 }}>
            DESHMUKH
          </div>
          <div
            style={{
              fontSize: 16,
              letterSpacing: 6,
              color: "#22d3ee",
              fontWeight: 600,
            }}
          >
            TECHNOLOGIES
          </div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div
          style={{
            fontSize: 54,
            fontWeight: 650,
            lineHeight: 1.15,
            maxWidth: 920,
          }}
        >
          Transforming Ideas Into Powerful Digital Solutions
        </div>
        <div style={{ fontSize: 24, color: "rgba(255,255,255,0.7)" }}>
          Software · Web · Mobile · Cloud · AI
        </div>
      </div>
    </div>,
    size,
  );
}
