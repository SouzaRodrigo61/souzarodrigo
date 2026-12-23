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
    renderer.toneMappingExposure = 1.18
    const envRT = createStudioEnvironment(renderer)
    const brushedTex = createBrushedMetalTexture()

    const scene = new Scene()
    scene.environment = envRT.texture

    // 85mm-equivalent architectural product framing
    const camera = new PerspectiveCamera(24, width / height, 0.1, 40)
    camera.position.set(2.55, 1.35, 7.15)
    camera.lookAt(0, 0, 0.12)

    // Sculpted dark-studio lighting rig for crisp CNC cutout against #050507
    const ambient = new AmbientLight(0x222733, 0.72)
    scene.add(ambient)

    // Strong cool-neutral top-left key igniting the 45-degree chamfer & brushed metal sheen
    const keyLight = new DirectionalLight(0xf8fafc, 3.45)
    keyLight.position.set(-4.2, 5.0, 3.8)
    scene.add(keyLight)

    // Dedicated left-edge architectural rim separating the dark block cleanly from #050507
    const leftEdgeRim = new DirectionalLight(0xcbd5e1, 1.95)
    leftEdgeRim.position.set(-5.2, 0.9, -1.6)
    scene.add(leftEdgeRim)

    // Controlled emerald grazing spot light across the right brushed aluminum flank
    const emeraldRim = new SpotLight(0x10b981, 11.5, 18, Math.PI * 0.38, 0.65, 1.25)
    emeraldRim.position.set(4.1, 1.25, 1.05)
    emeraldRim.target.position.set(0, 0, 0)
    scene.add(emeraldRim)
    scene.add(emeraldRim.target)

    // Crisp front-left specular fill so the 3 nested smoked glass blades read unmistakably
    const glassFill = new DirectionalLight(0xe2e8f0, 1.65)
    glassFill.position.set(-1.5, 1.8, 5.4)
    scene.add(glassFill)

    const backRim = new DirectionalLight(0x94a3b8, 1.15)
    backRim.position.set(0.6, 3.4, -3.6)
    scene.add(backRim)

    const root = new Group()
    const baseRotY = -0.08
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
          color: new Color("#232833"),
          metalness: 0.88,
          roughness: 0.31,
          roughnessMap: brushedTex,
          bumpMap: brushedTex,
          bumpScale: 0.0075,
          clearcoat: 0.14,
          clearcoatRoughness: 0.24,
          envMapIntensity: 0.95,
        })

        const cavityMat = new MeshStandardMaterial({
          color: new Color("#07090d"),
          metalness: 0.35,
          roughness: 0.66,
          envMapIntensity: 0.22,
        })

        filletMat = new MeshStandardMaterial({
          color: new Color("#10b981"),
          metalness: 0.45,
          roughness: 0.2,
          emissive: new Color("#10b981"),
          emissiveIntensity: 0.65,
          envMapIntensity: 0.95,
        })

        const glassMat = new MeshPhysicalMaterial({
          color: new Color("#151d26"),
          metalness: 0.14,
          roughness: 0.08,
          opacity: 0.74,
          transparent: true,
          clearcoat: 1.0,
          clearcoatRoughness: 0.05,
          reflectivity: 0.96,
          envMapIntensity: 1.75,
          depthWrite: false,
        })

        const edgeLineMat = new LineBasicMaterial({
          color: new Color("#e2e8f0"),
          transparent: true,
          opacity: 0.44,
        })

        const housingEdgeMat = new LineBasicMaterial({
          color: new Color("#94a3b8"),
          transparent: true,
          opacity: 0.14,
        })

        model.traverse((child) => {
          if (!(child instanceof Mesh)) return
          const n = child.name
          if (n === "Housing" || n === "Cube") {
            child.material = housingMat
            const chamferEdges = new EdgesGeometry(child.geometry, 32)
            child.add(new LineSegments(chamferEdges, housingEdgeMat))
          } else if (n === "CavityBack") {
            child.material = cavityMat
          } else if (n === "EmeraldFillet") {
            child.material = filletMat!
          } else if (n.startsWith("Blade_")) {
            child.material = glassMat
            child.renderOrder = n === "Blade_1" ? 1 : n === "Blade_2" ? 2 : 3
            const edges = new EdgesGeometry(child.geometry, 26)
            child.add(new LineSegments(edges, edgeLineMat))

            const idx = n === "Blade_1" ? 1 : n === "Blade_2" ? 2 : 3
            const travel = idx === 1 ? 0.16 : idx === 2 ? 0.34 : 0.54
            blades.push({ obj: child, baseZ: child.position.z, travel })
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
      // Synced to the gentle sticky desktop travel (~380px) so 0->100% unfolds cleanly in view
      const span = Math.max(rect.height * 0.34, 340)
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

      root.rotation.y = baseRotY - p * 0.22 + state.curPtrX * maxParallaxRad
      root.rotation.x = baseRotX - p * 0.07 + state.curPtrY * maxParallaxRad * 0.6
      root.position.y = p * 0.05

      for (const b of blades) {
        b.obj.position.z = b.baseZ + p * b.travel
      }

      if (filletMat) {
        filletMat.emissiveIntensity = 0.62 + p * 0.9
      }
      emeraldRim.intensity = 11.2 + p * 3.8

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
