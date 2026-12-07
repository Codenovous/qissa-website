import { ImageResponse } from "next/og";
import { palette } from "@/content/theme";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

/** Favicon: gold "Q" on the active theme colour with a thin gold frame. Replace with the client's vector mark when supplied. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: palette().royal, borderRadius: 96 }}>
        <div style={{ position: "absolute", inset: 28, border: "6px solid #c9a24a", borderRadius: 72, display: "flex" }} />
        <div style={{ fontSize: 340, color: "#d9b25e", fontFamily: "serif", lineHeight: 1, marginTop: -20, display: "flex" }}>Q</div>
      </div>
    ),
    size,
  );
}
