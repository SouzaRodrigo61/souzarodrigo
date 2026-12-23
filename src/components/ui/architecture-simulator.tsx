"use client"

import { useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  IconDeviceMobile,
  IconServer,
  IconBuildingBank,
} from "@tabler/icons-react"
import { ArchitectureMonolithStage } from "@/components/three/architecture-monolith-stage"
import type { ArchId } from "@/components/three/architecture-monolith-canvas"

type SystemArchitecture = {
  id: ArchId
  tabLabel: string
  title: string
  subtitle: string
  accentHex: string
  accentClass: string
  icon: React.ReactNode
  tag: string
  activeLayerIndex: number
  metrics: { label: string; value: string }[]
  steps: {
    step: string
    title: string
    tech: string
    description: string
    stage: string
  }[]
  summary: string
}

const LAYER_LABELS = ["01 Client", "02 Domain", "03 Persistence", "04 Ops"]

const architectures: SystemArchitecture[] = [
  {
    id: "ios-loterias",
    tabLabel: "Loterias Caixa",
    title: "Loterias Caixa — App iOS",
    subtitle: "Evolução contínua de base UIKit em produção (3+ anos)",
    accentHex: "#10b981",
    accentClass: "text-emerald-300",
    icon: <IconDeviceMobile className="w-4 h-4 text-emerald-400" />,
    tag: "Swift 5.5+ · UIKit (Storyboard/XIB) · MVC + MVVM/Combine",
    activeLayerIndex: 0,
    metrics: [
      { label: "Base ativa", value: "4–5M usuários" },
      { label: "Arquitetura", value: "MVC → MVVM" },
      { label: "Plataforma", value: "VoiceOver + Wallet" },
    ],
    steps: [
      {
        step: "01",
        title: "Base UIKit Existente",
        tech: "Storyboard / XIB · MVC",
        description: "Manutenção e evolução dos fluxos de apostas, resultados e histórico sobre a base nativa do app, com compatibilidade contínua de iOS e Xcode.",
        stage: "Core app",
      },
      {
        step: "02",
        title: "Apostas Favoritas",
        tech: "MVVM + Combine · Diffable DS",
        description: "Nova feature com fluxo reativo em Combine e UICollectionView Diffable Data Sources para layouts dinâmicos por modalidade.",
        stage: "Feature reativa",
      },
      {
        step: "03",
        title: "Marketplace & Persistência",
        tech: "Core Data · APIs de pagamento",
        description: "Compra de bolões e combos com persistência local em Core Data e sincronização centralizada de horário com o servidor.",
        stage: "Dados locais",
      },
      {
        step: "04",
        title: "Acessibilidade & Releases",
        tech: "VoiceOver · Apple Wallet · Git Flow",
        description: "Conformidade com diretrizes da App Store, integração nativa com Apple Wallet e releases via Xcode Archive em time de 4 devs iOS.",
        stage: "Produção",
      },
    ],
    summary: "Base UIKit mantida em MVC onde faz sentido, evoluindo novas features (Apostas Favoritas e Marketplace) para MVVM + Combine sob picos como a Mega da Virada.",
  },
  {
    id: "bb-interchange",
    tabLabel: "Banco do Brasil",
    title: "Banco do Brasil — Taxas de Intercâmbio",
    subtitle: "Modernização de carga batch de 20 GB (COBOL → Quarkus)",
    accentHex: "#f59e0b",
    accentClass: "text-amber-300",
    icon: <IconBuildingBank className="w-4 h-4 text-amber-400" />,
    tag: "Java Quarkus · Spring Batch · COBOL · Angular 8",
    activeLayerIndex: 2,
    metrics: [
      { label: "Volume batch", value: "20 GB" },
      { label: "Tempo de execução", value: "50 → 5 min (-90%)" },
      { label: "Bandeiras", value: "Visa / Master / Elo" },
    ],
    steps: [
      {
        step: "01",
        title: "Ingestão de Arquivos",
        tech: "Spring Batch",
        description: "Leitura e saneamento paralelo dos arquivos massivos de transações enviados pelas bandeiras credenciadoras.",
        stage: "Batch 20 GB",
      },
      {
        step: "02",
        title: "Motor de Validação",
        tech: "Java Quarkus",
        description: "Cálculo e conferência das regras de taxas de intercâmbio por modalidade e emissor, reduzindo a janela de 50 min para 5 min.",
        stage: "-90% tempo",
      },
      {
        step: "03",
        title: "Ponte com Legado BB 3.0",
        tech: "APIs COBOL Online",
        description: "Integração híbrida com os serviços de liquidação no mainframe segundo o padrão interno do banco, permitindo migração gradual.",
        stage: "Híbrido",
      },
      {
        step: "04",
        title: "Auditoria & Operação",
        tech: "Angular 8 · K8s · ElasticSearch",
        description: "Painéis de conferência integrados a Quarkus e COBOL, orquestrados em Docker/Kubernetes (Rancher) com logs no ElasticSearch.",
        stage: "Observabilidade",
      },
    ],
    summary: "Migração gradual sem ruptura: convivência entre mainframe COBOL e microsserviços Quarkus/Spring Batch com ganho mensurável de 90% no tempo de processamento.",
  },
  {
    id: "rust-divinapay",
    tabLabel: "DivinaPay",
    title: "DivinaPay — Motor Cashless em Eventos",
    subtitle: "Pagamentos em eventos presenciais sob picos de concorrência",
    accentHex: "#06b6d4",
    accentClass: "text-cyan-300",
    icon: <IconServer className="w-4 h-4 text-cyan-400" />,
    tag: "Rust (Axum/Salvo) · Flutter · PostgreSQL · Svelte 5",
    activeLayerIndex: 3,
    metrics: [
      { label: "Volume processado", value: "R$ 2M+" },
      { label: "Operação real", value: "30+ eventos" },
      { label: "Stack", value: "Flutter + Rust" },
    ],
    steps: [
      {
        step: "01",
        title: "App de Caixa e Cartão QR",
        tech: "Flutter 3.31+",
        description: "Operação direta no smartphone dos operadores com leitura de QR Code e fluxo enxuto pensado para fila e rede instável.",
        stage: "Mobile POS",
      },
      {
        step: "02",
        title: "API Assíncrona",
        tech: "Rust · Axum / Salvo",
        description: "Validação de saldo, regras de venda e controle transacional sob picos concentrados em poucas horas de evento.",
        stage: "Backend Rust",
      },
      {
        step: "03",
        title: "Persistência Transacional",
        tech: "PostgreSQL · Supabase",
        description: "Transações ACID com modelagem indexada e pool ajustado para garantir consistência de saldo em múltiplos pontos de venda.",
        stage: "ACID",
      },
      {
        step: "04",
        title: "Painel & Infraestrutura",
        tech: "Svelte 5 · Coolify · VPS",
        description: "Acompanhamento operacional em tempo real para organizadores, com deploy automatizado em VPS no Brasil via Coolify e Docker.",
        stage: "Operação",
      },
    ],
    summary: "Arquitetura própria em Rust e Flutter construída ponta a ponta e validada em mais de 30 eventos presenciais (encerrada em 2025).",
  },
]

