"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
  IconMapPin,
  IconDownload,
  IconArrowUpRight,
  IconDeviceMobile,
  IconServer,
  IconCpu,
  IconBuildingBank,
  IconCheck,
  IconCopy,
  IconLayersLinked,
  IconShieldCheck,
  IconBolt,
  IconStar,
  IconGitFork,
  IconMenu2,
  IconX,
} from "@tabler/icons-react"
import { HeroModal } from "@/components/ui/hero-modal"
import { Project, Experience } from "@/lib/store"
import { CinematicHero } from "@/components/cinematic/hero"
import { Harness } from "@/components/cinematic/harness"
import { KernosShowcase } from "@/components/cinematic/kernos"
import { CreditsStrip, RevealSection, ScrollProgress } from "@/components/cinematic/scene"
import { ArchitectureSimulator } from "@/components/ui/architecture-simulator"

const kernosCaseStudy: Project = {
  id: "kernos",
  title: "Kernos — WMS no celular",
  category: "WMS para Distribuidoras",
  role: "Fundador e Desenvolvedor",
  period: "2026 - Presente",
  description:
    "WMS sem coletor, no celular da equipe e ao lado do ERP, para distribuidoras de Brasília e entorno: endereçamento, recebimento pela nota e separação conferida.",
  impact:
    "Produto entregue ponta a ponta (mobile, API Rust, PostgreSQL multi-tenant com isolamento testado e endpoint MCP).",
  technologies: ["Rust", "Axum", "PostgreSQL multi-tenant", "React", "Clerk", "MCP", "Cloudflare Workers"],
  image: "/data/markdown/media/kernos-etiqueta.svg",
  link: "https://kernos.com.br",
  hasHeroModal: true,
  markdownFile: "kernos.md",
}

