"use client"

import { useEffect } from "react"

const STAGGER_MS = 70
const MAX_STAGGER = 5

/**
 * Fades in the page's `data-reveal` elements the first time they scroll into view.
 * Only elements below the fold are hidden, so nothing flashes and the page stays
 * complete without JavaScript. Render it once per page, after the content.
 */
export function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, index) => {
            const element = target as HTMLElement
            element.style.animationDelay = `${Math.min(index, MAX_STAGGER) * STAGGER_MS}ms`
            element.dataset.reveal = "shown"
            observer.unobserve(element)
          })
      },
      { rootMargin: "0px 0px -40px" },
    )

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
      if (element.dataset.reveal === "shown" || element.getBoundingClientRect().top < window.innerHeight) return
      element.dataset.reveal = "hidden"
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return null
}
