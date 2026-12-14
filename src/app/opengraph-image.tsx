import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Thuto Maoeng — AI Engineer and IT Professional";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: "#f5f3ee", background: "radial-gradient(ellipse at 82% 20%, #385c72 0%, #233d52 30%, #182733 72%)", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, color: "#b6cfbe", fontSize: 22, letterSpacing: 6 }}><span style={{ display: "flex", width: 52, height: 52, alignItems: "center", justifyContent: "center", border: "1px solid #8fb8a1", borderRadius: 16, fontSize: 28, letterSpacing: 0 }}>t.</span> THUTO MAOENG</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}><div style={{ display: "flex", alignItems: "baseline", fontSize: 76, fontWeight: 700, letterSpacing: -4 }}>AI Engineer<span style={{ color: "#9bc5ad" }}>.</span></div><div style={{ color: "#d1d9da", fontSize: 27, letterSpacing: 1 }}>Software development · Information technology</div></div>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#adc0c3", fontSize: 17, letterSpacing: 3 }}><span>BUILDING THOUGHTFUL INTELLIGENT SYSTEMS</span><span>SOUTH AFRICA</span></div>
    </div>,
    { ...size },
  );
}
