"use client"

import { useEffect, useRef, useState, type MouseEvent } from "react"

type Section = { id: string; name: string }

/** Headings count as reached once they sit just under the sticky bars. */
const REACHED_OFFSET = 144
const JUMP_TIMEOUT_MS = 1000

export function ResumeSectionNav({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState<string | undefined>(sections[0]?.id)
  const listRef = useRef<HTMLDivElement>(null)
  const markerRef = useRef<HTMLSpanElement>(null)
  // While a click scrolls the page, the marker goes straight to its target.
  const jumping = useRef(false)
  const jumpTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    let frame = 0
    const headings = sections.map(({ id }) => document.getElementById(`${id}-heading`))
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (jumping.current) return
        const reached = headings.filter((node) => node && node.getBoundingClientRect().top <= REACHED_OFFSET)
        const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2
        setActive(atBottom ? sections.at(-1)?.id : reached.at(-1)?.id.replace(/-heading$/, "") ?? sections[0]?.id)
      })
    }
    const endJump = () => {
      clearTimeout(jumpTimer.current)
      jumping.current = false
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    window.addEventListener("scrollend", endJump)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(jumpTimer.current)
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
      window.removeEventListener("scrollend", endJump)
    }
  }, [sections])

  useEffect(() => {
    const list = listRef.current
    const marker = markerRef.current
    const link = list?.querySelector<HTMLElement>('[aria-current="location"]')
    if (!list || !marker || !link) return

    const place = () => {
      marker.style.width = `${link.offsetWidth}px`
      marker.style.height = `${link.offsetHeight}px`
      marker.style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop}px)`
    }

    place()
    // Turn transitions on only after the first placement, so it does not fly in.
    const frame = requestAnimationFrame(() => { marker.dataset.ready = "true" })
    // On small screens the row scrolls sideways; keep the current section centred.
    list.scrollTo({ left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2 })

    const observer = new ResizeObserver(place)
    observer.observe(list)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [active])

  function jump(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const heading = document.getElementById(`${id}-heading`)
    if (!heading) return

    event.preventDefault()
    if (window.location.hash !== `#${id}`) window.history.pushState(null, "", `#${id}`)
    jumping.current = true
    clearTimeout(jumpTimer.current)
    jumpTimer.current = setTimeout(() => { jumping.current = false }, JUMP_TIMEOUT_MS)
    heading.focus({ preventScroll: true })
    heading.scrollIntoView({ block: "start" })
    setActive(id)
  }

  return (
    <nav
      id="resume-sections"
      aria-label="Résumé sections"
      className="sticky top-14 z-30 -mx-4 border-b border-white/10 bg-black/90 backdrop-blur sm:-mx-8 lg:top-24 lg:mx-0 lg:self-start lg:border-0 lg:bg-transparent lg:backdrop-blur-none"
    >
      <div ref={listRef} className="resume-section-list relative flex gap-1 overflow-x-auto px-4 py-2 sm:px-8 lg:grid lg:overflow-visible lg:p-0">
        <span ref={markerRef} aria-hidden="true" className="resume-section-marker pointer-events-none absolute left-0 top-0 rounded-md bg-teal-300/10 ring-1 ring-inset ring-teal-200/20" />
        {sections.map(({ id, name }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            onClick={(event) => jump(event, id)}
            className="relative inline-flex min-h-11 shrink-0 items-center rounded-md px-3 text-sm text-zinc-400 transition-colors duration-300 hover:text-white aria-[current=location]:text-teal-200"
          >
            {name}
          </a>
        ))}
      </div>
    </nav>
  )
}
