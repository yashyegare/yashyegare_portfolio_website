"use client"

import { useEffect, useRef, type ReactNode } from "react"

/** How far down the viewport the timeline is filled to. */
const READING_LINE = 0.58

/** Fills each `data-timeline-item` as it is read, through the `--fill` variable and `data-reached`. */
export function Timeline({ children, className, label }: { children: ReactNode; className?: string; label: string }) {
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const items = [...list.querySelectorAll<HTMLElement>("[data-timeline-item]")]
    let frame = 0

    function update() {
      frame = 0
      const line = window.innerHeight * READING_LINE
      const bounds = items.map((item) => item.getBoundingClientRect())
      items.forEach((item, index) => {
        const { top, height } = bounds[index]
        item.style.setProperty("--fill", Math.min(Math.max((line - top) / height, 0), 1).toFixed(3))
        item.toggleAttribute("data-reached", top <= line)
      })
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [])

  return <ol ref={listRef} role="list" aria-label={label} className={className}>{children}</ol>
}
