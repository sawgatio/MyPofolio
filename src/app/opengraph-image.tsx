import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${siteConfig.name} — ${siteConfig.role}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "68px 72px",
        backgroundColor: "#0b0b0a",
        color: "#f3f2ee",
        fontFamily: "sans-serif",
        borderTop: "6px solid #fb923c",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 22,
          color: "#9b9991",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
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
              width: 44,
              height: 44,
              border: "1.5px solid #fb923c",
              color: "#fb923c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            SC
          </div>
          <span>{siteConfig.name}</span>
        </div>
        <span>{siteConfig.location}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div
          style={{
            fontSize: 64,
            lineHeight: 1.06,
            letterSpacing: "-0.02em",
            fontWeight: 400,
            maxWidth: 980,
          }}
        >
          Building systems that hold up when things go wrong.
        </div>
        <div
          style={{
            fontSize: 26,
            lineHeight: 1.4,
            color: "#c9c7c0",
            maxWidth: 880,
          }}
        >
          {`${siteConfig.role} — concurrency, retries, data consistency, and retrieval evaluation.`}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #262623",
          paddingTop: 24,
          fontSize: 20,
          color: "#9b9991",
        }}
      >
        <span>github.com/sawgatio</span>
        <span style={{ color: "#fb923c" }}>{siteConfig.availability}</span>
      </div>
    </div>,
    { ...size }
  );
}

