"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import { prefersReducedMotion, supportsWebGL } from "./scene-utils"

const ClearingModuleCanvas = dynamic(() => import("./clearing-module-canvas"), {
  ssr: false,
  loading: () => null,
})

interface ClearingModuleStageProps {
  heroRef: React.RefObject<HTMLElement | null>
}

export function ClearingModuleStage({ heroRef }: ClearingModuleStageProps) {
  const [enable3D, setEnable3D] = useState(false)
  const [canvasReady, setCanvasReady] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches
    if (!isDesktop || prefersReducedMotion() || !supportsWebGL()) return

    let cancelled = false
    const start = () => {
      if (!cancelled) setEnable3D(true)
    }

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 600 })
      return () => {
        cancelled = true
        window.cancelIdleCallback(id)
      }
    }
    const timer = setTimeout(start, 180)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [])

  return (
    <div className="relative mx-auto aspect-[6/7] w-full max-w-[440px] select-none">
      {/* Static Blender studio render: instant LCP + reduced-motion / non-WebGL fallback */}
      <img
        src="/images/3d/clearing-module.webp"
        alt="Módulo arquitetural de clearing em alumínio anodizado escuro e três lâminas concêntricas de vidro fumê"
        width={960}
        height={1120}
        loading="eager"
        decoding="async"
        className={`pointer-events-none h-full w-full object-contain transition-opacity duration-500 ${
          canvasReady ? "opacity-0" : "opacity-100"
        }`}
      />

      {enable3D && (
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            canvasReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <ClearingModuleCanvas heroRef={heroRef} onReady={() => setCanvasReady(true)} />
        </div>
      )}
    </div>
  )
}
