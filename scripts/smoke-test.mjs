const origin = new URL(process.argv[2] ?? "https://www.yashyegare.me")

const pageChecks = [
  ["/", ["View Projects", "View Résumé", "id=\"featured-projects\""]],
  ["/resume", ["Download PDF", "Résumé sections", "Kodeshala LLP"]],
  ["/projects", ["MCP Memory Bridge", "RS Realty Solutions"]],
  ["/contact", ["Email me", "Copy email"]],
]

async function request(url) {
  return fetch(url, { signal: AbortSignal.timeout(15_000), redirect: "follow" })
}

const checks = pageChecks.map(([path, markers]) => ({
  name: path,
  async run() {
    const response = await request(new URL(path, origin))
    const html = await response.text()
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const missing = markers.filter(marker => !html.includes(marker))
    if (missing.length) throw new Error(`Missing expected content: ${missing.join(", ")}`)
    return html
  },
}))

checks.push({
  name: "résumé PDF",
  async run() {
    const response = await request(new URL("/api/resume-pdf", origin))
    const bytes = new Uint8Array(await response.arrayBuffer())
    if (!response.ok || !response.headers.get("content-type")?.includes("application/pdf")) {
      throw new Error(`Expected PDF, received HTTP ${response.status} and ${response.headers.get("content-type")}`)
    }
    if (new TextDecoder().decode(bytes.subarray(0, 5)) !== "%PDF-") throw new Error("Invalid PDF signature")
  },
})

let failed = false
const results = await Promise.allSettled(checks.map(check => check.run()))
results.forEach((result, index) => {
  if (result.status === "rejected") {
    failed = true
    console.error(`FAIL ${checks[index].name}: ${result.reason.message}`)
  } else {
    console.log(`PASS ${checks[index].name}`)
  }
})

const home = results[0]
if (home.status === "fulfilled") {
  const featured = home.value.match(/<div id="featured-projects"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? ""
  const demoLinks = [...featured.matchAll(/<a\b[^>]*>/g)].flatMap(([anchor]) => {
    const label = anchor.match(/aria-label="((?:Try predictor|View website|View demo): [^"]+)"/)?.[1]
    const href = anchor.match(/href="([^"]+)"/)?.[1]
    return label && href ? [{ label, href: href.replace(/&amp;/g, "&") }] : []
  })
  if (!demoLinks.length) {
    failed = true
    console.error("FAIL no featured demo links found")
  }
  await Promise.all(demoLinks.map(async ({ label, href }) => {
    try {
      const response = await request(new URL(href, origin))
      await response.body?.cancel()
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      console.log(`PASS ${label} (HTTP reachability)`)
    } catch (error) {
      failed = true
      console.error(`FAIL ${label}: ${error.message}`)
    }
  }))
}

process.exitCode = failed ? 1 : 0
