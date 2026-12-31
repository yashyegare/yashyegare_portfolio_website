import Link from "next/link"
import { HeaderClient } from "./header-client"

const navItems = [
  { name: "Home", path: "/" },
  { name: "Résumé", path: "/resume" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/60">
      <div className="container flex h-14 items-center gap-6">
        <Link href="/" aria-label="Yash Yegare home" className="inline-flex min-h-11 min-w-11 items-center rounded-md">
          <span className="text-xl font-bold">YY</span>
        </Link>
        <HeaderClient navItems={navItems} />
      </div>
    </header>
  )
}
