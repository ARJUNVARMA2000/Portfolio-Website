import { readFile } from "node:fs/promises";
import { ImageResponse } from "next/og";
import { SITE } from "@/content/site";

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const terrain = await readFile("public/images/terrain.png", "base64");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f8faff", color: "#101728", padding: "64px 76px", fontSize: 26 }}>
        <div style={{ position: "absolute", top: 68, left: 629, width: 770, height: 490, backgroundImage: `url(data:image/png;base64,${terrain})`, backgroundSize: "100% 100%" }} />
        <div style={{ display: "flex", color: "#515e73" }}>{SITE.location}, NY</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 700, letterSpacing: "-0.07em" }}>
            {SITE.name}<span style={{ color: "#2955ef" }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 38, letterSpacing: "-0.04em", marginTop: 4 }}>{SITE.role}</div>
        </div>
        <div style={{ display: "flex", color: "#2049d5" }}>arjun-varma.com</div>
      </div>
    ),
    size
  );
}
