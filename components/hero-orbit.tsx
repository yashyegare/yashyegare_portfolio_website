"use client"

import { useEffect, useRef } from "react"

const motionQuery = "(min-width: 768px) and (prefers-reduced-motion: no-preference)"

export function HeroOrbit() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const media = window.matchMedia(motionQuery)
    const interactionArea = host.parentElement ?? host
    let disposeScene: (() => void) | undefined
    let pending = false
    let cancelled = false

    async function activate() {
      if (!host || !media.matches || pending || disposeScene) return
      pending = true
      try {
        const THREE = await import("three")
        if (cancelled || !media.matches) return

        const canvas = document.createElement("canvas")
        const context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" })
        if (!context) return

        const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
        const scene = new THREE.Scene()
        const camera = new THREE.OrthographicCamera(-2, 2, 2, -2, 0.1, 20)
        camera.position.z = 6
        const group = new THREE.Group()
        scene.add(group)

        const geometry = new THREE.BufferGeometry().setFromPoints(
          Array.from({ length: 96 }, (_, index) => {
            const angle = (index / 96) * Math.PI * 2
            return new THREE.Vector3(Math.cos(angle) * 1.75, Math.sin(angle) * 1.75, 0)
          }),
        )

        const orbits = [0, 1, 2].map((index) => {
          const material = new THREE.LineBasicMaterial({
            color: index === 1 ? 0x7dd3fc : 0x5eead4,
            transparent: true,
            opacity: index === 0 ? 0.55 : 0.28,
          })
          const ring = new THREE.LineLoop(geometry, material)
          ring.rotation.set(0.52 + index * 0.31, 0.2 + index * 0.29, index * 0.85)
          group.add(ring)
          return ring
        })

        const particles = new THREE.BufferGeometry().setFromPoints(
          Array.from({ length: 38 }, (_, index) => {
            const angle = index * 2.399963
            const radius = 1.12 + ((index * 17) % 23) / 24
            return new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, Math.sin(index) * 0.42)
          }),
        )
        const particleMaterial = new THREE.PointsMaterial({ color: 0xa7f3d0, size: 0.035, transparent: true, opacity: 0.75 })
        group.add(new THREE.Points(particles, particleMaterial))

        let frame = 0
        let started = 0
        let end = 0
        let x = 0
        let y = 0
        let visible = true

        function stop() {
          cancelAnimationFrame(frame)
          frame = 0
        }

        function render(time: number) {
          frame = 0
          if (!visible || document.hidden) return
          const progress = Math.min((time - started) / 3900, 1)
          group.rotation.z = -0.26 + progress * 0.46
          group.rotation.x += (y - group.rotation.x) * 0.09
          group.rotation.y += (x - group.rotation.y) * 0.09
          renderer.render(scene, camera)
          if (time < end) frame = requestAnimationFrame(render)
        }

        function schedule(duration: number) {
          if (!visible || document.hidden) return
          end = Math.max(end, performance.now() + duration)
          if (!frame) frame = requestAnimationFrame(render)
        }

        const resize = new ResizeObserver(([entry]) => {
          const { width, height } = entry.contentRect
          if (!width || !height) return
          const aspect = width / height
          camera.left = -2 * aspect
          camera.right = 2 * aspect
          camera.updateProjectionMatrix()
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
          renderer.setSize(width, height, false)
          schedule(0)
        })

        const intersection = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting
          if (visible) schedule(0)
          else stop()
        })

        function respond(event: PointerEvent) {
          if (event.pointerType === "touch") return
          const rect = interactionArea.getBoundingClientRect()
          x = ((event.clientX - rect.left) / rect.width - 0.5) * 0.45
          y = ((event.clientY - rect.top) / rect.height - 0.5) * 0.45
          schedule(430)
        }

        function reset() {
          x = 0
          y = 0
          schedule(430)
        }

        function onVisibility() {
          if (document.hidden) stop()
          else schedule(0)
        }

        function onContextLost() {
          stop()
          canvas.remove()
        }

        canvas.className = "block h-full w-full"
        host.appendChild(canvas)
        interactionArea.addEventListener("pointermove", respond, { passive: true })
        interactionArea.addEventListener("pointerleave", reset)
        document.addEventListener("visibilitychange", onVisibility)
        canvas.addEventListener("webglcontextlost", onContextLost)
        resize.observe(host)
        intersection.observe(host)
        started = performance.now()
        schedule(3900)

        disposeScene = () => {
          stop()
          resize.disconnect()
          intersection.disconnect()
          interactionArea.removeEventListener("pointermove", respond)
          interactionArea.removeEventListener("pointerleave", reset)
          document.removeEventListener("visibilitychange", onVisibility)
          canvas.removeEventListener("webglcontextlost", onContextLost)
          geometry.dispose()
          particles.dispose()
          particleMaterial.dispose()
          for (const orbit of orbits) orbit.material.dispose()
          renderer.dispose()
          canvas.remove()
        }
      } catch {
        // The CSS backdrop remains visible if WebGL cannot initialize.
      } finally {
        pending = false
      }
    }

    function sync() {
      if (media.matches) void activate()
      else {
        disposeScene?.()
        disposeScene = undefined
      }
    }

    const initialFrame = requestAnimationFrame(sync)
    media.addEventListener("change", sync)
    return () => {
      cancelled = true
      cancelAnimationFrame(initialFrame)
      media.removeEventListener("change", sync)
      disposeScene?.()
    }
  }, [])

  return <div ref={hostRef} aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block" />
}
