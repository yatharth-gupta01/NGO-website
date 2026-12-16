import { ImageResponse } from "next/og";
import { siteContent } from "@/lib/content";

export const alt = siteContent.brand.name;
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
          padding: 64,
          background: "linear-gradient(135deg, #ECFDF5 0%, #FFFFFF 55%, #D1FAE5 100%)",
          color: "#0B3B24",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#15803D",
          }}
        >
          <span>{siteContent.brand.domain}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 0.96,
              textTransform: "uppercase",
            }}
          >
            {siteContent.brand.name}
          </div>
          <div style={{ fontSize: 30, color: "#374151" }}>
            {siteContent.commitmentStrip.heading}
          </div>
        </div>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {siteContent.credentials.map((c) => (
            <div
              key={c}
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                background: "#FFFFFF",
                border: "1px solid #A7F3D0",
                fontSize: 18,
                fontWeight: 700,
                color: "#0B3B24",
              }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
