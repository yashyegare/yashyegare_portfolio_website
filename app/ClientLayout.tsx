"use client"

import type { ReactNode } from "react"
import { Suspense } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function ClientLayout({ children }: { children: ReactNode }) {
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
    </div>
  )
}
