import {
  ACESFilmicToneMapping,
  CanvasTexture,
  PMREMGenerator,
  RepeatWrapping,
  SRGBColorSpace,
  WebGLRenderer,
} from "three"
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js"

export function supportsWebGL(): boolean {
  if (typeof window === "undefined") return false
  try {
    const canvas = document.createElement("canvas")
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    )
  } catch {
    return false
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function createStudioRenderer(canvas: HTMLCanvasElement, width: number, height: number): WebGLRenderer {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(width, height, false)
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.08
  return renderer
}

export function createStudioEnvironment(renderer: WebGLRenderer) {
  const pmrem = new PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const envRT = pmrem.fromScene(room, 0.04)
  room.dispose()
  pmrem.dispose()
  return envRT
}

/**
 * Generates a lightweight 256x256 procedural vertical brushed-aluminum grain texture (0 KB network).
 */
export function createBrushedMetalTexture(): CanvasTexture {
  const canvas = document.createElement("canvas")
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext("2d")
  if (ctx) {
    ctx.fillStyle = "#888888"
    ctx.fillRect(0, 0, 256, 256)
    // Deterministic pseudo-random vertical CNC hairline streaks
    let seed = 1337
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }
    for (let x = 0; x < 256; x++) {
      const shade = Math.floor(110 + rand() * 52)
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`
      ctx.fillRect(x, 0, 1, 256)
    }
    for (let i = 0; i < 180; i++) {
      const x = Math.floor(rand() * 256)
      const y = Math.floor(rand() * 256)
      const h = 24 + Math.floor(rand() * 140)
      const v = Math.floor(80 + rand() * 95)
      ctx.fillStyle = `rgba(${v},${v},${v},0.35)`
      ctx.fillRect(x, y, 1, h)
    }
  }
  const tex = new CanvasTexture(canvas)
  tex.wrapS = RepeatWrapping
  tex.wrapT = RepeatWrapping
  tex.repeat.set(2, 2)
  tex.needsUpdate = true
  return tex
}

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v))
}

export function damp(current: number, target: number, lambda: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-lambda * dt))
}
