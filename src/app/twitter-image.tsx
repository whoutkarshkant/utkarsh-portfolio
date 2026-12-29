import { ImageResponse } from "next/og";

export const alt = "Utkarsh Kant Khare — Senior React Native Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "#0a0b08",
          color: "#f2f0e6",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "34px",
              fontWeight: 800,
              letterSpacing: "-1px",
            }}
          >
            UKK<span style={{ color: "#c8f169" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              border: "1px solid #262a1e",
              borderRadius: "999px",
              padding: "8px 18px",
              fontSize: "22px",
              color: "#a8ab9c",
            }}
          >
            Senior React Native Engineer · 4.5+ years
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: "84px", fontWeight: 800, lineHeight: 1.02, letterSpacing: "-2px" }}>
            I build mobile products
          </div>
          <div style={{ display: "flex", fontSize: "84px", fontWeight: 800, lineHeight: 1.02, letterSpacing: "-2px" }}>
            that <span style={{ color: "#c8f169", marginLeft: "18px" }}>move numbers.</span>
          </div>
          <div style={{ display: "flex", marginTop: "28px", fontSize: "28px", color: "#a8ab9c" }}>
            Lead developer of MAVIC · 8,000 field reps · +50% DAU · $1.8M uplift
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "24px", color: "#a8ab9c" }}>
          <span>Utkarsh Kant Khare</span>
          <span>utkarshkantkhare.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
