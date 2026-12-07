import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { palette } from "@/content/theme";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Qissa 藏梵軒 · Royal Indo-Persian Mughlai Restaurant, Macau";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/brand/qissa-logo-gold.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: `radial-gradient(ellipse at 50% 40%, ${palette().royalLight} 0%, ${palette().royal} 45%, ${palette().royalDeep} 100%)` }}>
        <div style={{ position: "absolute", inset: 24, border: "2px solid #c9a24a", display: "flex" }} />
        <div style={{ position: "absolute", inset: 34, border: "1px solid rgba(201,162,74,.5)", display: "flex" }} />
        <img src={src} width={420} height={382} alt="" />
        <div style={{ marginTop: 26, color: "#f6eddb", fontSize: 26, letterSpacing: 8, textTransform: "uppercase", display: "flex" }}>
          Macau&apos;s First Royal Indo-Persian Mughlai Restaurant
        </div>
      </div>
    ),
    size,
  );
}
