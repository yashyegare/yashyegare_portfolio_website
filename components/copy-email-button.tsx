"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"

const RESET_MS = 2000

/** The email address, shown large. Clicking it copies it. */
export function CopyEmailButton({ email }: { email: string }) {
  const [feedback, setFeedback] = useState<"idle" | "copied" | "failed">("idle")
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copyEmail() {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(email)
      setFeedback("copied")
      timer.current = setTimeout(() => setFeedback("idle"), RESET_MS)
    } catch {
      setFeedback("failed")
    }
  }

  const copied = feedback === "copied"

  return (
    <>
      <button
        type="button"
        onClick={copyEmail}
        className="group -mx-2 flex min-h-14 max-w-full items-center gap-3 rounded-md px-2 text-left sm:gap-5"
      >
        <span className="min-w-0 break-all text-[clamp(1.375rem,7vw,2.75rem)] font-semibold leading-tight tracking-tight text-white transition-colors duration-200 group-hover:text-teal-200">
          {email}
        </span>
        <span className={`inline-flex shrink-0 items-center gap-1.5 text-sm transition-colors duration-200 ${copied ? "text-teal-200" : "text-zinc-400 group-hover:text-teal-200"}`}>
          {copied ? <Check key="copied" aria-hidden="true" className="tick-enter h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
          {/* A fixed width keeps the row still when the label changes. */}
          <span className="sr-only sm:not-sr-only sm:min-w-[4.75rem]">{copied ? "Copied" : "Copy email"}</span>
        </span>
      </button>
      <p role="status" className={feedback === "failed" ? "mt-2 text-sm text-zinc-300" : "sr-only"}>
        {copied && "Email address copied."}
        {feedback === "failed" && <>Copying didn’t work. Select it here instead: <span className="select-all text-white">{email}</span></>}
      </p>
    </>
  )
}
