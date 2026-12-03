import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// Same values as the primitives in app/globals.css (OG images can't read CSS variables).
const C = { canvas: "#0b1424", fg: "#e2e8f0", muted: "#94a3b8", rule: "#1e293b", accent: "#fcd34d" };

/**
 * Dark social card in the site palette. Content sits inside a 96px margin so it stays clear of
 * the edges when platforms crop it (banner-design safe-zone rule).
 */
export function ogImage({ eyebrow, title, footer }: { eyebrow: string; title: string; footer?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 96,
          background: C.canvas,
          color: C.fg,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <svg width="56" height="56" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="4" fill={C.accent} />
            <path
              d="M6 9v14M6 9h4.5a3.25 3.25 0 0 1 0 6.5H6m0 0h5a3.75 3.75 0 0 1 0 7.5H6M19 9v14M19 9h4a3.25 3.25 0 0 1 0 6.5h-4"
              fill="none"
              stroke={C.canvas}
              strokeWidth="2"
              strokeLinecap="square"
            />
          </svg>
          <div style={{ display: "flex", fontSize: 22, color: C.muted, letterSpacing: 2, textTransform: "uppercase" }}>{eyebrow}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", borderTop: `2px solid ${C.rule}`, paddingTop: 32 }}>
          <div style={{ display: "flex", fontSize: title.length > 60 ? 56 : 72, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2, maxWidth: 960 }}>
            {title}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 40, fontSize: 24, color: C.muted }}>
            <span>Brandan Pratt</span>
            <span style={{ color: C.accent }}>{footer ?? "Software Developer · Nassau, The Bahamas"}</span>
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
