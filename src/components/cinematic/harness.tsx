"use client"

import { IconArrowUpRight } from "@tabler/icons-react"

const STEPS = [
  { n: "01", tag: "Especificação", title: "O critério nasce antes do código", text: "Casos Dado/Quando/Então escritos contra o contrato real da API, antes de a demanda virar tarefa." },
  { n: "02", tag: "Orquestração", title: "Agentes especializados", text: "Backend, dados e interface em paralelo, cada agente com escopo e isolamento próprios." },
  { n: "03", tag: "Verificação", title: "Quem mede não constrói", text: "Um revisor independente re-executa o que foi entregue. Alegação sem reprodução não conta." },
  { n: "04", tag: "Qualidade", title: "Portões automáticos", text: "Testes, lint e CI em cada repositório, com clareza sobre o que cada portão pega — e o que não pega." },
  { n: "05", tag: "Prova", title: "Jornada ponta a ponta", text: "A interface exercitada de verdade: de onde vêm os passos, quem afirma o dado e o que pode ser julgado." },
]

export function Harness() {
  return (
    <section id="ai-first" className="relative isolate scroll-mt-24 border-t border-white/[0.07] bg-[#050507] px-5 py-20 text-zinc-100 sm:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-emerald-300/85">
          01 · Engenharia AI-first
        </div>
        <h2 className="max-w-4xl text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1.06] tracking-tight text-zinc-50">
          Agentes de IA, com{" "}
          <span className="font-serif font-normal italic text-emerald-200">engenharia no controle.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300">
          Uso agentes de IA no desenvolvimento do dia a dia, sob especificação, verificação independente e testes automatizados. Velocidade sem abrir mão de prova.
        </p>

        {/* Fluxo em 5 passos */}
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-2xl border border-white/10 bg-[#0b0b0e] p-5 transition-colors hover:border-emerald-400/30">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs text-emerald-300">{s.n}</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">{s.tag}</span>
              </div>
              <h3 className="mb-2 text-base font-semibold leading-snug text-zinc-100">{s.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">{s.text}</p>
            </div>
          ))}
        </div>

        {/* Entregas + ferramental próprio */}
        <div className="mt-8 grid gap-4 lg:grid-cols-5">
          <div className="rounded-2xl border border-white/10 bg-[#0b0b0e] p-6 lg:col-span-3">
            <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-emerald-300/80">Na prática</div>
            <ul className="grid gap-3.5 text-sm leading-relaxed text-zinc-300 sm:grid-cols-2">
              {[
                "Features completas com testes automatizados, não rascunhos",
                "Refatorações amplas com rede de segurança em CI",
                "Revisão técnica sistemática de todo diff gerado",
                "Ritmo consistente sem acumular dívida oculta",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0b0e] p-6 lg:col-span-2">
            <div>
              <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-emerald-300/80">Ferramental open source</div>
              <p className="text-sm leading-relaxed text-zinc-300">
                Construo e mantenho utilitários em Rust para reduzir custo de contexto dos agentes no dia a dia: <strong className="text-zinc-100">codemode-cli</strong> (programmatic tool calling) e <strong className="text-zinc-100">rtk</strong> (compressão de output de shell).
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 text-xs font-mono">
              <a
                href="https://github.com/SouzaRodrigo61/codemode-cli"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-zinc-100 transition hover:border-emerald-400/40 hover:text-emerald-200"
              >
                codemode-cli <IconArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://github.com/SouzaRodrigo61/rtk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-zinc-100 transition hover:border-emerald-400/40 hover:text-emerald-200"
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
