import type { Metadata } from "next"
import Link from "next/link"
import { cv } from "@/data/cv"

const CV_REQUEST_MAIL_EN =
  "mailto:souza.rodrigo61@gmail.com?subject=CV%20Request"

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
          <nav className="flex items-center justify-between gap-4 text-xs font-medium text-zinc-400">
            <Link href="/" className="text-emerald-400 hover:underline">
              ← Versão em Português
            </Link>
            <div className="flex items-center gap-4">
              <a href={CV_REQUEST_MAIL_EN} className="hover:text-zinc-100">
                Request CV
              </a>
              <a
                href="https://www.linkedin.com/in/souzarodrigo61"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-100"
              >
                LinkedIn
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

          <p className="text-sm font-medium text-zinc-400">{data.location}</p>
          <div className="space-y-2">
            <h1 className="text-balance text-[clamp(2.2rem,4.6vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-zinc-50">
              {data.name}
            </h1>
            <p className="text-lg font-medium tracking-[-0.015em] text-zinc-400 sm:text-xl">
              {data.title}
            </p>
          </div>
          <p className="max-w-3xl text-[15px] leading-[1.68] text-zinc-300 sm:text-base">
            {data.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={CV_REQUEST_MAIL_EN}
              className="inline-flex rounded-full bg-zinc-50 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-white"
            >
              Request CV via email
            </a>
            <a
              href="https://www.linkedin.com/in/souzarodrigo61"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-100 transition hover:bg-white/[0.09]"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/SouzaRodrigo61"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-100 transition hover:bg-white/[0.09]"
            >
              GitHub
            </a>
          </div>
        </header>

        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {HIGHLIGHTS.map((m) => (
            <div key={m.label} className="rounded-2xl border border-white/10 bg-[#0b0b0e] p-4">
              <div className="text-2xl font-semibold tracking-[-0.03em] tabular-nums text-zinc-50 sm:text-3xl">
                {m.value}
              </div>
              <div className="mt-1 text-sm font-medium text-zinc-200">{m.label}</div>
              <div className="mt-0.5 font-mono text-xs text-zinc-400">{m.sub}</div>
            </div>
          ))}
        </section>

        <section className="space-y-5">
          <h2 className="border-b border-white/10 pb-3 text-2xl font-semibold tracking-[-0.025em] text-zinc-50">
            {data.sections.experience}
          </h2>
          <div className="space-y-4">
            {data.experiences.map((exp) => (
              <article key={exp.company + exp.period} className="space-y-3 rounded-2xl border border-white/10 bg-[#0b0b0e] p-5">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-base font-semibold tracking-[-0.015em] text-zinc-100">{exp.role}</h3>
                  <span className="font-mono text-xs text-zinc-400">{exp.period}</span>
                </div>
                <div className="font-mono text-xs text-emerald-400">{exp.company}</div>
                <ul className="space-y-2 text-[15px] leading-[1.62] text-zinc-300">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/80" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="border-b border-white/10 pb-3 text-2xl font-semibold tracking-[-0.025em] text-zinc-50">
            {data.sections.projects}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {data.projects.map((p) => (
              <article key={p.name} className="flex flex-col justify-between space-y-3 rounded-2xl border border-white/10 bg-[#0b0b0e] p-5">
                <div className="space-y-2">
                  <h3 className="text-base font-semibold tracking-[-0.015em] text-zinc-100">{p.name}</h3>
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
          <h2 className="border-b border-white/10 pb-3 text-2xl font-semibold tracking-[-0.025em] text-zinc-50">
            {data.sections.skills}
          </h2>
          <div className="space-y-3.5 rounded-2xl border border-white/10 bg-[#0b0b0e] p-5">
            {data.skills.map((sk) => (
              <div key={sk.group} className="grid gap-1 sm:grid-cols-12 sm:gap-4">
                <div className="text-sm font-semibold text-zinc-100 sm:col-span-3">{sk.group}</div>
                <div className="text-sm leading-relaxed text-zinc-300 sm:col-span-9">{sk.items}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="border-b border-white/10 pb-3 text-2xl font-semibold tracking-[-0.025em] text-zinc-50">
            {data.sections.education}
          </h2>
          <div className="space-y-3">
            {data.education.map((e) => (
              <div key={e.title} className="flex flex-col justify-between gap-1 rounded-2xl border border-white/10 bg-[#0b0b0e] px-5 py-4 sm:flex-row sm:items-center">
                <div>
                  <div className="text-sm font-semibold text-zinc-100">{e.title}</div>
                  <div className="text-sm text-zinc-400">{e.institution}</div>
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
            <a href={CV_REQUEST_MAIL_EN} className="hover:text-emerald-300">Request CV</a>
            <a href="mailto:souza.rodrigo61@gmail.com" className="hover:text-emerald-300">souza.rodrigo61@gmail.com</a>
          </div>
        </footer>
      </main>
    </div>
  )
}
