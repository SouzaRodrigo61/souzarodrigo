"use client"

import { useEffect, useRef } from "react"
import {
  AmbientLight,
  Color,
  DirectionalLight,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  PointLight,
  Scene,
} from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import {
  clamp01,
  createStudioEnvironment,
  createStudioRenderer,
  damp,
} from "./scene-utils"

export type ArchId = "ios-loterias" | "bb-interchange" | "rust-divinapay"

const ARCH_VISUALS: Record<ArchId, { hex: string; focusLayer: 0 | 1 | 2 | 3; activeEdge: 1 | 3 }> = {
  "ios-loterias": { hex: "#10b981", focusLayer: 0, activeEdge: 1 },
  "bb-interchange": { hex: "#f59e0b", focusLayer: 2, activeEdge: 1 },
  "rust-divinapay": { hex: "#06b6d4", focusLayer: 3, activeEdge: 3 },
}

interface ArchitectureMonolithCanvasProps {
  activeArchId: ArchId
  sectionRef: React.RefObject<HTMLElement | null>
  onReady?: () => void
}

export default function ArchitectureMonolithCanvas({
  activeArchId,
  sectionRef,
  onReady,
}: ArchitectureMonolithCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const activeArchRef = useRef<ArchId>(activeArchId)
  const onReadyRef = useRef(onReady)
  onReadyRef.current = onReady

  useEffect(() => {
    activeArchRef.current = activeArchId
  }, [activeArchId])

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    if (!host || !canvas) return

    let disposed = false
    let rafId = 0
    let inView = true
    let pageVisible = !document.hidden

    const width = Math.max(host.clientWidth, 280)
    const height = Math.max(host.clientHeight, 260)

    const renderer = createStudioRenderer(canvas, width, height)
    const envRT = createStudioEnvironment(renderer)

    const scene = new Scene()
    scene.environment = envRT.texture

    // 70mm axonometric-style camera with clean breathing room across compact->exploded scroll
    const camera = new PerspectiveCamera(25, width / height, 0.1, 40)
    camera.position.set(5.1, 3.45, 5.1)
    camera.lookAt(0, -0.02, 0)

    const ambient = new AmbientLight(0x1e222a, 0.65)
    scene.add(ambient)

    const topKey = new DirectionalLight(0xf4f6fa, 2.2)
    topKey.position.set(-2.4, 5.6, 2.4)
    scene.add(topKey)

    const sideRim = new DirectionalLight(0xdbeafe, 1.1)
    sideRim.position.set(4.4, 2.3, 1.4)
    scene.add(sideRim)

    const backFill = new DirectionalLight(0x64748b, 0.55)
    backFill.position.set(-2.6, 1.4, -3.6)
    scene.add(backFill)

    // Single active-color inter-layer bounce light (silky wash on ceramic below, no harsh hotspot)
    const bounceLight = new PointLight(0x10b981, 2.1, 3.8, 1.7)
    bounceLight.position.set(0.18, 0.05, 0.18)
    scene.add(bounceLight)

    const root = new Group()
    scene.add(root)

    const layers: (Object3D | null)[] = [null, null, null, null]
    let edge1Obj: Object3D | null = null
    let edge3Obj: Object3D | null = null
    let edge1Mat: MeshStandardMaterial | null = null
    let edge3Mat: MeshStandardMaterial | null = null
    let acrylic1Mat: MeshPhysicalMaterial | null = null
    let acrylic3Mat: MeshPhysicalMaterial | null = null

    const currentColor = new Color(ARCH_VISUALS[activeArchRef.current].hex)
    const targetColor = new Color(ARCH_VISUALS[activeArchRef.current].hex)
    const neutralEdgeColor = new Color("#272b34")

    const loader = new GLTFLoader()
    loader.load(
      "/models/architecture-monolith.glb",
      (gltf) => {
        if (disposed) return
        const model = gltf.scene

        const ceramicTopMat = new MeshPhysicalMaterial({
          color: new Color("#20232b"),
          metalness: 0.24,
          roughness: 0.44,
          clearcoat: 0.08,
          clearcoatRoughness: 0.32,
          envMapIntensity: 0.65,
        })

        const ceramicMidMat = new MeshPhysicalMaterial({
          color: new Color("#1a1d24"),
          metalness: 0.28,
          roughness: 0.42,
          clearcoat: 0.1,
          clearcoatRoughness: 0.28,
          envMapIntensity: 0.72,
        })

        // Frosted smoked acrylic body (clean visible frosted surface inside the glowing rim)
        acrylic1Mat = new MeshPhysicalMaterial({
          color: new Color("#3c4a4e"),
          metalness: 0.08,
          roughness: 0.3,
          opacity: 0.78,
          transparent: true,
          clearcoat: 0.55,
          clearcoatRoughness: 0.18,
          envMapIntensity: 1.05,
        })

        acrylic3Mat = new MeshPhysicalMaterial({
          color: new Color("#2b3039"),
          metalness: 0.08,
          roughness: 0.32,
          opacity: 0.76,
          transparent: true,
          clearcoat: 0.45,
          clearcoatRoughness: 0.2,
          envMapIntensity: 0.95,
        })

        edge1Mat = new MeshStandardMaterial({
          color: currentColor.clone(),
          metalness: 0.15,
          roughness: 0.22,
          emissive: currentColor.clone(),
          emissiveIntensity: 1.45,
        })

        edge3Mat = new MeshStandardMaterial({
          color: neutralEdgeColor.clone(),
          metalness: 0.2,
          roughness: 0.38,
          emissive: currentColor.clone(),
          emissiveIntensity: 0.0,
        })

        model.traverse((child) => {
          if (!(child instanceof Mesh)) return
          const n = child.name
          if (n === "Layer_0_Client") {
            child.material = ceramicTopMat
            layers[0] = child
          } else if (n === "Layer_1_Domain") {
            child.material = acrylic1Mat!
            layers[1] = child
          } else if (n === "Layer_1_Edge") {
            child.material = edge1Mat!
            edge1Obj = child
          } else if (n === "Layer_2_Persistence") {
            child.material = ceramicMidMat
            layers[2] = child
          } else if (n === "Layer_3_Ops") {
            child.material = acrylic3Mat!
            layers[3] = child
          } else if (n === "Layer_3_Edge") {
            child.material = edge3Mat!
            edge3Obj = child
          }
        })

        root.add(model)
        onReadyRef.current?.()
      },
      undefined,
      () => {
        // Static WebP fallback stays visible cleanly
      }
    )

    const state = {
      scrollTarget: 0.45,
      scrollCurrent: 0.45,
      dragYawTarget: 0,
      dragYawCurrent: 0,
      dragging: false,
      dragStartX: 0,
      layerOffsets: [0, 0, 0, 0],
      edge1Glow: 1.45,
      edge3Glow: 0.0,
    }

    const readScrollProgress = () => {
      const el = sectionRef.current || host
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 900
      const total = vh * 0.95 + rect.height * 0.35
      const traveled = vh * 0.88 - rect.top
      state.scrollTarget = clamp01(traveled / Math.max(total, 1))
    }

    const onScroll = () => readScrollProgress()

    const onPointerDown = (e: PointerEvent) => {
      state.dragging = true
      state.dragStartX = e.clientX
      canvas.setPointerCapture(e.pointerId)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!state.dragging) return
      const dx = e.clientX - state.dragStartX
      const maxRad = (26 * Math.PI) / 180
      state.dragYawTarget = Math.max(-maxRad, Math.min(maxRad, dx * 0.0045))
    }

    const onPointerUp = (e: PointerEvent) => {
      if (!state.dragging) return
      state.dragging = false
      state.dragYawTarget = 0
      try {
        canvas.releasePointerCapture(e.pointerId)
      } catch {}
    }

    readScrollProgress()
    window.addEventListener("scroll", onScroll, { passive: true })
    canvas.addEventListener("pointerdown", onPointerDown)
    canvas.addEventListener("pointermove", onPointerMove)
    canvas.addEventListener("pointerup", onPointerUp)
    canvas.addEventListener("pointercancel", onPointerUp)

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const w = Math.max(Math.round(entry.contentRect.width), 220)
      const h = Math.max(Math.round(entry.contentRect.height), 220)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h, false)
    })
    ro.observe(host)

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = !!entry?.isIntersecting
        if (inView && pageVisible && !rafId && !disposed) {
          lastTime = performance.now()
          rafId = requestAnimationFrame(tick)
        }
      },
      { threshold: 0.02 }
    )
    io.observe(host)

    const onVisibility = () => {
      pageVisible = !document.hidden
      if (inView && pageVisible && !rafId && !disposed) {
        lastTime = performance.now()
        rafId = requestAnimationFrame(tick)
      }
    }
    document.addEventListener("visibilitychange", onVisibility)

    let lastTime = performance.now()

    const tick = (now: number) => {
      if (disposed || !inView || !pageVisible) {
        rafId = 0
        return
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      state.scrollCurrent = damp(state.scrollCurrent, state.scrollTarget, 6.5, dt)
      state.dragYawCurrent = damp(
        state.dragYawCurrent,
        state.dragYawTarget,
        state.dragging ? 12.0 : 5.5,
        dt
      )

      const p = state.scrollCurrent
      const cfg = ARCH_VISUALS[activeArchRef.current]

      targetColor.set(cfg.hex)
      currentColor.lerp(targetColor, 1 - Math.exp(-7.5 * dt))
      bounceLight.color.copy(currentColor)

      // Compact architectural stack (0.18) -> cleanly exploded layers (0.50)
      const spacing = 0.18 + p * 0.32
      const baseYs = [1.5 * spacing, 0.5 * spacing, -0.5 * spacing, -1.5 * spacing]

      root.rotation.y = (p - 0.5) * 0.22 + state.dragYawCurrent
      root.rotation.x = (p - 0.5) * 0.06

      for (let i = 0; i < 4; i++) {
        const isFocused = i === cfg.focusLayer
        const targetShift = isFocused ? 0.1 : 0
        state.layerOffsets[i] = damp(state.layerOffsets[i], targetShift, 7.0, dt)
        const layer = layers[i]
        if (layer) {
          layer.position.y = baseYs[i]
          layer.position.x = state.layerOffsets[i]
          layer.position.z = state.layerOffsets[i]
        }
      }

      if (edge1Obj && layers[1]) {
        edge1Obj.position.copy(layers[1].position)
      }
      if (edge3Obj && layers[3]) {
        edge3Obj.position.copy(layers[3].position)
      }

      const wantEdge1 = cfg.activeEdge === 1 ? 1.45 : 0.0
      const wantEdge3 = cfg.activeEdge === 3 ? 1.45 : 0.0
      state.edge1Glow = damp(state.edge1Glow, wantEdge1, 7.0, dt)
      state.edge3Glow = damp(state.edge3Glow, wantEdge3, 7.0, dt)

      if (edge1Mat) {
        edge1Mat.emissive.copy(currentColor)
        edge1Mat.emissiveIntensity = state.edge1Glow
        edge1Mat.color.copy(cfg.activeEdge === 1 ? currentColor : neutralEdgeColor)
      }
      if (edge3Mat) {
        edge3Mat.emissive.copy(currentColor)
        edge3Mat.emissiveIntensity = state.edge3Glow
        edge3Mat.color.copy(cfg.activeEdge === 3 ? currentColor : neutralEdgeColor)
      }

      const targetBounceY = cfg.activeEdge === 1 ? baseYs[1] - 0.16 : baseYs[3] + 0.16
      bounceLight.position.y = damp(bounceLight.position.y, targetBounceY, 7.0, dt)

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      disposed = true
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
      canvas.removeEventListener("pointerdown", onPointerDown)
      canvas.removeEventListener("pointermove", onPointerMove)
      canvas.removeEventListener("pointerup", onPointerUp)
      canvas.removeEventListener("pointercancel", onPointerUp)
      document.removeEventListener("visibilitychange", onVisibility)
      ro.disconnect()
      io.disconnect()

      scene.traverse((obj) => {
        if (obj instanceof Mesh) {
          obj.geometry?.dispose()
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
          for (const m of mats) m?.dispose()
        }
      })
      envRT.dispose()
      renderer.dispose()
    }
  }, [sectionRef])

  return (
    <div ref={hostRef} className="relative h-full w-full">
      <canvas
        ref={canvasRef}
        className="block h-full w-full cursor-grab active:cursor-grabbing"
        style={{ touchAction: "pan-y" }}
        aria-hidden="true"
      />
    </div>
  )
}
