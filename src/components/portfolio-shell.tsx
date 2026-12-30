import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  GitFork,
  Mail,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  CANONICAL_PROFILE,
  getCaseStudiesByGroup,
  getCaseStudyBySlug,
  getCaseStudyPath,
  getContactMailto,
  localizeTech,
  type Locale,
  type ProficiencyContext,
} from "@/data/canonical";
import { CopyEmailButton } from "@/components/copy-email-button";
import {
  ProjectsShowcase,
  type ProjectCardProjection,
} from "@/components/projects-showcase";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { EVIDENCE_LABEL } from "@/lib/project-badges";

const CONTEXT_LABELS: Record<ProficiencyContext, Record<Locale, string>> = {
  commercial_primary: {
    pt: "Experiência Comercial Principal",
    en: "Primary Commercial Experience",
  },
  commercial_secondary: {
    pt: "Experiência Comercial",
    en: "Commercial Experience",
  },
  project_oss: {
    pt: "Projetos & Open Source",
    en: "Projects & Open Source",
  },
};

function getContextBadgeClasses(context: ProficiencyContext): string {
  switch (context) {
    case "commercial_primary":
      return "border-emerald-500/30 bg-emerald-950/30 text-emerald-300";
    case "commercial_secondary":
      return "border-zinc-700 bg-zinc-900 text-zinc-200";
    case "project_oss":
      return "border-zinc-800 bg-zinc-900/70 text-zinc-300";
  }
}

