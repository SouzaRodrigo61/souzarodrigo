"use client"

import { motion, useReducedMotion } from "framer-motion"
import { IconArrowUpRight } from "@tabler/icons-react"

const PILLARS = [
  { k: "Recebimento", v: "Entrada pela nota, conferida no celular, direto na doca." },
  { k: "Endereçamento", v: "Cada posição tem endereço: rua, nível e posição. Achar deixa de ser perguntar." },
  { k: "Separação", v: "Pedido conferido bipando o endereço, com fila de trabalho no aparelho da equipe." },
]

const SEGMENTS = ["Distribuidora e atacado", "Autopeças", "Bebidas", "Material de construção", "Varejo com depósito"]

function Phone() {
  const reduce = useReducedMotion()
  return (
    <div className="relative mx-auto w-[250px] sm:w-[276px]">
      <div className="rounded-[2.4rem] border border-white/15 bg-[#0b0b0e] p-3 shadow-2xl shadow-black/70">
        <div className="relative overflow-hidden rounded-[1.85rem] border border-white/10 bg-[#111116] px-4 pb-6 pt-8">
          <div className="absolute left-1/2 top-2.5 h-1.5 w-14 -translate-x-1/2 rounded-full bg-white/10" />
          <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">Separação</div>

          {/* Etiqueta de prateleira com leitor */}
          <div className="relative mt-3 overflow-hidden rounded-xl bg-[#f3efe7] p-4 text-[#0f0f0f]">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#0e7250]">Endereço</div>
            <div className="text-3xl font-black tracking-tight">A-03-02</div>
            <div className="mt-3 flex h-10 items-stretch gap-[2px]" aria-hidden>
              {[3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 1, 2].map((w, i) => (
                <span key={i} className="bg-[#0f0f0f]" style={{ width: w * 2 }} />
              ))}
            </div>
            <motion.div
              aria-hidden
              className="absolute inset-x-2 h-[2px] bg-red-500/90"
              initial={{ top: "24%" }}
              animate={reduce ? { top: "62%" } : { top: ["22%", "84%", "22%"] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <div className="mt-4 space-y-2">
            {["Rua A · nível 03 · posição 02", "Conferido na separação"].map((t, i) => (
              <div key={t} className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-zinc-300">
                <span className={`h-1.5 w-1.5 rounded-full ${i ? "bg-emerald-400" : "bg-zinc-500"}`} />
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function KernosShowcase({ onOpenCaseStudy }: { onOpenCaseStudy?: () => void }) {
  return (
    <section id="kernos" className="relative isolate scroll-mt-24 border-t border-white/[0.07] bg-[#050507] px-5 py-20 text-zinc-100 sm:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-emerald-300/85">
            02 · Produto próprio
          </div>
          <h2 className="text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1.06] tracking-tight text-zinc-50">
            O galpão inteiro <span className="font-serif font-normal italic text-emerald-200">cabe no celular.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300">
            <strong className="font-semibold text-zinc-100">Kernos</strong> é o WMS que construí ponta a ponta para distribuidoras de Brasília e entorno: endereçamento, recebimento pela nota e separação conferida no aparelho da equipe, sem coletor dedicado e ao lado do ERP.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {PILLARS.map((p) => (
              <div key={p.k} className="rounded-2xl border border-white/10 bg-[#0b0b0e] p-4">
                <div className="mb-1.5 font-serif text-xl italic text-zinc-100">{p.k}</div>
                <p className="text-xs leading-relaxed text-zinc-400">{p.v}</p>
              </div>
            ))}
          </div>

          <ul className="mt-6 flex flex-wrap gap-2">
            {SEGMENTS.map((s) => (
              <li key={s} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-zinc-400">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="https://kernos.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-zinc-50 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-white active:scale-[0.98]"
            >
              kernos.com.br
              <IconArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            {onOpenCaseStudy && (
              <button
                type="button"
                onClick={onOpenCaseStudy}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-100 transition hover:border-emerald-400/40 hover:text-emerald-200"
              >
                Ler estudo de caso →
              </button>
            )}
          </div>
          <p className="mt-4 font-mono text-xs text-zinc-400">
            Rust (Axum) · PostgreSQL multi-tenant · React · Clerk · MCP · Cloudflare Workers
          </p>
        </div>

        <div className="lg:col-span-5">
          <Phone />
        </div>
      </div>
    </section>
  )
}
