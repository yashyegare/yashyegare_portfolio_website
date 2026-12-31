"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Pause, Play } from "lucide-react"
import type { NetworkScene } from "@/components/hero-network-scene"

const liveQuery = "(min-width: 768px) and (prefers-reduced-motion: no-preference)"

function whenIdle(callback: () => void) {
  if ("requestIdleCallback" in window) {
    const id = window.requestIdleCallback(callback, { timeout: 3000 })
    return () => window.cancelIdleCallback(id)
  }
  const id = setTimeout(callback, 600)
  return () => clearTimeout(id)
}

/**
 * Shows `children` (a still image), or the live scene where it is welcome. While the
 * scene is pending, CSS hides the still so the graph can build itself from nothing.
 */
export function HeroNetwork({ children }: { children: ReactNode }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<NetworkScene | null>(null)
  const [state, setState] = useState<"pending" | "live" | "still">("pending")
  const live = state === "live"
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    const area = host?.closest("section")
    if (!host || !area) return

    const media = window.matchMedia(liveQuery)
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection

    let cancelIdle: (() => void) | undefined
    // Bumped on every stop, so a slow import cannot start a scene nobody wants.
    let run = 0

    function stop() {
      run += 1
      cancelIdle?.()
      sceneRef.current?.dispose()
      sceneRef.current = null
      setState("still")
      setPaused(false)
    }

    async function start(host: HTMLElement, area: HTMLElement) {
      const current = run
      try {
        const { createNetworkScene } = await import("@/components/hero-network-scene")
        if (current !== run || sceneRef.current) return
        sceneRef.current = createNetworkScene(host, area, stop)
        setState(sceneRef.current ? "live" : "still")
      } catch {
        // WebGL or the chunk is unavailable.
        if (current === run) setState("still")
      }
    }

    function schedule() {
      cancelIdle?.()
      cancelIdle = whenIdle(() => {
        if (connection?.saveData) setState("still")
        else void start(host!, area!)
      })
    }

    function onMediaChange() {
      if (media.matches) schedule()
      else stop()
    }

    if (media.matches) {
      if (document.readyState === "complete") schedule()
      else window.addEventListener("load", schedule, { once: true })
    }
    media.addEventListener("change", onMediaChange)

    return () => {
      run += 1
      cancelIdle?.()
      window.removeEventListener("load", schedule)
      media.removeEventListener("change", onMediaChange)
      sceneRef.current?.dispose()
      sceneRef.current = null
    }
  }, [])

  function togglePaused() {
    sceneRef.current?.setPaused(!paused)
    setPaused(!paused)
  }

  return (
    <>
      <div aria-hidden="true" data-state={state} className="hero-network pointer-events-none absolute">
        <div className="hero-network-still absolute inset-0">{children}</div>
        <div ref={hostRef} className="absolute inset-0" />
      </div>
      {live && (
        <button
          type="button"
          onClick={togglePaused}
          aria-label={paused ? "Play background animation" : "Pause background animation"}
          className="absolute bottom-0 right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-md text-zinc-500 transition-colors hover:text-teal-200"
        >
          {paused ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
        </button>
      )}
    </>
  )
}
