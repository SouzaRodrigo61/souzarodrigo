"use client"

import { useEffect, useRef } from "react"
import {
  AmbientLight,
  Color,
  DirectionalLight,
  EdgesGeometry,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  Scene,
  SpotLight,
} from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import {
  clamp01,
  createBrushedMetalTexture,
  createStudioEnvironment,
  createStudioRenderer,
  damp,
} from "./scene-utils"

interface ClearingModuleCanvasProps {
  heroRef: React.RefObject<HTMLElement | null>
  onReady?: () => void
}

export default function ClearingModuleCanvas({ heroRef, onReady }: ClearingModuleCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const onReadyRef = useRef(onReady)
  onReadyRef.current = onReady

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    if (!host || !canvas) return

    let disposed = false
    let rafId = 0
    let inView = true
    let pageVisible = !document.hidden

    const width = Math.max(host.clientWidth, 320)
    const height = Math.max(host.clientHeight, 360)

    const renderer = createStudioRenderer(canvas, width, height)
    const envRT = createStudioEnvironment(renderer)
    const brushedTex = createBrushedMetalTexture()

    const scene = new Scene()
    scene.environment = envRT.texture

    // 85mm-equivalent narrow FOV with comfortable framing margin for full telescoping range
    const camera = new PerspectiveCamera(24, width / height, 0.1, 40)
    camera.position.set(2.55, 1.35, 7.25)
    camera.lookAt(0, 0, 0.1)

    // Controlled dark-studio lighting rig matching approved concept art
    const ambient = new AmbientLight(0x181c24, 0.55)
    scene.add(ambient)

    const keyLight = new DirectionalLight(0xf4f6fa, 2.55)
    keyLight.position.set(-3.8, 4.6, 3.6)
    scene.add(keyLight)

    // Emerald grazing rim light along the right brushed CNC flank
    const emeraldRim = new SpotLight(0x10b981, 7.5, 18, Math.PI * 0.36, 0.68, 1.35)
    emeraldRim.position.set(4.2, 1.2, 0.85)
    emeraldRim.target.position.set(0, 0, 0)
    scene.add(emeraldRim)
    scene.add(emeraldRim.target)

    // Crisp front-left specular fill so the 3 nested smoked glass edges gleam cleanly
    const glassFill = new DirectionalLight(0xe2e8f0, 1.25)
    glassFill.position.set(-1.6, 1.6, 5.2)
    scene.add(glassFill)

    const backRim = new DirectionalLight(0x94a3b8, 0.8)
    backRim.position.set(0.4, 3.2, -3.5)
    scene.add(backRim)

    const root = new Group()
    const baseRotY = -0.06
    const baseRotX = 0.02
    root.rotation.set(baseRotX, baseRotY, 0)
    scene.add(root)

    const blades: { obj: Object3D; baseZ: number; travel: number }[] = []
    let filletMat: MeshStandardMaterial | null = null

    const loader = new GLTFLoader()
    loader.load(
      "/models/clearing-module.glb",
      (gltf) => {
        if (disposed) return
        const model = gltf.scene

        const housingMat = new MeshPhysicalMaterial({
          color: new Color("#171a22"),
          metalness: 0.88,
          roughness: 0.35,
          roughnessMap: brushedTex,
          bumpMap: brushedTex,
          bumpScale: 0.004,
          clearcoat: 0.1,
          clearcoatRoughness: 0.28,
          envMapIntensity: 0.65,
        })

        const cavityMat = new MeshStandardMaterial({
          color: new Color("#06070a"),
          metalness: 0.35,
          roughness: 0.68,
          envMapIntensity: 0.18,
        })

        filletMat = new MeshStandardMaterial({
          color: new Color("#10b981"),
          metalness: 0.48,
          roughness: 0.22,
          emissive: new Color("#10b981"),
          emissiveIntensity: 0.58,
          envMapIntensity: 0.85,
        })

        // Single-pass smoked optical glass: crisp dark reflections & reliable across all GPUs
        const glassMat = new MeshPhysicalMaterial({
          color: new Color("#11171e"),
          metalness: 0.12,
          roughness: 0.09,
          opacity: 0.72,
          transparent: true,
          clearcoat: 1.0,
          clearcoatRoughness: 0.06,
          reflectivity: 0.95,
          envMapIntensity: 1.55,
          depthWrite: false,
        })

        const edgeLineMat = new LineBasicMaterial({
          color: new Color("#cbd5e1"),
          transparent: true,
          opacity: 0.34,
        })

        model.traverse((child) => {
          if (!(child instanceof Mesh)) return
          const n = child.name
          if (n === "Housing" || n === "Cube") {
            child.material = housingMat
          } else if (n === "CavityBack") {
            child.material = cavityMat
          } else if (n === "EmeraldFillet") {
            child.material = filletMat!
          } else if (n.startsWith("Blade_")) {
            child.material = glassMat
            child.renderOrder = n === "Blade_1" ? 1 : n === "Blade_2" ? 2 : 3
            const edges = new EdgesGeometry(child.geometry, 26)
            const wire = new LineSegments(edges, edgeLineMat)
            child.add(wire)

            const idx = n === "Blade_1" ? 1 : n === "Blade_2" ? 2 : 3
            const travel = idx === 1 ? 0.14 : idx === 2 ? 0.3 : 0.48
            blades.push({ obj: child, baseZ: child.position.z, travel })
          }
        })

        root.add(model)
        onReadyRef.current?.()
      },
      undefined,
      () => {
        // Static WebP fallback remains visible seamlessly
      }
    )

    // Scroll-to-gesture (0..1 across upper Hero scroll, damped, ZERO scroll-jacking)
    const state = {
      scrollTarget: 0,
      scrollCurrent: 0,
      pointerX: 0,
      pointerY: 0,
      curPtrX: 0,
      curPtrY: 0,
    }

    const readScrollProgress = () => {
      const targetEl = heroRef.current || host
      const rect = targetEl.getBoundingClientRect()
      // Completes smoothly across the first ~340px while the module is still framed in viewport
      const span = Math.max(rect.height * 0.4, 320)
      state.scrollTarget = clamp01(-rect.top / span)
    }

    const onScroll = () => readScrollProgress()

    const onPointerMove = (e: PointerEvent) => {
      const targetEl = heroRef.current || host
      const rect = targetEl.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      state.pointerX = Math.max(-1, Math.min(1, nx))
      state.pointerY = Math.max(-1, Math.min(1, ny))
    }

    const onPointerLeave = () => {
      state.pointerX = 0
      state.pointerY = 0
    }

    readScrollProgress()
    window.addEventListener("scroll", onScroll, { passive: true })
    const pointerTarget = heroRef.current || host
    pointerTarget.addEventListener("pointermove", onPointerMove, { passive: true })
    pointerTarget.addEventListener("pointerleave", onPointerLeave, { passive: true })

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const w = Math.max(Math.round(entry.contentRect.width), 200)
      const h = Math.max(Math.round(entry.contentRect.height), 240)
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
    const maxParallaxRad = (6 * Math.PI) / 180

    const tick = (now: number) => {
      if (disposed || !inView || !pageVisible) {
        rafId = 0
        return
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      state.scrollCurrent = damp(state.scrollCurrent, state.scrollTarget, 7.0, dt)
      state.curPtrX = damp(state.curPtrX, state.pointerX, 5.5, dt)
      state.curPtrY = damp(state.curPtrY, state.pointerY, 5.5, dt)

      const p = state.scrollCurrent

      // Editorial turn from 3/4 view toward slight open-blade reveal as user scrolls
      root.rotation.y = baseRotY - p * 0.22 + state.curPtrX * maxParallaxRad
      root.rotation.x = baseRotX - p * 0.07 + state.curPtrY * maxParallaxRad * 0.6
      root.position.y = p * 0.06

      // 3 concentric smoked glass blades telescope smoothly forward along +Z
      for (const b of blades) {
        b.obj.position.z = b.baseZ + p * b.travel
      }

      // Satin emerald fillet intensifies gently as blades slide out
      if (filletMat) {
        filletMat.emissiveIntensity = 0.56 + p * 0.85
      }
      emeraldRim.intensity = 7.2 + p * 3.0

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      disposed = true
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
      pointerTarget.removeEventListener("pointermove", onPointerMove)
      pointerTarget.removeEventListener("pointerleave", onPointerLeave)
      document.removeEventListener("visibilitychange", onVisibility)
      ro.disconnect()
      io.disconnect()

      scene.traverse((obj) => {
        if (obj instanceof Mesh || obj instanceof LineSegments) {
          obj.geometry?.dispose()
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
          for (const m of mats) m?.dispose()
        }
      })
      brushedTex.dispose()
      envRT.dispose()
      renderer.dispose()
    }
  }, [heroRef])

  return (
    <div ref={hostRef} className="relative h-full w-full">
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  )
}
