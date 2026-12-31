import Link from "next/link"
import { Github, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="container flex flex-col items-center justify-between gap-2 py-8 sm:flex-row sm:py-6">
        <div className="text-center sm:text-left">
          {/* The page may have been generated before the year changed. */}
          <p suppressHydrationWarning className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Yash Yegare. All rights reserved.
          </p>
        </div>
        <div className="-mr-3 flex items-center">
          <Link
            href="https://github.com/yashyegare"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-teal-200"
          >
            <Github aria-hidden="true" className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </Link>
          <Link
            href="https://www.linkedin.com/in/yashyegare"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-teal-200"
          >
            <Linkedin aria-hidden="true" className="h-5 w-5" />
            <span className="sr-only">LinkedIn</span>
          </Link>
        </div>
      </div>
    </footer>
  )
}
