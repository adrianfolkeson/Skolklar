import { ImageResponse } from "next/og";
import { STORE } from "@/lib/store";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${STORE.name} – ${STORE.tagline}`;

/** Default OG image — wordmark + tagline on the primary color. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "96px",
          background: "#0e4a45",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Symbol badge */}
        <svg width="88" height="88" viewBox="0 0 32 32">
          <rect width="32" height="32" rx="7" fill="#ffffff" opacity="0.08" />
          <path
            d="M9 16.5 L14 21 L23 11"
            fill="none"
            stroke="#c0862b"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div
          style={{
            display: "flex",
            fontSize: 132,
            fontWeight: 700,
            letterSpacing: "-4px",
            marginTop: 40,
          }}
        >
          {STORE.name}
        </div>
        <div style={{ display: "flex", fontSize: 52, color: "#e7c78a" }}>
          {STORE.tagline}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            color: "rgba(255,255,255,0.75)",
            marginTop: 28,
          }}
        >
          Skolryggsäck · pennfodral · vattenflaskor — inkl. moms, Klarna
        </div>
      </div>
    ),
    { ...size },
  );
}
