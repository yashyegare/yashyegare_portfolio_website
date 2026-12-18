"use client"

import { useEffect, useState, type MouseEvent } from "react"

type Section = { id: string; name: string }

export function ResumeSectionNav({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState<string | undefined>(sections[0]?.id)

  useEffect(() => {
    let frame = 0
    const headings = sections.map(({ id }) => document.getElementById(`${id}-heading`))
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const reached = headings.filter((node) => node && node.getBoundingClientRect().top <= 120)
        const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2
        setActive(atBottom ? sections.at(-1)?.id : reached.at(-1)?.id.replace(/-heading$/, "") ?? sections[0]?.id)
      })
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [sections])

  function jump(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const heading = document.getElementById(`${id}-heading`)
    if (!heading) return

    event.preventDefault()
    if (window.location.hash !== `#${id}`) window.history.pushState(null, "", `#${id}`)
    heading.focus({ preventScroll: true })
    heading.scrollIntoView({ block: "start" })
    setActive(id)
  }

  return (
    <nav id="resume-sections" aria-label="Résumé sections" className="flex flex-wrap gap-1.5 self-start lg:sticky lg:top-20 lg:grid">
      {sections.map(({ id, name }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "location" : undefined}
          onClick={(event) => jump(event, id)}
          className="inline-flex min-h-11 items-center rounded-md border border-white/10 px-3 text-sm text-zinc-300 transition-colors hover:bg-white/5 hover:text-white aria-[current=location]:border-teal-200/25 aria-[current=location]:bg-teal-300/10 aria-[current=location]:text-teal-200 lg:border-transparent"
        >
          {name}
        </a>
      ))}
    </nav>
  )
}
