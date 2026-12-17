"use client"

import { FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ResumeDownloadButton() {
  return (
    <Button
      type="button"
      onClick={() => window.print()}
      className="min-h-11 bg-teal-300 text-zinc-950 hover:bg-teal-200"
    >
      <FileText aria-hidden="true" />
      Print / Save PDF
    </Button>
  )
}
