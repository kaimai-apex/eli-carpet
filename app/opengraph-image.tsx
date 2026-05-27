import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const runtime = "edge";
export const alt = business.og.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: business.brand.primary,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          fontFamily: "sans-serif",
          padding: 80,
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 800 }}>
          {business.displayName}
        </div>
        <div
          style={{
            fontSize: 36,
            marginTop: 16,
            color: business.brand.accent,
          }}
        >
          {business.og.sub}
        </div>
        <div style={{ fontSize: 28, marginTop: 12, opacity: 0.9 }}>
          {business.tagline}
        </div>
        <div style={{ fontSize: 24, marginTop: 32, opacity: 0.85 }}>
          {business.og.foot}
        </div>
      </div>
    ),
    { ...size }
  );
}
