"use client"

import type { ReactNode } from "react"
import { Suspense, useEffect } from "react"
import { usePathname } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ToastProvider } from "@/components/toast-provider"

export default function ClientLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-enter")
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: 0.1 })

    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[60] focus:rounded-md focus:bg-background focus:p-3"
      >
        Skip to content
      </a>
      <Header />
      <Suspense>
        <main id="main-content" tabIndex={-1} className="flex-1 scroll-mt-16">{children}</main>
      </Suspense>
      <Footer />
      <ToastProvider />
    </div>
  )
}
