import type { Metadata } from "next"
import Link from "next/link"
import { cv } from "@/data/cv"

export const metadata: Metadata = {
  title: "Rodrigo Souza — Senior iOS & Full-Stack Engineer",
  description: cv.en.summary,
  alternates: { canonical: "/en" },
}

const HIGHLIGHTS = [
  { value: "10+", label: "years in mission-critical systems", sub: "Caixa · Banco do Brasil · PagSeguro" },
  { value: "4–5M", label: "active iOS app users", sub: "Loterias Caixa · Mega da Virada peaks" },
  { value: "-90%", label: "on 20 GB batch migration", sub: "Banco do Brasil · 50 min → 5 min" },
  { value: "200k", label: "employee payroll partner app", sub: "White-label RN & Flutter SDK" },
]

export default function EnglishHomePage() {
  const data = cv.en

  return (
    <div className="force-dark min-h-screen bg-[#050507] text-zinc-100">
      <main className="mx-auto max-w-4xl space-y-16 px-6 py-12 sm:py-16">
        <header className="space-y-6">
          <nav className="flex items-center justify-between gap-4 font-mono text-xs text-zinc-400">
            <Link href="/" className="text-emerald-300/85 hover:underline">
              ← Versão em Português
            </Link>
            <div className="flex items-center gap-4">
              <a href="/cv/en" download="Rodrigo-Santos-de-Souza-CV-EN.pdf" className="hover:text-zinc-100">
                Download CV (PDF)
              </a>
              <a
                href="https://github.com/SouzaRodrigo61"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-100"
              >
                GitHub
              </a>
            </div>
          </nav>

          <div className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-300/85">
            {data.location} · English Overview
          </div>
          <h1 className="text-4xl font-semibold leading-[1.06] tracking-tight text-zinc-50 sm:text-5xl">
            {data.name}
          </h1>
          <p className="font-serif text-2xl italic text-emerald-200">{data.title}</p>
          <p className="max-w-3xl text-base leading-relaxed text-zinc-300">{data.summary}</p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="/cv/en"
              download="Rodrigo-Santos-de-Souza-CV-EN.pdf"
              className="inline-flex rounded-full bg-zinc-50 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-white"
            >
              Download English CV (PDF)
            </a>
            <a
              href="mailto:souza.rodrigo61@gmail.com?subject=Contact%20via%20portfolio"
              className="inline-flex rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-zinc-100 transition hover:bg-white/[0.09]"
            >
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/souzarodrigo61"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-zinc-100 transition hover:bg-white/[0.09]"
            >
              LinkedIn
            </a>
          </div>
        </header>

        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {HIGHLIGHTS.map((m) => (
            <div key={m.label} className="rounded-2xl border border-white/10 bg-[#0b0b0e] p-4">
              <div className="font-serif text-3xl text-zinc-50">{m.value}</div>
              <div className="mt-1 text-xs font-medium text-zinc-200">{m.label}</div>
              <div className="mt-0.5 font-mono text-[11px] text-zinc-400">{m.sub}</div>
            </div>
          ))}
        </section>

        <section className="space-y-5">
          <h2 className="border-b border-white/10 pb-3 text-2xl font-semibold text-zinc-50">
            {data.sections.experience}
          </h2>
          <div className="space-y-4">
            {data.experiences.map((exp) => (
              <article key={exp.company + exp.period} className="space-y-3 rounded-2xl border border-white/10 bg-[#0b0b0e] p-5">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-base font-bold text-zinc-100">{exp.role}</h3>
                  <span className="font-mono text-xs text-zinc-400">{exp.period}</span>
                </div>
                <div className="font-mono text-xs text-emerald-300/85">{exp.company}</div>
                <ul className="space-y-2 text-sm leading-relaxed text-zinc-300">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/80" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="border-b border-white/10 pb-3 text-2xl font-semibold text-zinc-50">
            {data.sections.projects}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {data.projects.map((p) => (
              <article key={p.name} className="flex flex-col justify-between space-y-3 rounded-2xl border border-white/10 bg-[#0b0b0e] p-5">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-zinc-100">{p.name}</h3>
                  <p className="text-sm leading-relaxed text-zinc-300">{p.description}</p>
                </div>
                {p.link && (
                  <a
                    href={`https://${p.link}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-emerald-400 hover:underline"
                  >
                    {p.link} ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="border-b border-white/10 pb-3 text-2xl font-semibold text-zinc-50">
            {data.sections.skills}
          </h2>
          <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0b0b0e] p-5">
            {data.skills.map((sk) => (
              <div key={sk.group} className="grid gap-1 sm:grid-cols-12 sm:gap-4">
                <div className="font-mono text-xs font-semibold text-emerald-300/90 sm:col-span-3">{sk.group}</div>
                <div className="text-sm text-zinc-300 sm:col-span-9">{sk.items}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="border-b border-white/10 pb-3 text-2xl font-semibold text-zinc-50">
            {data.sections.education}
          </h2>
          <div className="space-y-3">
            {data.education.map((e) => (
              <div key={e.title} className="flex flex-col justify-between gap-1 rounded-2xl border border-white/10 bg-[#0b0b0e] px-5 py-4 sm:flex-row sm:items-center">
                <div>
                  <div className="text-sm font-semibold text-zinc-100">{e.title}</div>
                  <div className="font-mono text-xs text-zinc-400">{e.institution}</div>
                </div>
                <div className="font-mono text-xs text-zinc-400">{e.period}</div>
              </div>
            ))}
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-xs text-zinc-400">
          <span>{data.languages.join(" · ")}</span>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-emerald-300">PT</Link>
            <a href="/cv/en" className="hover:text-emerald-300">CV (EN)</a>
            <a href="mailto:souza.rodrigo61@gmail.com" className="hover:text-emerald-300">souza.rodrigo61@gmail.com</a>
          </div>
        </footer>
      </main>
    </div>
  )
}
