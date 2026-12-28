import { ImageResponse } from "next/og";

// Shared 1200x630 social card: white, one line of label, one large title.
export const OG_SIZE = { width: 1200, height: 630 };

export function ogCard({ label, title, foot = "Disc Golf Form Analyzer · iPhone + Android" }: { label: string; title: string; foot?: string }) {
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
          background: "#ffffff",
          color: "#1d1d1f",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#6e6e73" }}>{label}</div>
        <div style={{ display: "flex", fontSize: title.length > 60 ? 62 : 76, fontWeight: 600, lineHeight: 1.05, letterSpacing: -3, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22, color: "#6e6e73" }}>
          <span style={{ fontWeight: 700, color: "#1d1d1f" }}>DGFA</span>
          <span>{foot}</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
