import { ImageResponse } from "next/og";

export const alt = "Codeverse Labs — Software House Website, Aplikasi Mobile & Sistem Custom";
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
          padding: "68px 76px",
          backgroundColor: "#050d1f",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "linear-gradient(155deg, #25A4FF 0%, #1159EB 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
              color: "#ffffff",
            }}
          >
            {"</>"}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "24px", fontWeight: 800, letterSpacing: "0.08em" }}>CODEVERSE</span>
            <span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.42em", color: "#8d9bb8" }}>
              LABS
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <span
            style={{
              fontSize: "16px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#84b6ff",
              fontWeight: 600,
            }}
          >
            Software House · Indonesia
          </span>
          <div style={{ fontSize: "54px", fontWeight: 800, lineHeight: 1.12, letterSpacing: "-0.02em" }}>
            Website, aplikasi mobile, dan sistem bisnis custom yang siap produksi.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#b9c3d6",
          }}
        >
          <span>Next.js · Supabase · Android · UI/UX Design</span>
          <span style={{ color: "#4d93ff" }}>codeverse-labs</span>
        </div>
      </div>
    ),
    size,
  );
}
