"use client"

import { IconArrowUpRight } from "@tabler/icons-react"

const STEPS = [
  { n: "01", tag: "Especificação", title: "Critério antes do código", text: "Casos Dado/Quando/Então escritos contra o contrato real da API, antes de a demanda virar tarefa." },
  { n: "02", tag: "Orquestração", title: "Agentes especializados", text: "Backend, dados e interface em paralelo, cada agente com escopo e isolamento próprios." },
  { n: "03", tag: "Verificação", title: "Quem mede não constrói", text: "Um revisor independente re-executa o que foi entregue. Alegação sem reprodução não conta." },
  { n: "04", tag: "Qualidade", title: "Portões automáticos", text: "Testes, lint e CI em cada repositório, com clareza sobre o que cada portão pega — e o que não pega." },
  { n: "05", tag: "Prova", title: "Jornada ponta a ponta", text: "Interface exercitada de verdade: de onde vêm os passos, quem afirma o dado e o que pode ser julgado." },
]

export function Harness() {
  return (
    <section id="ai-first" className="relative isolate scroll-mt-24 border-t border-white/[0.08] bg-[#050507] px-5 py-20 text-zinc-100 sm:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-balance text-[clamp(1.85rem,3.4vw,2.65rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-zinc-50">
            Agentes de IA com engenharia no controle
          </h2>
          <p className="text-[15px] leading-[1.68] text-zinc-300 sm:text-base">
            Uso agentes de IA no fluxo diário sob especificação, verificação independente e testes automatizados. Velocidade sem abrir mão de prova.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-2xl border border-white/10 bg-[#0b0b0e] p-5 transition-colors hover:border-white/20">
              <div className="mb-3.5 flex items-center justify-between font-mono text-xs">
                <span className="text-emerald-400">{s.n}</span>
                <span className="text-zinc-400">{s.tag}</span>
              </div>
              <h3 className="mb-2 text-[15px] font-semibold leading-snug tracking-[-0.015em] text-zinc-100">
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">{s.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-5">
          <div className="rounded-2xl border border-white/10 bg-[#0b0b0e] p-6 lg:col-span-3">
            <h3 className="mb-4 text-sm font-semibold text-zinc-200">Na prática</h3>
            <ul className="grid gap-3 text-sm leading-relaxed text-zinc-300 sm:grid-cols-2">
              {[
                "Features completas com testes automatizados, não rascunhos",
                "Refatorações amplas com rede de segurança em CI",
                "Revisão técnica sistemática de todo diff gerado",
                "Ritmo consistente sem acumular dívida oculta",
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0b0e] p-6 lg:col-span-2">
            <div>
              <h3 className="mb-2.5 text-sm font-semibold text-zinc-200">Ferramental open source</h3>
              <p className="text-sm leading-relaxed text-zinc-300">
                Mantenho utilitários em Rust para reduzir custo de contexto dos agentes no dia a dia: <strong className="font-medium text-zinc-100">codemode-cli</strong> (programmatic tool calling) e <strong className="font-medium text-zinc-100">rtk</strong> (compressão de output de shell).
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5 font-mono text-xs">
              <a
                href="https://github.com/SouzaRodrigo61/codemode-cli"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-zinc-100 transition hover:border-emerald-400/40 hover:text-emerald-300"
              >
                codemode-cli <IconArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://github.com/SouzaRodrigo61/rtk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-zinc-100 transition hover:border-emerald-400/40 hover:text-emerald-300"
              >
                rtk <IconArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
