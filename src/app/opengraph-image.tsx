import { ImageResponse } from "next/og";
import { LOGO_DATA_URI } from "@/lib/brand-logo";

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
          backgroundColor: "#1f0f1b",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#f5f1e9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LOGO_DATA_URI}
            alt=""
            width={56}
            height={56}
            style={{ borderRadius: "8px", objectFit: "cover" }}
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "24px", fontWeight: 800, letterSpacing: "0.08em" }}>CODEVERSE</span>
            <span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.42em", color: "#b7ad9c" }}>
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
              color: "#d8b4e2",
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
            color: "#b7ad9c",
          }}
        >
          <span>Next.js · Supabase · Android · UI/UX Design</span>
          <span style={{ color: "#c79db6" }}>codeverse-labs</span>
        </div>
      </div>
    ),
    size,
  );
}
