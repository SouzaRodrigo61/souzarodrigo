"use client"

import type { ReactNode } from "react"
import { motion, useScroll, useSpring } from "framer-motion"

export function RevealSection({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={className}>
      {children}
    </section>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-50 h-px origin-left bg-emerald-400/80" />
}

export function CreditsStrip({ items }: { items: { name: string; role: string }[] }) {
  const row = (key: string) => (
    <ul key={key} className="flex shrink-0 items-center gap-12 pr-12" aria-hidden={key === "b"}>
      {items.map((c) => (
        <li key={c.name} className="flex shrink-0 items-baseline gap-3 whitespace-nowrap">
          <span className="font-serif text-3xl italic text-zinc-100 sm:text-4xl">{c.name}</span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">{c.role}</span>
        </li>
      ))}
    </ul>
  )
  return (
    <div className="space-y-4">
      <div className="text-center font-mono text-xs uppercase tracking-[0.22em] text-zinc-400">
        Onde a engenharia rodou em produção
      </div>
      <div className="credits-mask overflow-hidden border-y border-white/10 py-6">
        <div className="credits-track flex w-max">
          {row("a")}
          {row("b")}
        </div>
      </div>
    </div>
  )
}
