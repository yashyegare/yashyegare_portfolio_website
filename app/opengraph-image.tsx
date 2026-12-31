import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { networkShapes } from "@/lib/network"

export const alt = "Yash Yegare. Backend systems, AI tools, and web applications."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

function networkImage() {
  const { circles, lines, viewBox } = networkShapes()
  const dots = circles.map(({ x, y, r, opacity }) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5eead4" fill-opacity="${opacity}"/>`).join("")
  const links = lines.map(({ d, opacity }) => `<path d="${d}" stroke="#5eead4" stroke-opacity="${opacity}" stroke-width=".009"/>`).join("")
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="980" height="630">${links}${dots}</svg>`
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`
}

export default async function OpenGraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/images/portrait.jpg"), "base64")

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#000", color: "#fff" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered to a PNG, not the DOM */}
        <img src={networkImage()} alt="" width={980} height={630} style={{ position: "absolute", right: -190, top: 0 }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 630, display: "flex", backgroundImage: "linear-gradient(90deg, #000 50%, rgba(0,0,0,0) 80%)" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", width: 860 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered to a PNG, not the DOM */}
          <img src={`data:image/jpeg;base64,${portrait}`} alt="" width={132} height={132} style={{ borderRadius: 66 }} />
          <div style={{ marginTop: 36, fontSize: 88, letterSpacing: -3, lineHeight: 1 }}>Yash Yegare</div>
          <div style={{ marginTop: 28, fontSize: 34, lineHeight: 1.35, color: "#d4d4d8" }}>
            Backend systems, AI tools, and web applications
          </div>
          <div style={{ marginTop: 40, fontSize: 26, color: "#5eead4" }}>yashyegare.me</div>
        </div>
      </div>
    ),
    size,
  )
}
