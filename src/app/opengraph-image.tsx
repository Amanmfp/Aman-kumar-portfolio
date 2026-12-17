import { ImageResponse } from "next/og";

import { siteConfig } from "@/constants";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const host = siteConfig.url.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#000",
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(96,140,255,0.22) 0%, rgba(0,0,0,0) 60%)",
          color: "#fafafa",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 24,
            color: "#a1a1a1",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#4ade80",
            }}
          />
          Available for opportunities
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 600,
              letterSpacing: "-0.045em",
              lineHeight: 1,
            }}
          >
            {siteConfig.name}
          </div>
          <div style={{ fontSize: 40, color: "#a1a1a1" }}>
            {siteConfig.author.role}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 28,
            fontSize: 26,
            color: "#a1a1a1",
          }}
        >
          <div>{host}</div>
          <div style={{ display: "flex", gap: 28 }}>
            <div>React</div>
            <div>Next.js</div>
            <div>TypeScript</div>
            <div>AWS</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
