import { ImageResponse } from "next/og"

export const ogSize = { width: 1200, height: 630 }

/**
 * Link-preview card (LinkedIn, X, Slack). Rendered at build time for each page,
 * so the preview always matches the page's own title.
 */
export function ogCard({ eyebrow, title }: { eyebrow: string; title: string }) {
  const long = title.length > 60
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #020617 0%, #3b0764 55%, #1e1b4b 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#c4b5fd",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: long ? 60 : 76,
            fontWeight: 700,
            lineHeight: 1.12,
            maxWidth: 1040,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>Nora Ekramy</div>
            <div style={{ display: "flex", fontSize: 26, color: "#94a3b8", marginTop: 6 }}>
              Applied AI Engineer
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#67e8f9" }}>noraekramy.com</div>
        </div>
      </div>
    ),
    ogSize,
  )
}
