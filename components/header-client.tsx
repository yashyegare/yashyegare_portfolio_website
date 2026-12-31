"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeaderClientProps {
  navItems: { name: string; path: string }[]
}

export function HeaderClient({ navItems }: HeaderClientProps) {
  const toggle = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()
  // Remember where the menu was opened, so any navigation closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)")
    const closeOnDesktop = () => {
      if (desktop.matches) setOpenOn(null)
    }
    desktop.addEventListener("change", closeOnDesktop)
    return () => desktop.removeEventListener("change", closeOnDesktop)
  }, [])

  return (
    <div
      className="flex flex-1 justify-end md:justify-start"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpenOn(null)
          toggle.current?.focus()
        }
      }}
    >
      <Button
        ref={toggle}
        size="icon"
        variant="ghost"
        className="-mr-3 h-11 w-11 md:hidden"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </Button>

      <nav
        id="primary-navigation"
        aria-label="Primary"
        className={`${open ? "menu-entrance grid" : "hidden"} absolute inset-x-0 top-full gap-1 border-b border-zinc-800 bg-black p-4 shadow-xl md:static md:flex md:items-center md:gap-2 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
      >
        {navItems.map(({ name, path }) => {
          const active = pathname === path
          return (
            <Link
              key={path}
              href={path}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpenOn(null)}
              className={`inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors ${
                active ? "bg-white/10 text-white" : "text-zinc-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              {name}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