export function ArchitectureSimulator() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeArchId, setActiveArchId] = useState<ArchId>("ios-loterias")
  const activeArch = architectures.find((a) => a.id === activeArchId) || architectures[0]

  return (
    <div ref={sectionRef} className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-emerald-300/85">
            04 · Arquitetura em produção
          </div>
          <h2 className="text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.06] tracking-tight text-zinc-50">
            Topologias <span className="font-serif font-normal italic text-emerald-200">reais de sistema</span>
          </h2>
        </div>

        {/* Seletor de arquitetura */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-[#0b0b0e] p-1">
          {architectures.map((arch) => {
            const isActive = arch.id === activeArchId
            return (
              <button
                key={arch.id}
                type="button"
                data-arch-tab={arch.id}
                onClick={() => setActiveArchId(arch.id)}
                className={`flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs transition-colors ${
                  isActive
                    ? "bg-zinc-800 font-semibold text-zinc-50"
                    : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200"
                }`}
              >
                {arch.icon}
                <span>{arch.tabLabel}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0b0b0e] p-6 md:p-8 space-y-8">
        {/* Monólito 3D (Conceito B) + síntese da arquitetura ativa */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-3 lg:col-span-5">
            <ArchitectureMonolithStage activeArchId={activeArchId} sectionRef={sectionRef} />
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[11px] text-zinc-400">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {LAYER_LABELS.map((label, idx) => {
                  const focused = idx === activeArch.activeLayerIndex
                  return (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 transition-colors"
                      style={{ color: focused ? activeArch.accentHex : undefined }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{
                          backgroundColor: focused ? activeArch.accentHex : "#3f3f46",
                        }}
                      />
                      {label}
                    </span>
                  )
                })}
              </div>
              <span className="hidden text-zinc-500 md:inline">Arraste para girar</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeArch.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <div className={`font-mono text-xs ${activeArch.accentClass}`}>
                    {activeArch.tag}
                  </div>
                  <h3 className="text-xl font-bold text-zinc-50 md:text-2xl">
                    {activeArch.title}
                  </h3>
                  <p className="text-sm text-zinc-400">
                    {activeArch.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {activeArch.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-white/10 bg-[#050507] px-4 py-3"
                    >
                      <div className="font-mono text-sm font-bold text-zinc-100">{m.value}</div>
                      <div className="mt-0.5 font-mono text-[11px] text-zinc-400">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#050507] px-5 py-4 text-sm leading-relaxed text-zinc-300">
                  {activeArch.summary}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Fluxo de camadas */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeArch.id}-steps`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="grid gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {activeArch.steps.map((step) => (
              <div
                key={step.step}
                className="flex flex-col justify-between space-y-3 rounded-2xl border border-white/10 bg-[#050507] p-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-xs font-semibold ${activeArch.accentClass}`}>
                      {step.step}
                    </span>
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                      {step.stage}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-zinc-100">{step.title}</div>
                  <div className={`font-mono text-xs ${activeArch.accentClass}`}>{step.tech}</div>
                  <p className="text-xs leading-relaxed text-zinc-400">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
