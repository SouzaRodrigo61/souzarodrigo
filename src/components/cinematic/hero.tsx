"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { IconArrowUpRight, IconClock, IconDownload, IconMapPin } from "@tabler/icons-react"
import { ClearingModuleStage } from "@/components/three/clearing-module-stage"

const METRICS = [
  { value: "10+", label: "anos em sistemas críticos", sub: "Caixa · Banco do Brasil · PagSeguro" },
  { value: "4–5M", label: "usuários no app iOS", sub: "Loterias Caixa · picos Mega da Virada" },
  { value: "-90%", label: "em batch de 20 GB", sub: "Banco do Brasil · 50 min → 5 min" },
  { value: "R$ 2M+", label: "em pagamentos cashless", sub: "DivinaPay · 30+ eventos" },
]

export function CinematicHero() {
  const reduce = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const [clock, setClock] = useState("")

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Sao_Paulo",
      hour: "2-digit",
      minute: "2-digit",
    })
    const tick = () => setClock(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 30_000)
    return () => clearInterval(id)
  }, [])

  const enter = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: false as const,
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] as const },
        }

  return (
    <section
      ref={heroRef}
      className="relative isolate -mt-[76px] flex min-h-[min(100svh,880px)] flex-col justify-between overflow-hidden bg-[#050507] text-zinc-100"
    >
      {/* Iluminação ambiente contida (sem flare ou cortinas) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[12%] top-[-8%] h-[520px] w-[620px] rounded-full bg-emerald-500/[0.08] blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_45%,#050507_100%)]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-5 pb-12 pt-32 sm:px-8 sm:pt-36 lg:grid-cols-12 lg:gap-8">
        {/* Coluna esquerda (~58%): tipografia limpa e sem obstrução */}
        <div className="lg:col-span-7">
          <motion.div
            {...enter(0)}
            className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.22em] text-emerald-300/85"
          >
            <span>Senior iOS & Full-Stack Engineer</span>
            <span className="text-zinc-600" aria-hidden>·</span>
            <span className="text-zinc-400">Mobile · Fintech · Rust</span>
          </motion.div>

          <h1 className="max-w-2xl text-[clamp(2.35rem,5.4vw,4.55rem)] font-semibold leading-[1.04] tracking-tight text-zinc-50">
            <span className="block">Engenharia de missão crítica,</span>
            <span className="block font-serif font-normal italic text-emerald-200">
              do mobile ao backend.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Mais de 10 anos entregando apps e sistemas financeiros na Caixa, Banco do Brasil, PagSeguro e fintechs de crédito. Hoje construo em Swift, Flutter, React Native e Rust, com agentes de IA sob especificação e testes automatizados.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#experiencia"
              className="group inline-flex items-center gap-2.5 rounded-full bg-zinc-50 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-white active:scale-[0.98]"
            >
              Ver trajetória
              <IconArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="/cv/pt"
              download="Rodrigo-Santos-de-Souza-CV-PT.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-zinc-100 transition hover:bg-white/[0.09] active:scale-[0.98]"
            >
              <IconDownload className="h-4 w-4 text-zinc-400" />
              CV (PDF)
            </a>
            <a
              href="/cv/en"
              download="Rodrigo-Santos-de-Souza-CV-EN.pdf"
              className="px-2 py-2 font-mono text-xs text-zinc-400 transition hover:text-emerald-300"
            >
              English CV
            </a>
          </div>
        </div>

        {/* Coluna direita (desktop >= 1024px): Conceito A — Módulo de Clearing 3D */}
        <div className="hidden lg:col-span-5 lg:flex lg:items-center lg:justify-center">
          <ClearingModuleStage heroRef={heroRef} />
        </div>
      </div>

      {/* Métricas reais renderizadas no SSR (sem zerar no HTML inicial) */}
      <div className="relative z-20 border-t border-white/10 bg-[#08080b]/90">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-white/10 sm:divide-y-0 lg:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.label} className="px-5 py-5 sm:px-7">
              <div className="font-serif text-3xl tabular-nums text-zinc-50 sm:text-4xl">
                {m.value}
              </div>
              <div className="mt-1 text-xs font-medium text-zinc-200">{m.label}</div>
              <div className="mt-0.5 font-mono text-[11px] text-zinc-400">{m.sub}</div>
            </div>
          ))}
        </div>
        <div className="border-t border-white/[0.06]">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 font-mono text-[11px] text-zinc-400 sm:px-8">
            <span className="flex items-center gap-1.5">
              <IconMapPin className="h-3.5 w-3.5 text-emerald-400/80" />
              Brasília, DF
            </span>
            {clock && (
              <span className="flex items-center gap-1.5 text-zinc-400">
                <IconClock className="h-3.5 w-3.5 text-emerald-400/80" />
                {clock} UTC-3
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
