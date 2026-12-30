import { ImageResponse } from "next/og";

export const alt = "Drive Thru Sips, an independent guide to 7 Brew drinks";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 80, background: "#FFF8EF", color: "#24201C" }}>
      <div style={{ display: "flex", fontSize: 40, color: "#134E4A" }}>Drive Thru Sips</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 92, letterSpacing: -3 }}>Find a drink. Know what to say.</div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 36, color: "#625b50" }}>Flavors, bases and order lines for 7 Brew</div>
      </div>
      <div style={{ display: "flex", fontSize: 28, color: "#8E3452" }}>Independent fan guide. Not affiliated with 7 Brew.</div>
    </div>,
    size,
  );
}
