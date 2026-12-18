"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CopyEmailButton({ email }: { email: string }) {
  const [feedback, setFeedback] = useState<"idle" | "copied" | "failed">("idle")

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setFeedback("copied")
    } catch {
      setFeedback("failed")
    }
  }

  return (
    <>
      <Button type="button" variant="outline" className="min-h-11" onClick={copyEmail}>
        {feedback === "copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        {feedback === "copied" ? "Copied" : "Copy email"}
      </Button>
      <span role="status" className={feedback === "failed" ? "basis-full text-sm text-zinc-300" : "sr-only"}>
        {feedback === "copied" ? "Email address copied." : feedback === "failed" ? "Copy the address shown above." : ""}
      </span>
    </>
  )
}
