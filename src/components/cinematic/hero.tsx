"use client"

import { useEffect, useRef, useState } from "react"
import { IconArrowUpRight, IconBrandLinkedin, IconClock, IconMail, IconMapPin } from "@tabler/icons-react"
import { ClearingModuleStage } from "@/components/three/clearing-module-stage"

const CV_REQUEST_MAIL =
  "mailto:souza.rodrigo61@gmail.com?subject=Solicita%C3%A7%C3%A3o%20de%20CV"

const METRICS = [
  { value: "10+", label: "anos em sistemas críticos", sub: "Caixa · Banco do Brasil · PagSeguro" },
  { value: "4–5M", label: "usuários no app iOS", sub: "Loterias Caixa · picos Mega da Virada" },
  { value: "-90%", label: "em batch de 20 GB", sub: "Banco do Brasil · 50 min → 5 min" },
  { value: "R$ 2M+", label: "em pagamentos cashless", sub: "DivinaPay · 30+ eventos" },
]

export function CinematicHero() {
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

  return (
    <section
      ref={heroRef}
      className="relative isolate -mt-[76px] flex flex-col justify-between bg-[#050507] text-zinc-100"
    >
      {/* Iluminação ambiente contida */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[10%] top-[-6%] h-[480px] w-[560px] rounded-full bg-emerald-500/[0.06] blur-[150px]"
      />

      {/* Sticky leve no desktop (sem scroll-jacking) para manter o gesto das 3 lâminas visível */}
      <div className="relative z-10 w-full lg:min-h-[118svh]">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-12 pt-32 sm:px-8 sm:pt-36 lg:sticky lg:top-20 lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-20">
          {/* Coluna esquerda (~58%): tipografia editorial limpa em Geist Sans */}
          <div className="lg:col-span-7">
            <p className="mb-5 text-sm font-medium text-zinc-400">
              Senior iOS &amp; Full-Stack Engineer <span className="mx-2 text-zinc-600">·</span> Mobile, Fintech e Rust
            </p>

            <h1 className="max-w-2xl text-balance text-[clamp(2.35rem,4.9vw,4.15rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-zinc-50">
              Engenharia de missão crítica,{" "}
              <span className="text-zinc-400">do mobile ao backend.</span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-[1.68] text-zinc-300 sm:text-base">
              Mais de 10 anos entregando apps e sistemas financeiros na Caixa, Banco do Brasil, PagSeguro e fintechs de crédito. Construo em Swift, Flutter, React Native e Rust, com agentes de IA sob especificação e testes automatizados.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#experiencia"
                className="group inline-flex items-center gap-2 rounded-full bg-zinc-50 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-white active:scale-[0.98]"
              >
                Ver trajetória
                <IconArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={CV_REQUEST_MAIL}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-100 transition hover:border-emerald-400/40 hover:bg-white/[0.08] active:scale-[0.98]"
              >
                <IconMail className="h-4 w-4 text-zinc-400" />
                Solicitar CV por email
              </a>
              <a
                href="https://www.linkedin.com/in/souzarodrigo61"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-2 text-sm text-zinc-400 transition hover:text-zinc-100"
              >
                <IconBrandLinkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Coluna direita (desktop >= 1024px): Conceito A — Módulo de Clearing 3D */}
          <div className="hidden lg:col-span-5 lg:flex lg:items-center lg:justify-center">
            <ClearingModuleStage heroRef={heroRef} />
          </div>
        </div>
      </div>

      {/* Métricas reais renderizadas no SSR */}
      <div className="relative z-20 border-t border-white/10 bg-[#08080b]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-white/10 sm:divide-y-0 lg:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.label} className="px-5 py-5 sm:px-7">
              <div className="text-3xl font-semibold tracking-[-0.035em] tabular-nums text-zinc-50 sm:text-4xl">
                {m.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-zinc-200">{m.label}</div>
              <div className="mt-0.5 font-mono text-xs text-zinc-400">{m.sub}</div>
            </div>
          ))}
        </div>
        <div className="border-t border-white/[0.06]">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 font-mono text-xs text-zinc-400 sm:px-8">
            <span className="flex items-center gap-1.5">
              <IconMapPin className="h-3.5 w-3.5 text-emerald-400" />
              Brasília, DF
            </span>
            {clock && (
              <span className="flex items-center gap-1.5 text-zinc-400">
                <IconClock className="h-3.5 w-3.5 text-emerald-400" />
                {clock} UTC-3
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
