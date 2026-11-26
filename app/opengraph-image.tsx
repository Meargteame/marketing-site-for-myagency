import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Groundwork Leads: septic replacement jobs, not calls";

// Static share image generated at build time (compatible with output: export).
// Mirrors the hero: an orange field over a band of soil.
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#ff8126",
            padding: "56px 64px 48px",
          }}
        >
          <div style={{ display: "flex", fontSize: 32, fontWeight: 800, color: "#111111" }}>
            Groundwork Leads
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 132,
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: "-0.04em",
              color: "#111111",
            }}
          >
            <span>Jobs,</span>
            <span>not calls.</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#161615",
            padding: "36px 64px",
          }}
        >
          <div style={{ display: "flex", fontSize: 30, color: "#f2f2f2", maxWidth: 760 }}>
            Septic replacement jobs, booked onto your calendar. You pay when you close.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "#111111",
              background: "#ff8126",
              padding: "16px 28px",
            }}
          >
            Book a call
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
