"use client"

import { useEffect, useRef, useState, type MouseEvent } from "react"
import { Check, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

const PDF_URL = "/api/resume-pdf"
const FILE_NAME = "Yash-Yegare-Resume.pdf"

function save(href: string) {
  const link = document.createElement("a")
  link.href = href
  link.download = FILE_NAME
  link.click()
}

export function ResumeDownloadButton() {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle")
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  // Fetch the file first, so the tick only appears once it has really arrived.
  async function download(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (state === "loading") return

    clearTimeout(timer.current)
    setState("loading")
    try {
      const response = await fetch(PDF_URL)
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const url = URL.createObjectURL(await response.blob())
      save(url)
      setTimeout(() => URL.revokeObjectURL(url), 10_000)
      setState("done")
      timer.current = setTimeout(() => setState("idle"), 2500)
    } catch {
      setState("idle")
      // Let the browser try the plain link and report any problem itself.
      save(PDF_URL)
    }
  }

  const done = state === "done"

  return (
    <>
      <Button asChild variant="accent" className="min-h-11 min-w-[10.5rem]">
        <a href={PDF_URL} download={FILE_NAME} onClick={download} aria-busy={state === "loading"}>
          {done ? <Check key="done" aria-hidden="true" className="tick-enter" /> : <Download aria-hidden="true" />}
          {done ? "Downloaded" : "Download PDF"}
        </a>
      </Button>
      <span role="status" className="sr-only">{done ? "Résumé downloaded." : ""}</span>
    </>
  )
}