const featuredProjects: (Project & { highlightMetric: string; highlightLabel: string })[] = [
  {
    id: "divinapay",
    title: "DivinaPay (Divina Cashless)",
    category: "Pagamentos em Eventos",
    role: "Sócio Desenvolvedor",
    period: "2024 – 2025 (encerrada)",
    description:
      "Plataforma completa de gestão e pagamentos cashless para eventos presenciais. App mobile em Flutter 3.31+, backend assíncrono em Rust (Axum e Salvo.rs), PostgreSQL via Supabase e painel operacional em Svelte 5.",
    impact:
      "Processou R$ 2M+ em transações em 30+ eventos presenciais, suportando picos elevados de usuários simultâneos.",
    technologies: ["Flutter 3.31+", "Rust", "Axum", "PostgreSQL", "Supabase", "Svelte 5", "Coolify"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3",
    link: "https://divinapay.com",
    hasHeroModal: true,
    markdownFile: "divinapay.md",
    highlightMetric: "R$ 2M+",
    highlightLabel: "30+ eventos",
  },
  {
    id: "church-management",
    title: "Gestão de Campanhas Multi-tenant",
    category: "SaaS & Infraestrutura Própria",
    role: "Desenvolvedor (Voluntário)",
    period: "2023 – Presente",
    description:
      "Sistema de campanhas e gestão financeira evoluído de Flutter para Next.js + Rust (Axum), com isolamento multi-tenant por organização em PostgreSQL e deploy automatizado em VPS própria no Brasil com Coolify.",
    impact:
      "Arquitetura multi-tenant isolada por tenant em todas as consultas, API em Rust de baixa latência e operação autogerenciada com Docker + Coolify.",
    technologies: ["Next.js", "Rust", "Axum", "Multi-tenant", "PostgreSQL", "VPS", "Coolify"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop&ixlib=rb-4.0.3",
    hasHeroModal: true,
    markdownFile: "church-management.md",
    highlightMetric: "Multi-tenant",
    highlightLabel: "Rust + Next.js + Coolify",
  },
]

const enterpriseClients = [
  { name: "Caixa Econômica Federal", role: "Loterias Caixa iOS · 4–5M usuários" },
  { name: "Banco do Brasil", role: "Intercâmbio 20 GB (-90%) & Blockchain SBP" },
  { name: "PagSeguro", role: "Saque-Aniversário FGTS Mobile" },
  { name: "Natura & Co", role: "Natura Pay & Natura FVN Mobile" },
  { name: "Polícia Federal", role: "Sustentação de Sistemas Legados" },
  { name: "DivinaPay", role: "Pagamentos Cashless · R$ 2M+" },
]

const skillPillars = [
  {
    icon: <IconDeviceMobile className="h-5 w-5 text-emerald-400" />,
    title: "Mobile Nativo & Multiplataforma",
    description:
      "Base sólida em iOS nativo (Swift, UIKit, SwiftUI, Combine, Core Data, TCA, Apple Wallet e VoiceOver) combinada com entrega em produção em Flutter (BLoC), React Native e SDKs white-label B2B2C.",
    stack: ["Swift", "UIKit / Storyboard", "SwiftUI", "Combine", "TCA", "Core Data", "Flutter", "BLoC", "React Native", "Kotlin/Android"],
  },
  {
    icon: <IconServer className="h-5 w-5 text-cyan-400" />,
    title: "Backend & Sistemas de Alta Performance",
    description:
      "Construção de APIs multi-tenant, microsserviços financeiros e pipelines batch de alto volume com foco em segurança de tipos, concorrência previsível e baixa pegada de memória.",
    stack: ["Rust (Axum/Salvo)", "Java (Quarkus, Spring Batch)", "Node.js / TS", ".NET Core", "PostgreSQL", "Supabase", "Redis"],
  },
  {
    icon: <IconBuildingBank className="h-5 w-5 text-amber-400" />,
    title: "FinTech & Escala Enterprise",
    description:
      "Experiência em fluxos de crédito consignado com biometria antifraude, apps bancários com milhões de usuários, validação de taxas de intercâmbio (Visa, Master, Elo) e modernização de mainframe COBOL.",
    stack: ["Crédito Consignado", "Loterias Caixa", "PagSeguro FGTS", "Interchange BB", "Cashless POS", "COBOL / Natural", "Hyperledger Fabric"],
  },
  {
    icon: <IconCpu className="h-5 w-5 text-violet-400" />,
    title: "Engenharia AI-first & Infraestrutura",
    description:
      "Orquestração diária de agentes de IA sob especificação, verificação independente e testes automatizados, apoiada por observabilidade em produção, CI/CD e operação self-hosted.",
    stack: ["Claude Code / Codex", "MCP", "codemode-cli", "RTK", "Docker / K8s", "Coolify", "GitHub Actions", "Bitrise", "Datadog RUM"],
  },
]

const featuredOpenSource = {
  title: "SwiftDataTCA",
  description:
    "Referência e exemplo pioneiro integrando SwiftData (WWDC 2023) com The Composable Architecture (TCA) para apps iOS modernos, construído junto à comunidade Point-Free.",
  stars: 82,
  forks: 11,
  tech: ["Swift", "SwiftData", "TCA", "iOS 17+"],
  link: "https://github.com/SouzaRodrigo61/SwiftDataTCA",
}

const openSourceProjects = [
  {
    title: "codemode-cli",
    description:
      "Binário Rust de programmatic tool calling para agentes de IA: um script Rhai sandboxed substitui N tool-calls por 1, sem MCP nem processo residente.",
    stars: 0,
    forks: 0,
    tech: ["Rust", "Rhai", "AI Agents", "Sandbox"],
    link: "https://github.com/SouzaRodrigo61/codemode-cli",
  },
  {
    title: "rtk",
    description:
      "Proxy CLI em Rust que comprime output de shell antes de entrar no contexto do agente; fork público com filtros também embutidos no codemode-cli.",
    stars: 0,
    forks: 0,
    tech: ["Rust", "CLI", "Context Economy", "AI Agents"],
    link: "https://github.com/SouzaRodrigo61/rtk",
  },
  {
    title: "ios-health-tracking",
    description:
      "Rastreador de métricas de saúde e sintomas em SwiftUI + Combine com integração nativa ao Apple HealthKit.",
    stars: 4,
    forks: 1,
    tech: ["Swift", "HealthKit", "SwiftUI", "Combine"],
    link: "https://github.com/SouzaRodrigo61/ios-health-tracking",
  },
  {
    title: "cashew",
    description:
      "Demonstração de Clean Architecture aplicada a apps Swift/iOS com separação clara de camadas e foco em testabilidade.",
    stars: 3,
    forks: 0,
    tech: ["Swift", "iOS", "Clean Architecture", "Unit Tests"],
    link: "https://github.com/SouzaRodrigo61/cashew",
  },
]

const educationData = [
  {
    title: "Pós-graduação em Desenvolvimento Mobile",
    institution: "Universidade Católica de Brasília (UCB)",
    period: "2019 – 2021",
    status: "Concluído",
    description:
      "Especialização focada em ecossistema Apple iOS, Swift, SwiftUI, arquiteturas reativas e projetos aplicados com HealthKit.",
  },
  {
    title: "Bacharelado em Sistemas de Informação",
    institution: "Centro Universitário Projeção",
    period: "2016 – 2019",
    status: "Concluído",
    description:
      "Formação em engenharia de software, algoritmos, arquitetura de computadores, redes e governança de TI.",
  },
  {
    title: "Ciência da Computação (Fundamentos)",
    institution: "Universidade Católica de Brasília (UCB)",
    period: "2014 – 2015",
    status: "Ciclo Básico",
    description:
      "Fundamentação teórica em estruturas de dados, linguagens estruturadas (C, Java) e matemática discreta.",
  },
]

export function HomeClient({ initialExperiences }: { initialExperiences: Experience[] }) {
  const [selectedItem, setSelectedItem] = useState<(Project | Experience) | null>(null)
  const [selectedLayoutId, setSelectedLayoutId] = useState<string>("")
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const el = document.documentElement
    const prev = el.style.backgroundColor
    el.style.backgroundColor = "#050507"
    return () => {
      el.style.backgroundColor = prev
    }
  }, [])

  const handleOpenItem = (item: Project | Experience, layoutId: string) => {
    setSelectedItem(item)
    setSelectedLayoutId(layoutId)
  }

  const handleCloseModal = () => {
    setSelectedItem(null)
    setSelectedLayoutId("")
  }

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("souza.rodrigo61@gmail.com")
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2400)
  }

  return (
    <div id="topo" className="force-dark relative min-h-screen overflow-x-hidden bg-[#050507] font-sans text-zinc-100 selection:bg-emerald-500/20 selection:text-emerald-300">
      <ScrollProgress />

      {/* Navegação flutuante compacta (sem overflow em desktop ou mobile) */}
      <header className="sticky top-4 z-40 mx-auto max-w-5xl px-4">
        <nav className="flex items-center justify-between gap-3 rounded-full border border-white/10 bg-[#0b0b0e]/85 px-4 py-2.5 backdrop-blur-xl sm:px-5">
          <a href="#topo" className="group flex shrink-0 items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 font-mono text-xs font-bold text-emerald-400 transition-transform group-hover:scale-105">
              RS
            </div>
            <span className="whitespace-nowrap text-sm font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-emerald-300">
              Rodrigo Souza
            </span>
          </a>

          <div className="hidden items-center gap-6 whitespace-nowrap font-mono text-xs text-zinc-400 md:flex">
            <a href="#projetos" className="transition-colors hover:text-zinc-100">Projetos</a>
            <a href="#experiencia" className="transition-colors hover:text-zinc-100">Trajetória</a>
            <a href="#arquitetura" className="transition-colors hover:text-zinc-100">Arquitetura</a>
            <a href="#opensource" className="transition-colors hover:text-zinc-100">Open Source</a>
            <Link href="/consultoria" className="transition-colors hover:text-zinc-100">Consultoria</Link>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/en"
              className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-xs text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-100"
              aria-label="English version"
            >
              EN
            </Link>
            <a
              href="#contato"
              className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold tracking-tight text-zinc-950 transition hover:bg-emerald-400 active:scale-95"
            >
              <span>Contato</span>
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-full border border-white/10 bg-zinc-800 p-1.5 text-zinc-200 md:hidden"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <IconX className="h-4 w-4" /> : <IconMenu2 className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-2 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0b0b0e]/95 p-4 font-mono text-sm backdrop-blur-2xl md:hidden"
            >
              <a href="#ai-first" onClick={() => setMobileMenuOpen(false)} className="py-1 text-zinc-300 hover:text-emerald-300">AI-first</a>
              <a href="#kernos" onClick={() => setMobileMenuOpen(false)} className="py-1 text-zinc-300 hover:text-emerald-300">Kernos</a>
              <a href="#projetos" onClick={() => setMobileMenuOpen(false)} className="py-1 text-zinc-300 hover:text-emerald-300">Projetos</a>
              <a href="#arquitetura" onClick={() => setMobileMenuOpen(false)} className="py-1 text-zinc-300 hover:text-emerald-300">Arquitetura</a>
              <a href="#experiencia" onClick={() => setMobileMenuOpen(false)} className="py-1 text-zinc-300 hover:text-emerald-300">Trajetória</a>
              <a href="#opensource" onClick={() => setMobileMenuOpen(false)} className="py-1 text-zinc-300 hover:text-emerald-300">Open Source</a>
              <Link href="/consultoria" onClick={() => setMobileMenuOpen(false)} className="py-1 text-zinc-300 hover:text-emerald-300">Consultoria</Link>
              <button
                type="button"
                onClick={() => {
                  handleCopyEmail()
                  setMobileMenuOpen(false)
                }}
                className="mt-1 flex items-center justify-between rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-left font-mono text-xs text-emerald-300"
              >
                <span>{copiedEmail ? "Email copiado!" : "souza.rodrigo61@gmail.com"}</span>
                <IconCopy className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CinematicHero />
      <Harness />
      <KernosShowcase onOpenCaseStudy={() => handleOpenItem(kernosCaseStudy, "kernos-case")} />

      <main className="relative z-10 mx-auto max-w-6xl space-y-24 px-4 pb-28 pt-10 sm:px-6 md:space-y-28 lg:px-8">
        <RevealSection>
          <CreditsStrip items={enterpriseClients} />
        </RevealSection>

        {/* PROJETOS SELECIONADOS (grid 2 colunas equilibrado, sem duplicar Kernos) */}
        <RevealSection id="projetos" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-emerald-300/85">
                03 · Projetos selecionados
              </div>
              <h2 className="text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.06] tracking-tight text-zinc-50">
                Sistemas <span className="font-serif font-normal italic text-emerald-200">construídos ponta a ponta</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-zinc-400">
              Clique em um projeto para abrir o estudo de caso técnico e a arquitetura completa.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <div
                key={project.id}
                onClick={() => handleOpenItem(project, `project-${index}`)}
                className="group flex cursor-pointer flex-col justify-between space-y-6 rounded-3xl border border-white/10 bg-[#0b0b0e] p-6 transition-colors hover:border-emerald-400/40"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-300">
                      {project.category}
                    </span>
                    <div className="text-right">
                      <span className="block font-mono text-xs font-bold text-emerald-400">{project.highlightMetric}</span>
                      <span className="block font-mono text-[11px] text-zinc-400">{project.highlightLabel}</span>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-bold text-zinc-50 transition-colors group-hover:text-emerald-300">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-zinc-400">
                        {project.role} · {project.period}
                      </p>
                    </div>
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-zinc-400 transition-colors group-hover:bg-emerald-500/20 group-hover:text-emerald-300">
                      <IconArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-zinc-300">{project.description}</p>

                  <div className="rounded-xl border border-white/[0.08] bg-[#050507] p-3.5 text-xs leading-relaxed text-zinc-300">
                    <strong className="font-medium text-emerald-400">Engenharia: </strong>
                    {project.impact}
                  </div>
                </div>

                <div className="space-y-3 border-t border-white/[0.08] pt-4">
                  <p className="font-mono text-xs text-zinc-400">{project.technologies.join(" · ")}</p>
                  <div className="flex items-center gap-1 font-mono text-xs text-emerald-400 transition-transform group-hover:translate-x-1">
                    <span>Abrir estudo de caso</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </RevealSection>

        {/* TOPOLOGIAS DE ARQUITETURA */}
        <RevealSection id="arquitetura" className="scroll-mt-24">
          <ArchitectureSimulator />
        </RevealSection>

        {/* PERFIL */}
        <RevealSection id="sobre" className="scroll-mt-24">
          <div className="rounded-3xl border border-white/10 bg-[#0b0b0e] p-7 md:p-11">
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <div className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-300/85">
                  05 · Perfil
                </div>
                <h2 className="text-[clamp(2rem,4.2vw,3.2rem)] font-semibold leading-[1.06] tracking-tight text-zinc-50">
                  Rigor de banco, <span className="font-serif font-normal italic text-emerald-200">velocidade de agente.</span>
                </h2>
                <p className="text-base leading-relaxed text-zinc-300">
                  Engenheiro sênior em <strong>mobile e sistemas financeiros</strong>, com <strong>Rust</strong>, <strong>Java</strong> e <strong>.NET</strong> no backend. Trabalho com agentes de IA no fluxo diário sob especificação, verificação independente e testes automatizados.
                </p>
                <p className="text-base leading-relaxed text-zinc-400">
                  No <strong>Banco do Brasil</strong>, conduzi a migração de um processamento batch de 20 GB (taxas de intercâmbio Visa, Mastercard e Elo) do mainframe COBOL para Java Quarkus e Spring Batch, reduzindo a janela de 50 min para 5 min (-90%). Nas <strong>Loterias Caixa</strong>, atuei por 3+ anos no app iOS (4–5M de usuários), cuidando de novas features, VoiceOver, Apple Wallet e estabilidade em picos como a Mega da Virada.
                </p>
              </div>

              <div className="space-y-3.5 lg:col-span-5">
                <div className="space-y-1.5 rounded-2xl border border-white/[0.08] bg-[#050507] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-400">
                    <IconShieldCheck className="h-4 w-4" />
                    <span>Prova, não promessa</span>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-400">
                    Arquitetura desacoplada, testes unitários/e2e, CI/CD (Bitrise, GitHub Actions) e verificação reproduzível antes de considerar qualquer entrega pronta.
                  </p>
                </div>

                <div className="space-y-1.5 rounded-2xl border border-white/[0.08] bg-[#050507] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-cyan-400">
                    <IconBolt className="h-4 w-4" />
                    <span>Performance & Eficiência</span>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-400">
                    Sistemas pensados para pico real de carga — do processamento batch em Java Quarkus a APIs concorrentes em Rust com baixa pegada de memória.
                  </p>
                </div>

                <div className="space-y-1.5 rounded-2xl border border-white/[0.08] bg-[#050507] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-amber-400">
                    <IconLayersLinked className="h-4 w-4" />
                    <span>Domínio Ponta a Ponta</span>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-400">
                    Do app nativo iOS e SDKs B2B2C em Flutter/React Native até APIs backend, banco relacional multi-tenant e infraestrutura em VPS/Kubernetes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* TRAJETÓRIA (SSR COMPLETO) */}
        <RevealSection id="experiencia" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-emerald-300/85">
                06 · Histórico
              </div>
              <h2 className="text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.06] tracking-tight text-zinc-50">
                Trajetória <span className="font-serif font-normal italic text-emerald-200">& experiências</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-zinc-400">
              Experiências com estudo de caso podem ser abertas para inspecionar decisões técnicas e stack.
            </p>
          </div>

          <div className="space-y-4">
            {initialExperiences.map((exp) => {
              const clickable = exp.hasHeroModal && !!exp.markdownFile
              return (
                <article
                  key={exp.id}
                  onClick={clickable ? () => handleOpenItem(exp, `experience-${exp.id}`) : undefined}
                  className={`rounded-2xl border border-white/10 bg-[#0b0b0e] p-6 transition-colors ${
                    clickable ? "group cursor-pointer hover:border-emerald-400/40" : ""
                  }`}
                >
                  <div className="space-y-3.5">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-zinc-900 font-mono text-xs font-bold text-zinc-300">
                          {exp.company.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-zinc-100 transition-colors group-hover:text-emerald-300">
                            {exp.title}
                          </h3>
                          <div className="font-mono text-xs text-zinc-400">
                            {exp.company} · {exp.period}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        {exp.status === "Atual" && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
                            Posição Atual
                          </span>
                        )}
                        {clickable && (
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 transition-colors group-hover:text-emerald-300">
                            <span>Estudo de caso</span>
                            <IconArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-zinc-300">{exp.description}</p>
                    <p className="font-mono text-xs text-zinc-400">{exp.technologies.join(" · ")}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </RevealSection>

        {/* PILARES DE ENGENHARIA (grid 2x2 equilibrado) */}
        <RevealSection className="space-y-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-emerald-300/85">
                07 · Domínio técnico
              </div>
              <h2 className="text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.06] tracking-tight text-zinc-50">
                Pilares <span className="font-serif font-normal italic text-emerald-200">de engenharia</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-zinc-400">
              Tecnologias e padrões aplicados em sistemas críticos de mobile, fintech e backend.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {skillPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col justify-between space-y-5 rounded-3xl border border-white/10 bg-[#0b0b0e] p-6 transition-colors hover:border-emerald-400/30"
              >
                <div className="space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-zinc-900">
                    {pillar.icon}
                  </div>
                  <h3 className="text-xl font-bold text-zinc-100">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-300">{pillar.description}</p>
                </div>

                <div className="border-t border-white/[0.08] pt-3.5">
                  <p className="font-mono text-xs leading-relaxed text-zinc-400">
                    {pillar.stack.join(" · ")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </RevealSection>

        {/* OPEN SOURCE (SwiftDataTCA em destaque + grid 2x2 sem buraco órfão) */}
        <RevealSection id="opensource" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-emerald-300/85">
                08 · Comunidade & código aberto
              </div>
              <h2 className="text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.06] tracking-tight text-zinc-50">
                Projetos <span className="font-serif font-normal italic text-emerald-200">open source</span>
              </h2>
            </div>
            <a
              href="https://github.com/SouzaRodrigo61"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-emerald-400 hover:underline"
            >
              <span>github.com/SouzaRodrigo61</span>
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Destaque principal: SwiftDataTCA */}
          <a
            href={featuredOpenSource.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-3xl border border-emerald-400/25 bg-[#0b0b0e] p-6 transition-colors hover:border-emerald-400/50 md:p-8"
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 text-zinc-300">
                    <IconBrandGithub className="h-4 w-4" />
                    Destaque Open Source
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-0.5 text-amber-300">
                    <IconStar className="h-3.5 w-3.5 fill-amber-300" />
                    {featuredOpenSource.stars} stars
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-zinc-300">
                    <IconGitFork className="h-3.5 w-3.5" />
                    {featuredOpenSource.forks} forks
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-zinc-50 transition-colors group-hover:text-emerald-300">
                  {featuredOpenSource.title}
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-zinc-300">
                  {featuredOpenSource.description}
                </p>
                <p className="font-mono text-xs text-zinc-400">
                  {featuredOpenSource.tech.join(" · ")}
                </p>
              </div>
              <div className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-emerald-300">
                <span>Abrir repositório</span>
                <IconArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </div>
          </a>

          <div className="grid gap-6 md:grid-cols-2">
            {openSourceProjects.map((repo) => (
              <a
                key={repo.title}
                href={repo.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between space-y-4 rounded-3xl border border-white/10 bg-[#0b0b0e] p-6 transition-colors hover:border-emerald-400/40"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                      <IconBrandGithub className="h-4 w-4 text-zinc-300" />
                      <span>GitHub</span>
                    </span>
                    {repo.stars > 0 && (
                      <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                        <span className="flex items-center gap-1 text-amber-300">
                          <IconStar className="h-3.5 w-3.5 fill-amber-300" />
                          {repo.stars}
                        </span>
                        {repo.forks > 0 && (
                          <span className="flex items-center gap-1 text-zinc-300">
                            <IconGitFork className="h-3.5 w-3.5" />
                            {repo.forks}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <h3 className="flex items-center justify-between text-lg font-bold text-zinc-100 transition-colors group-hover:text-emerald-300">
                    <span>{repo.title}</span>
                    <IconArrowUpRight className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-emerald-300" />
                  </h3>

                  <p className="text-sm leading-relaxed text-zinc-400">{repo.description}</p>
                </div>

                <div className="border-t border-white/[0.08] pt-3">
                  <p className="font-mono text-xs text-zinc-400">{repo.tech.join(" · ")}</p>
                </div>
              </a>
            ))}
          </div>
        </RevealSection>

        {/* FORMAÇÃO */}
        <RevealSection id="formacao" className="scroll-mt-24 space-y-8">
          <div className="border-b border-white/10 pb-6">
            <div className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-emerald-300/85">
              09 · Formação
            </div>
            <h2 className="text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.06] tracking-tight text-zinc-50">
              Base <span className="font-serif font-normal italic text-emerald-200">acadêmica</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {educationData.map((edu) => (
              <div
                key={edu.title}
                className="flex flex-col justify-between space-y-4 rounded-3xl border border-white/10 bg-[#0b0b0e] p-6"
              >
                <div className="space-y-2">
                  <span className="inline-block rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                    {edu.status}
                  </span>
                  <h3 className="text-base font-bold text-zinc-100">{edu.title}</h3>
                  <div className="font-mono text-xs text-zinc-300">{edu.institution}</div>
                  <div className="font-mono text-xs text-zinc-400">{edu.period}</div>
                </div>
                <p className="border-t border-white/[0.08] pt-3 text-xs leading-relaxed text-zinc-400">
                  {edu.description}
                </p>
              </div>
            ))}
          </div>
        </RevealSection>

        {/* CONTATO */}
        <RevealSection id="contato" className="scroll-mt-24">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0e] px-6 py-14 text-center md:px-14 md:py-20">
            <div className="relative space-y-7">
              <div className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-300/85">
                Contato
              </div>
              <h2 className="mx-auto max-w-2xl text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1.06] tracking-tight text-zinc-50">
                Vamos conversar sobre o <span className="font-serif font-normal italic text-emerald-200">próximo sistema.</span>
              </h2>
              <p className="mx-auto max-w-xl text-base leading-relaxed text-zinc-300">
                Conversas sobre engenharia mobile (iOS, Flutter, React Native), backend em Rust/Java e consultoria técnica pontual.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href="mailto:souza.rodrigo61@gmail.com?subject=Contato%20via%20portf%C3%B3lio"
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-50 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-white active:scale-95"
                >
                  <IconMail className="h-4 w-4" />
                  <span>Enviar email</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/souzarodrigo61"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-zinc-100 transition hover:bg-white/[0.09] active:scale-95"
                >
                  <IconBrandLinkedin className="h-4 w-4 text-zinc-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="/cv/pt"
                  download="Rodrigo-Santos-de-Souza-CV-PT.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-zinc-100 transition hover:bg-white/[0.09] active:scale-95"
                >
                  <IconDownload className="h-4 w-4 text-zinc-400" />
                  <span>CV (PDF)</span>
                </a>
                <a
                  href="/cv/en"
                  download="Rodrigo-Santos-de-Souza-CV-EN.pdf"
                  className="px-2 py-2 font-mono text-xs text-zinc-400 transition hover:text-emerald-300"
                >
                  English CV
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="mx-auto flex cursor-pointer items-center gap-2 font-mono text-xs text-zinc-400 transition hover:text-emerald-300"
              >
                {copiedEmail ? <IconCheck className="h-3.5 w-3.5 text-emerald-400" /> : <IconCopy className="h-3.5 w-3.5" />}
                <span>{copiedEmail ? "Email copiado!" : "souza.rodrigo61@gmail.com — clique para copiar"}</span>
              </button>

              <dl className="mx-auto grid max-w-3xl gap-6 border-t border-white/10 pt-8 text-left sm:grid-cols-3">
                {[
                  ["Mobile", "Swift · UIKit · SwiftUI · Flutter · React Native"],
                  ["Backend", "Rust · Java · Node.js · .NET Core · PostgreSQL"],
                  ["AI-first", "Claude Code · Codex · codemode-cli · rtk"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-serif text-xl italic text-zinc-100">{k}</dt>
                    <dd className="mt-1 font-mono text-xs leading-relaxed text-zinc-400">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <IconMapPin className="h-3.5 w-3.5 text-emerald-400" />
                  Brasília, DF (UTC-3)
                </span>
                <span>Português (nativo) · Inglês (intermediário)</span>
              </div>
            </div>
          </div>
        </RevealSection>
      </main>

      <footer className="relative z-10 border-t border-white/[0.08] bg-[#050507] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 font-mono text-xs text-zinc-400 sm:flex-row">
          <div>© {new Date().getFullYear()} Rodrigo Souza</div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="https://github.com/SouzaRodrigo61"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-100"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/souzarodrigo61"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-100"
            >
              LinkedIn
            </a>
            <Link href="/en" className="transition-colors hover:text-zinc-100">
              English
            </Link>
            <a href="#topo" className="transition-colors hover:text-zinc-100">
              Topo ↑
            </a>
          </div>
        </div>
      </footer>

      <HeroModal
        item={selectedItem}
        isOpen={!!selectedItem}
        onClose={handleCloseModal}
        layoutId={selectedLayoutId}
      />
    </div>
  )
}
