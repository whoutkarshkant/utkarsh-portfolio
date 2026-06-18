import { ImageResponse } from "next/og";

export const alt = "Utkarsh Kant Khare Portfolio";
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
          padding: "56px",
          background:
            "radial-gradient(circle at 20% 20%, #1d4ed8 0%, #0f172a 45%, #020617 100%)",
          color: "#f8fafc",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "9999px",
              background: "rgba(255,255,255,0.16)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            UK
          </div>
          <p style={{ fontSize: "28px", opacity: 0.9, margin: 0 }}>
            Senior React Native Engineer
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <h1 style={{ margin: 0, fontSize: "68px", lineHeight: 1.05, letterSpacing: "-1.2px" }}>
            Utkarsh Kant Khare
          </h1>
          <p style={{ margin: 0, fontSize: "34px", opacity: 0.92 }}>
            Scalable mobile apps, AI workflows, and enterprise engineering.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "26px",
            opacity: 0.9,
          }}
        >
          <span>React Native | TypeScript | Android | iOS</span>
          <span>utkarshkantkhare.vercel.app</span>
        </div>
      </div>
    ),
    size
  );
}
