"use client"

import { Printer } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ResumeDownloadButton() {
  return (
    <Button type="button" variant="outline" onClick={() => window.print()} className="min-h-11">
      <Printer aria-hidden="true" />
      Print
    </Button>
  )
}
