import type { Metadata } from "next"
import Link from "next/link"

const MAIL =
  "mailto:souza.rodrigo61@gmail.com?subject=Conversa%20sobre%20consultoria%20t%C3%A9cnica&body=O%20que%20voc%C3%AA%20quer%20resolver%20(1%20par%C3%A1grafo)%3A%0A%0AStack%20ou%20app%20envolvido%3A%0A%0APrazo%20que%20voc%C3%AA%20tem%20em%20mente%3A"

const CV_REQUEST_MAIL =
  "mailto:souza.rodrigo61@gmail.com?subject=Solicita%C3%A7%C3%A3o%20de%20CV"

export const metadata: Metadata = {
  title: "Consultoria técnica: mobile, fintech e IA | Rodrigo Souza",
  description:
    "Diagnóstico de app mobile, arquitetura de SDK para parceiros e adoção de engenharia com IA para times — em projetos pontuais com escopo fechado.",
  alternates: { canonical: "/consultoria" },
}

const ofertas = [
  {
    nome: "Diagnóstico de app mobile",
    para: "Flutter, iOS ou React Native em produção",
    texto:
      "Quando o app apresenta travamentos, queda de performance ou falta de visibilidade em produção, faço uma auditoria técnica de arquitetura, telemetria e esteira de publicação, devolvendo um plano priorizado do que corrigir primeiro.",
    entrega: "Relatório técnico, ordem de prioridade e sessão de alinhamento com o time.",
  },
  {
    nome: "SDK e integração para parceiros",
    para: "Produto embarcado em apps de terceiros (B2B2C)",
    texto:
      "Experiência direta construindo SDK white-label em React Native e Flutter: publicação automatizada (OIDC), criptografia ponta a ponta de dados sensíveis e feature flags com kill switch remoto.",
    entrega: "Arquitetura de referência ou entrega por marcos definidos em contrato.",
  },
  {
    nome: "Engenharia com IA para times",
    para: "Times que usam Claude Code, Codex ou Cursor com resultado irregular",
    texto:
      "Ajudo a estruturar um fluxo confiável: especificação antes do código, revisão independente e testes automatizados. Entreguei em produção o DivinaPay (R$ 2M+ em 30+ eventos) — arquitetura própria em Rust/Flutter, acelerada por agentes sob testes — e opero com agentes todos os dias.",
    entrega: "Diagnóstico do fluxo atual, guia prático para o time e acompanhamento inicial.",
  },
  {
    nome: "Acompanhamento técnico pontual",
    para: "Revisão de arquitetura ou destravamento de fase específica",
    texto:
      "Sessões recorrentes ou entregas com início e fim claros para destravar decisões críticas de mobile, observabilidade ou integração backend, sempre conforme disponibilidade de agenda.",
    entrega: "Escopo escrito, marcos objetivos e checkpoints semanais.",
  },
]

const combinados = [
  ["Escopo fechado por escrito", "Antes de começar, fica claro o que entra, o que fica de fora e qual é o critério de conclusão."],
  ["Estimativa transparente", "Prazo realista com justificativa técnica. Se o escopo muda, reavaliamos antes de seguir."],
  ["Checkpoints semanais", "Demonstração objetiva do avanço, sempre com código ou artefato verificável."],
  ["Disponibilidade alinhada", "Atuação pontual e sob consulta de agenda, para manter foco total em cada compromisso assumido."],
]

const provas = [
  ["4–5M usuários", "3+ anos no app iOS das Loterias Caixa (VoiceOver, Apple Wallet e picos como a Mega da Virada)"],
  ["-90% em batch", "Migração de 20 GB no Banco do Brasil (COBOL para Java Quarkus/Spring Batch): de 50 min para 5 min"],
  ["RN e Flutter", "SDK white-label entregue nas duas stacks para operação B2B2C (incluindo parceiro com 200 mil funcionários)"],
]

export default function Consultoria() {
  return (
    <div className="force-dark relative min-h-screen bg-[#050507] text-zinc-200">
      <div aria-hidden className="pointer-events-none fixed left-1/2 top-0 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/[0.06] blur-[140px]" />
      <main className="relative z-10 mx-auto max-w-4xl space-y-16 px-6 py-14 sm:py-20">
        <header className="space-y-6">
          <div className="flex items-center justify-between gap-4 text-xs font-medium">
            <Link href="/" className="text-emerald-400 hover:underline">
              ← souzarodrigo.com.br
            </Link>
            <div className="flex items-center gap-4 text-zinc-400">
              <Link href="/en" className="hover:text-zinc-100">EN</Link>
              <a href={CV_REQUEST_MAIL} className="hover:text-zinc-100">Solicitar CV</a>
            </div>
          </div>

          <p className="text-sm font-medium text-zinc-400">
            Consultoria técnica · Mobile, fintech e IA
          </p>
          <h1 className="text-balance text-[clamp(2.2rem,4.6vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-zinc-50">
            Diagnóstico e arquitetura sênior,{" "}
            <span className="text-zinc-400">com escopo fechado.</span>
          </h1>
          <p className="max-w-2xl text-[15px] leading-[1.68] text-zinc-300 sm:text-base">
            Além da atuação em times de engenharia de produto, realizo consultorias pontuais em arquitetura mobile (iOS, Flutter, React Native), SDKs B2B2C e adoção de agentes de IA sob testes — sempre mediante disponibilidade de agenda.
          </p>
          <a
            href={MAIL}
            className="inline-flex rounded-full bg-zinc-50 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-white active:scale-[0.98]"
          >
            Conversar sobre escopo
          </a>
        </header>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-50">Onde posso ajudar</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {ofertas.map((o) => (
              <article key={o.nome} className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0b0b0e] p-5 transition-colors hover:border-emerald-400/30">
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-zinc-50">{o.nome}</h3>
                <p className="text-xs font-medium text-emerald-400">{o.para}</p>
                <p className="text-[15px] leading-[1.62] text-zinc-300">{o.texto}</p>
                <p className="mt-auto border-t border-white/10 pt-3 text-xs leading-relaxed text-zinc-400">
                  <span className="font-medium text-zinc-200">Entrega: </span>
                  {o.entrega}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-50">Formato de trabalho</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {combinados.map(([t, d]) => (
              <li key={t} className="rounded-2xl border border-white/10 bg-[#0b0b0e] p-4">
                <div className="text-[15px] font-semibold text-zinc-100">{t}</div>
                <div className="mt-1 text-sm leading-relaxed text-zinc-400">{d}</div>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-50">Histórico em produção</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {provas.map(([n, t]) => (
              <div key={n} className="space-y-1.5 rounded-2xl border border-white/10 bg-[#0b0b0e] p-4">
                <div className="text-xl font-semibold tracking-[-0.025em] tabular-nums text-zinc-50">{n}</div>
                <div className="text-sm leading-relaxed text-zinc-300">{t}</div>
              </div>
            ))}
          </div>
        </section>

        <footer className="flex flex-wrap gap-5 border-t border-white/10 pt-6 font-mono text-xs text-zinc-400">
          <a className="hover:text-emerald-300" href={MAIL}>
            souza.rodrigo61@gmail.com
          </a>
          <a className="hover:text-emerald-300" href="https://github.com/SouzaRodrigo61" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="hover:text-emerald-300" href="https://www.linkedin.com/in/souzarodrigo61" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="hover:text-emerald-300" href={CV_REQUEST_MAIL}>
            Solicitar CV por email
          </a>
        </footer>
      </main>
    </div>
  )
}