export function PortfolioShell({ locale }: { locale: Locale }) {
  const isEn = locale === "en";
  const {
    identity,
    publicLinks,
    positioning,
    heroHighlights,
    impactEvidence,
    experiences,
    skillDomains,
    education,
    languages,
    contact,
  } = CANONICAL_PROFILE;

  const altLocaleHref = isEn ? "/" : "/en";
  const advisoryHref = isEn ? "/en/consultoria" : "/consultoria";
  const generalMailto = getContactMailto(locale, "general");
  const cvMailto = getContactMailto(locale, "cv");

  const experienceAnchor = isEn ? "experience" : "experiencia";
  const projectsAnchor = isEn ? "projects" : "projetos";
  const skillsAnchor = isEn ? "skills" : "competencias";
  const contactAnchor = isEn ? "contact" : "contato";

  // Lightweight card projections for client filter component (minimizes RSC flight payload)
  const commercialAndProductGroups = (["enterprise", "product"] as const).map(
    (group) => ({
      group,
      items: getCaseStudiesByGroup(group).map(
        (study): ProjectCardProjection => ({
          id: study.id,
          href: getCaseStudyPath(study.slug, locale),
          nature: study.nature,
          period: study.period[locale],
          organization: study.organization[locale],
          title: study.title[locale],
          summary: study.summary[locale],
          technologies: study.technologies
            .slice(0, 6)
            .map((tech) => localizeTech(tech, locale)),
          totalTechCount: study.technologies.length,
          externalLabel: study.externalUrl ? "kernos.com.br" : undefined,
        }),
      ),
    }),
  );

  const systemsCount = getCaseStudiesByGroup("systems").length;
  const plumbStudy = getCaseStudyBySlug("plumb");
  const codemodeStudy = getCaseStudyBySlug("codemode-cli");
  const swiftDataStudy = getCaseStudyBySlug("swiftdata-tca");
  const rtkStudy = getCaseStudyBySlug("rtk-fork");
  const aiSpecialization = positioning.secondarySpecializations.find(
    (item) => item.id === "ai-systems-gpu",
  );

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <SiteHeader
        locale={locale}
        displayName={identity.displayName}
        cvMailto={cvMailto}
        isHome={true}
        altLocaleHref={altLocaleHref}
      />

      <main
        id="main-content"
        className="mx-auto max-w-6xl space-y-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        {/* ==================== SECTION 1: HERO PROFISSIONAL ==================== */}
        <section className="space-y-9">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-zinc-400">
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                {identity.location.display[locale]}
              </span>
              <span
                aria-hidden="true"
                className="hidden text-zinc-600 sm:inline"
              >
                ·
              </span>
              <span className="hidden sm:inline">
                {isEn
                  ? "Remote & Hybrid (UTC-3)"
                  : "Remoto & Híbrido (UTC-3)"}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl font-semibold tracking-[-0.035em] text-zinc-50 sm:text-5xl lg:text-6xl">
                {identity.displayName}
              </h1>
              <p className="text-lg font-medium tracking-[-0.015em] text-emerald-400 sm:text-xl">
                {positioning.shortRole[locale]}
              </p>
            </div>

            <p className="max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg sm:leading-relaxed">
              {positioning.heroSubtitle[locale]}
            </p>
          </div>

          {/* Primary CTAs — single primary conversion CTA + balanced 2x2 mobile grid */}
          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <a
              href={cvMailto}
              className="inline-flex items-center justify-center gap-1.5 rounded-md bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              <Mail className="h-4 w-4" />
              <span>{isEn ? "Request CV" : "Solicitar CV"}</span>
            </a>
            <a
              href={`#${experienceAnchor}`}
              className="inline-flex items-center justify-center rounded-md border border-zinc-700 bg-[#111114] px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
            >
              {isEn ? "Experience" : "Experiência"}
            </a>
            <a
              href={`#${projectsAnchor}`}
              className="inline-flex items-center justify-center rounded-md border border-zinc-800 bg-[#111114] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:text-zinc-50"
            >
              {isEn ? "Projects" : "Projetos"}
            </a>
            <a
              href={publicLinks.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-zinc-800 bg-[#111114] px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-zinc-50"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Rebalanced 4-Pillar Highlights Strip (SSR-first, zero JS counters) */}
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2 lg:grid-cols-4">
            {heroHighlights.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-2 bg-[#111114] p-5"
              >
                <div>
                  <div className="text-lg font-semibold tracking-[-0.02em] text-zinc-50 tabular-nums">
                    {item.value[locale]}
                  </div>
                  <div className="mt-1 text-sm font-medium text-emerald-400">
                    {item.label[locale]}
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-zinc-400">
                  {item.detail[locale]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== SECTION 2: EVIDÊNCIAS DE IMPACTO ==================== */}
        <section
          id={isEn ? "evidence" : "evidencias"}
          className="scroll-mt-24 space-y-6"
        >
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-3xl">
              {isEn ? "Impact Evidence" : "Evidências de Impacto"}
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-zinc-400">
              {positioning.tenureBoundariesNote[locale]}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {impactEvidence.map((card) => (
              <article
                key={card.id}
                className="flex min-w-0 flex-col justify-between gap-5 rounded-xl border border-zinc-800 bg-[#111114] p-6 transition-colors hover:border-zinc-700"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-emerald-400">
                      {card.label[locale]}
                    </span>
                    <span className="text-xs text-zinc-400">
                      {EVIDENCE_LABEL[card.status][locale]}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold leading-snug tracking-[-0.015em] text-zinc-50">
                    {card.headline[locale]}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {card.description[locale]}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-zinc-800/80 pt-3.5 text-xs">
                  <span className="min-w-0 truncate text-zinc-400">
                    {card.evidenceSource[locale]}
                  </span>
                  {card.relatedSlug ? (
                    <Link
                      href={getCaseStudyPath(card.relatedSlug, locale)}
                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-medium text-emerald-400 transition-colors hover:text-emerald-300 hover:underline"
                    >
                      <span>{isEn ? "Case study" : "Ver estudo"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ==================== SECTION 3: EXPERIÊNCIA COMERCIAL E TRAJETÓRIA ==================== */}
        <section id={experienceAnchor} className="scroll-mt-24 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-3xl">
              {isEn
                ? "Commercial Experience & Career Track"
                : "Experiência Comercial e Trajetória"}
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-zinc-400">
              {isEn
                ? "Reverse-chronological record of commercial engagements since 06/2016, separating contractual roles, primary stack, and architectural scope."
                : "Histórico cronológico reverso de atuações comerciais desde 06/2016, detalhando papel exercido, cliente/produto, stack comprovada e escopo arquitetural."}
            </p>
          </div>

          <ol className="divide-y divide-zinc-800/90 rounded-xl border border-zinc-800 bg-[#111114]">
            {experiences.map((exp) => (
              <li
                key={exp.id}
                className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[240px_1fr] lg:gap-8"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-medium text-zinc-300 tabular-nums">
                      {exp.periodDisplay[locale]}
                    </span>
                    {exp.isCurrent ? (
                      <span className="rounded border border-emerald-500/30 bg-emerald-950/30 px-1.5 py-0.5 text-[11px] font-medium text-emerald-300">
                        {isEn ? "Current" : "Atual"}
                      </span>
                    ) : null}
                  </div>
                  <div className="text-sm font-semibold text-zinc-100">
                    {exp.company[locale]}
                  </div>
                  {exp.client ? (
                    <div className="text-xs leading-relaxed text-zinc-400">
                      {exp.client[locale]}
                    </div>
                  ) : null}
                </div>

                <div className="min-w-0 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-[-0.015em] text-zinc-50">
                      {exp.role[locale]}
                    </h3>
                    {exp.relatedCaseStudySlug ? (
                      <Link
                        href={getCaseStudyPath(
                          exp.relatedCaseStudySlug,
                          locale,
                        )}
                        className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300 hover:underline"
                      >
                        <span>
                          {isEn
                            ? "Enterprise case study"
                            : "Ver estudo de caso"}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : null}
                  </div>

                  <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-300 marker:text-zinc-600">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={`${exp.id}-b-${idx}`}>{bullet[locale]}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.technologies.commercialPrimary.map((tech) => {
                      const label = localizeTech(tech, locale);
                      return (
                        <span
                          key={label}
                          className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-xs text-zinc-200"
                        >
                          {label}
                        </span>
                      );
                    })}
                    {exp.technologies.commercialSecondary.map((tech) => {
                      const label = localizeTech(tech, locale);
                      return (
                        <span
                          key={label}
                          className="rounded border border-zinc-800/80 bg-[#09090b] px-2 py-0.5 text-xs text-zinc-400"
                        >
                          {label}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ==================== SECTION 4: PROJETOS E PRODUTOS (ENTERPRISE + PRODUCT; SYSTEMS IN SECTION 5) ==================== */}
        <section id={projectsAnchor} className="scroll-mt-24 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-3xl">
              {isEn
                ? "Projects & Products Built"
                : "Projetos e Produtos Construídos"}
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-zinc-400">
              {isEn
                ? "Structured case studies across Enterprise Engineering and Product Engineering — each documenting problem, responsibility, approach, architectural decisions, result, and verification. Open-source and GPU systems follow directly below."
                : "Estudos de caso estruturados em Enterprise Engineering e Product Engineering — detalhando problema, responsabilidade, abordagem, decisões arquiteturais e resultado. Projetos open source e sistemas avançados seguem logo abaixo."}
            </p>
          </div>

          <ProjectsShowcase
            locale={locale}
            groups={commercialAndProductGroups}
            systemsCount={systemsCount}
          />
        </section>

        {/* ==================== SECTION 5: ENGENHARIA OPEN SOURCE & SISTEMAS (SINGLE AUTHORITATIVE HOME) ==================== */}
        <section id="open-source" className="scroll-mt-24 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-3xl">
              {isEn
                ? "Open-Source & Advanced Systems Engineering"
                : "Engenharia Open Source e Sistemas Avançados"}
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-zinc-400">
              {isEn
                ? "Public code, GPU/compiler R&D, and developer tooling verifiable directly on GitHub — strictly distinguishing original projects from technical forks."
                : "Código público, P&D em GPU/compiladores e ferramental de engenharia verificável diretamente no GitHub — separando explicitamente criações originais de forks técnicos."}
            </p>
          </div>

          {/* Plumb v0.1.0 Featured Preview Panel */}
          {plumbStudy && plumbStudy.bobDetail ? (
            <article className="space-y-6 rounded-xl border border-zinc-800 bg-[#111114] p-5 sm:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded border border-emerald-500/30 bg-emerald-950/30 px-2 py-0.5 text-xs font-medium text-emerald-300">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {isEn
                        ? "Standalone Open Source · MIT · v0.1.0 · CPU CI Green"
                        : "Open Source Independente · MIT · v0.1.0 · CI CPU Verde"}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded border border-zinc-800 bg-[#09090b] px-2 py-0.5 font-mono text-xs text-zinc-400 tabular-nums">
                      <GitFork className="h-3 w-3 text-zinc-500" />
                      {isEn
                        ? `${plumbStudy.bobDetail.commitsSinceBase} commits · evolved from Bndrwe/bob`
                        : `${plumbStudy.bobDetail.commitsSinceBase} commits · evoluído de Bndrwe/bob`}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-zinc-50">
                    <Link
                      href={getCaseStudyPath(plumbStudy.slug, locale)}
                      className="transition-colors hover:text-emerald-400"
                    >
                      {plumbStudy.title[locale]}
                    </Link>
                  </h3>

                  <p className="max-w-3xl text-sm leading-relaxed text-zinc-300">
                    {plumbStudy.subtitle[locale]}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2.5">
                  <Link
                    href={getCaseStudyPath(plumbStudy.slug, locale)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
                  >
                    <span>
                      {isEn
                        ? "Full Plumb Case Study"
                        : "Estudo Completo do Plumb"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={plumbStudy.bobDetail.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-[#09090b] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-zinc-50"
                  >
                    <span>SouzaRodrigo61/plumb</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={plumbStudy.bobDetail.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-[#09090b] px-3 py-2 font-mono text-xs text-emerald-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-200"
                  >
                    <span>{plumbStudy.bobDetail.releaseTag}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* 2 Real Apple M4 Pro 1080p Renders Preview */}
              <div className="grid gap-4 md:grid-cols-2">
                {plumbStudy.bobDetail.renders.slice(0, 2).map((render) => (
                  <figure
                    key={render.filename}
                    className="overflow-hidden rounded-lg border border-zinc-800 bg-[#09090b]"
                  >
                    <div className="relative aspect-video w-full bg-zinc-950">
                      <Image
                        src={render.publicPath}
                        alt={render.alt[locale]}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="space-y-1.5 p-3.5 text-xs leading-relaxed text-zinc-300">
                      <p>{render.caption[locale]}</p>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-zinc-400">
                        <span>
                          Apple M4 Pro · {render.resolution} ·{" "}
                          {isEn ? "Reproduced locally" : "Reproduzido no M4 Pro"}
                        </span>
                        <a
                          href={render.originatingPrUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-400 hover:underline"
                        >
                          {isEn
                            ? `Dev PR #${render.originatingPrNumber} ↗`
                            : `PR hist. #${render.originatingPrNumber} ↗`}
                        </a>
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>

              <p className="border-t border-zinc-800/80 pt-3 text-xs leading-relaxed text-zinc-400">
                {plumbStudy.bobDetail.attributionNotice[locale]}
              </p>
            </article>
          ) : null}

          {/* Balanced 2-Column Row for Original MIT Projects (SwiftDataTCA & codemode-cli, with rtk-fork explicitly subordinated under codemode-cli) */}
          <div className="grid gap-4 md:grid-cols-2">
            {swiftDataStudy ? (
              <article className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-800 bg-[#111114] p-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded border border-emerald-500/30 bg-emerald-950/30 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                      Original · MIT
                    </span>
                    {swiftDataStudy.repoStats ? (
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-200 tabular-nums">
                        <Star className="h-3.5 w-3.5 text-emerald-400" />
                        {swiftDataStudy.repoStats.stars} ·{" "}
                        {swiftDataStudy.repoStats.forks} forks
                      </span>
                    ) : null}
                  </div>
                  <h3 className="text-base font-semibold text-zinc-50">
                    <Link
                      href={getCaseStudyPath(swiftDataStudy.slug, locale)}
                      className="hover:text-emerald-400"
                    >
                      SwiftDataTCA
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {swiftDataStudy.subtitle[locale]}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-zinc-800/80 pt-3 text-xs">
                  <Link
                    href={getCaseStudyPath(swiftDataStudy.slug, locale)}
                    className="font-medium text-emerald-400 hover:underline"
                  >
                    {isEn ? "Case study →" : "Estudo de caso →"}
                  </Link>
                  {swiftDataStudy.repositoryUrl ? (
                    <a
                      href={swiftDataStudy.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-400 hover:text-zinc-100"
                    >
                      GitHub ↗
                    </a>
                  ) : null}
                </div>
              </article>
            ) : null}

            {codemodeStudy ? (
              <article className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-800 bg-[#111114] p-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded border border-emerald-500/30 bg-emerald-950/30 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                      {isEn
                        ? "Original · MIT · CI Green"
                        : "Original · MIT · CI Verde"}
                    </span>
                    <span className="font-mono text-xs text-zinc-400">
                      Rust + Rhai
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-zinc-50">
                    <Link
                      href={getCaseStudyPath(codemodeStudy.slug, locale)}
                      className="hover:text-emerald-400"
                    >
                      codemode-cli
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {codemodeStudy.subtitle[locale]}
                  </p>
                  {rtkStudy ? (
                    <p className="rounded-lg border border-zinc-800/90 bg-[#09090b] px-3 py-2 text-xs leading-relaxed text-zinc-400">
                      <span className="font-medium text-zinc-300">
                        {isEn
                          ? "In-process dependency: "
                          : "Dependência in-process: "}
                      </span>
                      {isEn
                        ? "uses a lightweight library fork of rtk-ai/rtk (0 upstream PRs) for in-memory output filtering — "
                        : "usa um fork de biblioteca de rtk-ai/rtk (0 PRs upstream) para filtragem de saída em memória — "}
                      <Link
                        href={getCaseStudyPath(rtkStudy.slug, locale)}
                        className="text-emerald-400 underline underline-offset-4 hover:text-emerald-300"
                      >
                        {isEn ? "fork notes" : "notas do fork"}
                      </Link>
                      .
                    </p>
                  ) : null}
                </div>
                <div className="flex items-center justify-between border-t border-zinc-800/80 pt-3 text-xs">
                  <Link
                    href={getCaseStudyPath(codemodeStudy.slug, locale)}
                    className="font-medium text-emerald-400 hover:underline"
                  >
                    {isEn ? "Case study →" : "Estudo de caso →"}
                  </Link>
                  {codemodeStudy.repositoryUrl ? (
                    <a
                      href={codemodeStudy.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-400 hover:text-zinc-100"
                    >
                      GitHub ↗
                    </a>
                  ) : null}
                </div>
              </article>
            ) : null}
          </div>

          {/* Grounded Spec-Driven Engineering Methodology Note */}
          {aiSpecialization ? (
            <div className="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-[#111114] p-5 sm:flex-row sm:items-start sm:gap-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-zinc-100">
                  {isEn
                    ? "Spec-Driven, Test-Verified Engineering"
                    : "Engenharia Orientada a Especificações e Testes"}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {aiSpecialization.summary[locale]}{" "}
                  {isEn
                    ? "Automation and coding agents operate strictly under written architecture specs, mechanical guardrails, and automated test suites — complementing, never substituting, individual software engineering ownership."
                    : "Automação e agentes operam estritamente sob especificações escritas, guardrails mecânicos e suítes de testes automatizados — complementando, nunca substituindo, a engenharia e a revisão individual."}
                </p>
              </div>
            </div>
          ) : null}
        </section>

        {/* ==================== SECTION 6: COMPETÊNCIAS TÉCNICAS POR DOMÍNIO ==================== */}
        <section id={skillsAnchor} className="scroll-mt-24 space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-3xl">
              {isEn
                ? "Technical Competencies by Domain"
                : "Competências Técnicas por Domínio"}
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-zinc-400">
              {isEn
                ? "Organized by engineering domain with explicit context tags separating primary commercial experience, secondary commercial work, and own products or open source."
                : "Organizadas por domínio de engenharia com contexto explícito separando experiência comercial principal, atuação comercial complementar e produtos próprios ou open source."}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {(
                [
                  "commercial_primary",
                  "commercial_secondary",
                  "project_oss",
                ] as const
              ).map((ctx) => (
                <span
                  key={ctx}
                  className={`inline-flex items-center rounded border px-2.5 py-1 text-xs font-medium ${getContextBadgeClasses(ctx)}`}
                >
                  {CONTEXT_LABELS[ctx][locale]}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {skillDomains.map((domain, idx) => {
              const isFullSpanOddLast =
                idx === skillDomains.length - 1 && skillDomains.length % 2 === 1;
              return (
                <div
                  key={domain.id}
                  className={`flex min-w-0 flex-col rounded-xl border border-zinc-800 bg-[#111114] p-5 sm:p-6 ${
                    isFullSpanOddLast ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold tracking-[-0.015em] text-zinc-50">
                      {domain.title[locale]}
                    </h3>
                    <p className="text-xs leading-relaxed text-zinc-400">
                      {domain.description[locale]}
                    </p>
                  </div>

                  <ul
                    className={
                      isFullSpanOddLast
                        ? "mt-4 grid gap-x-8 md:grid-cols-2"
                        : "mt-4 divide-y divide-zinc-800/70"
                    }
                  >
                    {domain.items.map((item) => {
                      const skillLabel = localizeTech(item.name, locale);
                      return (
                        <li
                          key={skillLabel}
                          className={`flex flex-col gap-1.5 py-3 ${
                            isFullSpanOddLast
                              ? "border-t border-zinc-800/70"
                              : "first:pt-2 last:pb-0"
                          }`}
                        >
                          {/* Uniform vertical stack on <sm, fixed top-right pill on sm+ */}
                          <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                            <span className="min-w-0 text-sm font-medium leading-snug text-zinc-100">
                              {skillLabel}
                            </span>
                            <span
                              className={`shrink-0 whitespace-nowrap rounded border px-2 py-0.5 text-[11px] font-medium ${getContextBadgeClasses(item.context)}`}
                            >
                              {CONTEXT_LABELS[item.context][locale]}
                            </span>
                          </div>
                          <span className="text-xs text-zinc-400">
                            {item.tenureOrScope[locale]}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* ==================== SECTION 7: FORMAÇÃO E CONTATO ==================== */}
        <section id={contactAnchor} className="scroll-mt-24 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-3xl">
              {isEn ? "Education & Contact" : "Formação e Contato"}
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-zinc-400">
              {identity.availability[locale]}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Education & Languages */}
            <div className="space-y-6 rounded-xl border border-zinc-800 bg-[#111114] p-6">
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-zinc-50">
                  {isEn ? "Academic Background" : "Formação Acadêmica"}
                </h3>
                <ul className="space-y-3.5">
                  {education.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-col gap-0.5 border-l-2 border-zinc-800 pl-3.5"
                    >
                      <span className="text-sm font-medium text-zinc-100">
                        {item.title[locale]}
                      </span>
                      <span className="text-xs text-zinc-400">
                        {item.institution} ·{" "}
                        <span className="font-mono tabular-nums">
                          {item.period}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 border-t border-zinc-800/80 pt-5">
                <h3 className="text-base font-semibold text-zinc-50">
                  {isEn ? "Languages" : "Idiomas"}
                </h3>
                <ul className="space-y-2 text-sm text-zinc-300">
                  {languages.map((lang) => (
                    <li
                      key={lang.id}
                      className="flex flex-wrap items-baseline justify-between gap-2"
                    >
                      <span className="font-medium text-zinc-100">
                        {lang.name[locale]}
                      </span>
                      <span className="text-xs text-zinc-400">
                        {lang.level[locale]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact, Recruiter Logistics & Private CV Policy */}
            <div className="flex flex-col justify-between gap-6 rounded-xl border border-zinc-800 bg-[#111114] p-6">
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-zinc-50">
                  {isEn
                    ? "Direct Contact & Tailored CV"
                    : "Contato Direto & CV Sob Demanda"}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {contact.cvPolicyNote[locale]}
                </p>
                <p className="text-xs leading-relaxed text-zinc-400">
                  {isEn
                    ? "Tailored CV tracks (Full-Stack / Backend, Mobile Systems, or Systems / Rust) are sent privately by email upon request — zero public PDF downloads."
                    : "Versões direcionadas do currículo (Full-Stack / Backend, Mobile Systems ou Sistemas / Rust) são enviadas de forma privada por e-mail mediante solicitação — sem PDF público exposto."}
                </p>

                {/* Recruiter Logistics Strip */}
                <div className="rounded-lg border border-zinc-800 bg-[#09090b] px-3.5 py-2.5 text-xs leading-relaxed text-zinc-300">
                  {isEn
                    ? "Remote (UTC-3) or Hybrid in Brasília · Full-time / B2B / Contractor · English: Intermediate (technical reading, writing & asynchronous collaboration)"
                    : "Remoto (UTC-3) ou Híbrido em Brasília · CLT / PJ / B2B · Inglês intermediário (leitura/escrita técnica e colaboração assíncrona)"}
                </div>
              </div>

              <div className="space-y-4 border-t border-zinc-800/80 pt-5">
                <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
                  <a
                    href={cvMailto}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 sm:w-auto"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{contact.ctaLabels.requestCv[locale]}</span>
                  </a>
                  <a
                    href={generalMailto}
                    className="inline-flex w-full items-center justify-center rounded-md border border-zinc-700 bg-[#09090b] px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500 sm:w-auto"
                  >
                    {contact.ctaLabels.contact[locale]}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-zinc-400">
                  <a
                    href={generalMailto}
                    className="font-mono text-zinc-200 hover:text-emerald-400"
                  >
                    {identity.email}
                  </a>
                  <CopyEmailButton email={identity.email} locale={locale} />
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400">
                  <a
                    href={publicLinks.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-zinc-100"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={publicLinks.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-zinc-100"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={publicLinks.kernos.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-zinc-100"
                  >
                    Kernos ↗
                  </a>
                  <Link
                    href={advisoryHref}
                    className="text-emerald-400 hover:underline"
                  >
                    {contact.ctaLabels.advisory[locale]} →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} altLocaleHref={altLocaleHref} />
    </div>
  );
}
