"use client"

import { useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import { prefersReducedMotion, supportsWebGL } from "./scene-utils"
import type { ArchId } from "./architecture-monolith-canvas"

const ArchitectureMonolithCanvas = dynamic(() => import("./architecture-monolith-canvas"), {
  ssr: false,
  loading: () => null,
})

interface ArchitectureMonolithStageProps {
  activeArchId: ArchId
  sectionRef: React.RefObject<HTMLElement | null>
}

export function ArchitectureMonolithStage({
  activeArchId,
  sectionRef,
}: ArchitectureMonolithStageProps) {
  const triggerRef = useRef<HTMLDivElement>(null)
  const [enable3D, setEnable3D] = useState(false)
  const [canvasReady, setCanvasReady] = useState(false)

  useEffect(() => {
    const el = triggerRef.current
    if (!el || typeof window === "undefined") return
    const isDesktopOrTablet = window.matchMedia("(min-width: 768px)").matches
    if (!isDesktopOrTablet || prefersReducedMotion() || !supportsWebGL()) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setEnable3D(true)
          io.disconnect()
        }
      },
      { rootMargin: "220px 0px" }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={triggerRef}
      className="relative aspect-[10/8.6] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#050507] select-none"
    >
      {/* Static Blender studio render: instant fallback for mobile / reduced-motion / no-WebGL */}
      <img
        src="/images/3d/architecture-monolith.webp"
        alt="Monólito arquitetural em 4 camadas alternando cerâmica grafite fresada e acrílico jateado"
        width={1000}
        height={860}
        loading="lazy"
        decoding="async"
        className={`pointer-events-none h-full w-full object-contain p-2 transition-opacity duration-500 ${
          canvasReady ? "opacity-0" : "opacity-100"
        }`}
      />

      {enable3D && (
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            canvasReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <ArchitectureMonolithCanvas
            activeArchId={activeArchId}
            sectionRef={sectionRef}
            onReady={() => setCanvasReady(true)}
          />
        </div>
      )}
    </div>
  )
}
