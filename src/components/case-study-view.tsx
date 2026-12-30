import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  GitFork,
  Mail,
  Star,
} from "lucide-react";
import {
  CANONICAL_PROFILE,
  getCaseStudiesByGroup,
  getCaseStudyPath,
  getContactMailto,
  localizeTech,
  type BenchmarkStatus,
  type CaseStudy,
  type Locale,
} from "@/data/canonical";
import { BobPipelineDiagram } from "@/components/bob-pipeline-diagram";
import { CopyEmailButton } from "@/components/copy-email-button";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  EVIDENCE_LABEL,
  NATURE_BADGE_LABELS,
  getNatureBadgeClasses,
} from "@/lib/project-badges";

function getBenchmarkBadgeClasses(status: BenchmarkStatus): string {
  return status === "VERIFIED"
    ? "border-emerald-500/35 bg-emerald-950/35 text-emerald-300"
    : "border-amber-500/35 bg-amber-950/35 text-amber-200";
}

function getBenchmarkStatusLabel(
  status: BenchmarkStatus,
  locale: Locale,
): string {
  if (status === "VERIFIED") {
    return locale === "en" ? "Reproduced on M4 Pro" : "Reproduzido em M4 Pro";
  }
  return locale === "en" ? "PR Record" : "Registro de PR";
}

export function CaseStudyView({
  study,
  locale,
}: {
  study: CaseStudy;
  locale: Locale;
}) {
  const isEn = locale === "en";
  const homeHref = isEn ? "/en" : "/";
  const altLocale: Locale = isEn ? "pt" : "en";
  const altPath = getCaseStudyPath(study.slug, altLocale);
  const cvMailto = getContactMailto(locale, "cv");
  const generalMailto = getContactMailto(locale, "general");

  const relatedStudies = getCaseStudiesByGroup(study.group)
    .filter((item) => item.slug !== study.slug)
    .slice(0, 3);

  const structuredSections = [
    {
      key: "problem",
      title: isEn ? "Problem" : "Problema",
      body: study.problem[locale],
    },
    {
      key: "responsibility",
      title: isEn ? "Responsibility" : "Responsabilidade",
      body: study.responsibility[locale],
    },
    {
      key: "approach",
      title: isEn ? "Approach" : "Abordagem",
      body: study.approach[locale],
    },
  ] as const;

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <SiteHeader
        locale={locale}
        displayName={CANONICAL_PROFILE.identity.displayName}
        cvMailto={cvMailto}
        isHome={false}
        altLocaleHref={altPath}
      />

      <main
        id="main-content"
        className="mx-auto max-w-5xl space-y-12 px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
      >
        {/* Breadcrumb */}
        <nav
          aria-label={isEn ? "Breadcrumb" : "Navegação"}
          className="flex flex-wrap items-center justify-between gap-3 text-sm"
        >
          <Link
            href={homeHref}
            className="inline-flex items-center gap-1.5 font-medium text-emerald-400 transition-colors hover:text-emerald-300 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>
              {isEn ? "Back to portfolio" : "Voltar ao portfólio"}
            </span>
          </Link>

          <Link
            href={altPath}
            className="text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100"
          >
            {isEn
              ? "Ler este estudo em Português"
              : "Read this case study in English"}
          </Link>
        </nav>

        {/* Case Study Header */}
        <header className="space-y-5 border-b border-zinc-800 pb-8">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span
              className={`inline-flex items-center rounded border px-2.5 py-0.5 font-medium ${getNatureBadgeClasses(study.nature)}`}
            >
              {NATURE_BADGE_LABELS[study.nature][locale]}
            </span>
            {study.nature !== "voluntary" ? (
              <span className="rounded border border-zinc-800 bg-[#111114] px-2.5 py-0.5 text-xs text-zinc-300">
                {EVIDENCE_LABEL[study.status][locale]}
              </span>
            ) : null}
            <span className="font-mono text-zinc-400 tabular-nums">
              {study.period[locale]}
            </span>
          </div>

          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-zinc-400">
              <span className="font-medium text-zinc-200">
                {study.organization[locale]}
              </span>
              <span aria-hidden="true" className="text-zinc-600">
                ·
              </span>
              <span>{study.role[locale]}</span>
            </div>

            <h1 className="text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-zinc-50 sm:text-4xl">
              {study.title[locale]}
            </h1>

            <p className="max-w-3xl text-base leading-relaxed text-zinc-300">
              {study.subtitle[locale]}
            </p>
          </div>

          {/* Action links & Repo stats */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {study.repositoryUrl ? (
              <a
                href={study.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-zinc-50 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                <span>{isEn ? "View Repository" : "Ver Repositório"}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}

            {study.bobDetail ? (
              <>
                <a
                  href={study.bobDetail.releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/35 bg-emerald-950/30 px-3.5 py-2 font-mono text-xs font-medium text-emerald-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-200"
                >
                  <span>
                    {isEn
                      ? `Release ${study.bobDetail.releaseTag}`
                      : `Release ${study.bobDetail.releaseTag}`}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={study.bobDetail.ciRunUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/35 bg-emerald-950/20 px-3.5 py-2 text-xs font-medium text-emerald-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-200"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{isEn ? "CPU CI Green" : "CI CPU Verde"}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </>
            ) : null}

            {study.externalUrl ? (
              <a
                href={study.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-zinc-50 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                <span>{isEn ? "Visit Live Product" : "Acessar Produto"}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}

            <a
              href={cvMailto}
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-[#111114] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-zinc-50"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>
                {CANONICAL_PROFILE.contact.ctaLabels.requestCv[locale]}
              </span>
            </a>

            {study.repoStats && study.repoStats.stars > 0 ? (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-[#111114] px-3 py-1.5 font-mono text-xs text-emerald-300 tabular-nums">
                <Star className="h-3.5 w-3.5" />
                {study.repoStats.stars} · {study.repoStats.forks} forks (
                {study.repoStats.verifiedAt})
              </span>
            ) : null}
          </div>

          {/* Stack strip */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {study.technologies.map((tech) => {
              const label = localizeTech(tech, locale);
              return (
                <span
                  key={label}
                  className="rounded border border-zinc-800 bg-[#111114] px-2.5 py-1 text-xs text-zinc-300"
                >
                  {label}
                </span>
              );
            })}
          </div>
        </header>

        {/* Upstream Attribution & Standalone Lineage Box */}
        {study.bobDetail ? (
          <section
            aria-label={
              isEn
                ? "Upstream attribution and lineage"
                : "Atribuição upstream e linhagem"
            }
            className="space-y-4 rounded-xl border border-emerald-500/30 bg-emerald-950/15 p-5 sm:p-6"
          >
            <div className="flex items-start gap-2.5">
              <GitFork className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
              <div className="space-y-1">
                <h2 className="text-base font-semibold text-emerald-100">
                  {isEn
                    ? "Upstream Attribution & Lineage (Bndrwe/bob → Plumb v0.1.0)"
                    : "Atribuição Upstream e Linhagem (Bndrwe/bob → Plumb v0.1.0)"}
                </h2>
                <p className="text-sm leading-relaxed text-zinc-200">
                  {study.bobDetail.attributionNotice[locale]}
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-zinc-800 bg-[#09090b]/85 p-4 text-xs">
                <div className="font-semibold text-zinc-100">
                  {isEn ? "Inherited MIT Upstream" : "Base MIT Upstream Herdada"}
                </div>
                <p className="mt-1 leading-relaxed text-zinc-300">
                  <a
                    href={study.bobDetail.upstreamRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-emerald-400 hover:underline"
                  >
                    Bndrwe/bob ↗
                  </a>{" "}
                  ({study.bobDetail.upstreamAuthor}) —{" "}
                  {isEn
                    ? "Original MIT 3D engine (.pipe DSL, CSG kernel, CPU path tracer), with original copyright, LICENSE, NOTICE, and full Git history preserved from base commit "
                    : "Motor 3D MIT original (DSL .pipe, kernel CSG, path tracer CPU), com copyright original, LICENSE, NOTICE e histórico Git completo preservados a partir do commit base "}
                  <span className="font-mono text-zinc-200">
                    {study.bobDetail.mergeBaseSha.slice(0, 10)}
                  </span>
                  .
                </p>
              </div>

              <div className="rounded-lg border border-zinc-800 bg-[#09090b]/85 p-4 text-xs">
                <div className="font-semibold text-zinc-100">
                  {isEn
                    ? "Standalone MIT Release (My Work)"
                    : "Lançamento MIT Independente (Minha Autoria)"}
                </div>
                <p className="mt-1 leading-relaxed text-zinc-300">
                  <a
                    href={study.bobDetail.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-emerald-400 hover:underline"
                  >
                    SouzaRodrigo61/plumb ↗
                  </a>{" "}
                  ({study.bobDetail.releaseTag}, HEAD{" "}
                  <span className="font-mono text-zinc-200">
                    {study.bobDetail.headSha.slice(0, 10)}
                  </span>
                  ) —{" "}
                  <span className="font-mono text-zinc-100">
                    {study.bobDetail.commitsSinceBase}
                  </span>{" "}
                  {isEn ? "commits ahead of base" : "commits desde a base"} ·{" "}
                  <a
                    href={study.bobDetail.ciRunUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-emerald-300 hover:underline"
                  >
                    {isEn ? "CPU CI green ↗" : "CI CPU verde ↗"}
                  </a>{" "}
                  ·{" "}
                  <span className="font-mono text-zinc-300">
                    0 {isEn ? "upstream PRs merged" : "PRs no upstream"}
                  </span>
                  .
                </p>
              </div>
            </div>
          </section>
        ) : study.forkAttribution ? (
          <section className="flex items-start gap-3 rounded-xl border border-amber-500/35 bg-amber-950/20 p-5 text-sm text-amber-100">
            <GitFork className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
            <div className="space-y-1">
              <div className="font-semibold">
                {isEn
                  ? "Fork vs Upstream Attribution"
                  : "Separação Fork vs Upstream"}
              </div>
              <p className="leading-relaxed text-amber-100/90">
                {study.forkAttribution.note[locale]}{" "}
                <a
                  href={study.forkAttribution.upstreamUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-emerald-300 underline hover:text-emerald-200"
                >
                  {study.forkAttribution.upstreamRepo} ↗
                </a>
              </p>
            </div>
          </section>
        ) : null}

        {/* ==================== PLUMB SPECIAL VISUAL DEEP-DIVE ==================== */}
        {study.bobDetail ? (
          <div className="space-y-12">
            {/* Simplified Pipeline Diagram */}
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-50">
                {isEn
                  ? "Pipeline Architecture & Shader Targets"
                  : "Arquitetura do Pipeline e Alvos de Compilação"}
              </h2>
              <BobPipelineDiagram detail={study.bobDetail} locale={locale} />
            </section>

            {/* Real 1080p Engine Renders Gallery */}
            <section className="space-y-4">
              <div className="space-y-1">
                <h2 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-50">
                  {isEn
                    ? "Real-Time 1080p Renders (Apple M4 Pro)"
                    : "Renders Reais em 1080p (Apple M4 Pro)"}
                </h2>
                <p className="text-sm text-zinc-400">
                  {isEn
                    ? `All six captures were reproduced locally at 1920×1080 on Apple M4 Pro (Metal 4) from commit ${study.bobDetail.renderCaptureCommitSha.slice(0, 10)} (preserved in Plumb's Git history) — zero external PNGs or stock renders.`
                    : `Todas as seis capturas foram reproduzidas localmente em 1920×1080 no Apple M4 Pro (Metal 4) a partir do commit ${study.bobDetail.renderCaptureCommitSha.slice(0, 10)} (preservado no histórico Git do Plumb) — zero PNGs externos ou imagens ilustrativas.`}
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {study.bobDetail.renders.map((render, index) => (
                  <figure
                    key={render.filename}
                    className="overflow-hidden rounded-xl border border-zinc-800 bg-[#111114]"
                  >
                    <div className="relative aspect-video w-full bg-zinc-950">
                      <Image
                        src={render.publicPath}
                        alt={render.alt[locale]}
                        fill
                        priority={index < 2}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="space-y-2 p-4 text-xs leading-relaxed text-zinc-300">
                      <p>{render.caption[locale]}</p>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/80 pt-2.5 font-mono text-xs text-zinc-400">
                        <span>
                          Apple M4 Pro · {render.resolution} ·{" "}
                          {render.sourceCommitSha.slice(0, 10)}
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
            </section>

            {/* Before / After Benchmark Table */}
            <section className="space-y-4">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-50">
                  {isEn
                    ? "Before / After Benchmarks"
                    : "Benchmarks Antes / Depois"}
                </h2>
                <p className="font-mono text-xs text-zinc-300">
                  {isEn ? "Shared testbed: " : "Ambiente comum: "}
                  {study.bobDetail.captureEnvironment.hardware} ·{" "}
                  {study.bobDetail.captureEnvironment.os} ·{" "}
                  {study.bobDetail.captureEnvironment.executedGpuBackend} ·
                  1920×1080
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-xs">
                  <span className="rounded border border-emerald-500/35 bg-emerald-950/35 px-2 py-0.5 text-xs text-emerald-300">
                    {getBenchmarkStatusLabel("VERIFIED", locale)} —{" "}
                    {isEn
                      ? "Reproduced locally on M4 Pro"
                      : "Reproduzido localmente no M4 Pro"}
                  </span>
                  <span className="rounded border border-amber-500/35 bg-amber-950/35 px-2 py-0.5 text-xs text-amber-200">
                    {getBenchmarkStatusLabel("REPORTED", locale)} —{" "}
                    {isEn
                      ? "Historical PR / baseline record"
                      : "Registro histórico de PR / baseline"}
                  </span>
                </div>
              </div>

              {/* Desktop Table */}
              <div className="hidden overflow-x-auto rounded-xl border border-zinc-800 md:block">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="bg-[#18181b] text-zinc-200">
                    <tr>
                      <th className="p-3.5 font-semibold">
                        {isEn ? "Metric & Measured Stage" : "Métrica & Estágio"}
                      </th>
                      <th className="p-3.5 font-semibold">
                        {isEn ? "Before (Baseline)" : "Antes (Baseline)"}
                      </th>
                      <th className="p-3.5 font-semibold">
                        {isEn ? "After (Plumb F_v4)" : "Depois (Plumb F_v4)"}
                      </th>
                      <th className="p-3.5 font-semibold">
                        {isEn
                          ? "Delta, Caveats & Historical PR"
                          : "Delta, Ressalvas & PR Histórico"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800 bg-[#111114] text-zinc-300">
                    {study.bobDetail.benchmarks.map((row) => (
                      <tr key={row.id} className="align-top">
                        <td className="p-3.5">
                          <div className="font-semibold text-zinc-100">
                            {row.metric[locale]}
                          </div>
                          <div className="mt-1 leading-relaxed text-zinc-400">
                            {row.measuredStage[locale]}
                          </div>
                          {row.resolutionOverride ? (
                            <div className="mt-1.5 font-mono text-xs text-zinc-400">
                              {row.resolutionOverride}
                            </div>
                          ) : null}
                        </td>
                        <td className="p-3.5 tabular-nums">
                          <div className="leading-relaxed">
                            {row.beforeValue[locale]}
                          </div>
                          <span
                            className={`mt-1.5 inline-block rounded border px-1.5 py-0.5 text-[11px] font-medium ${getBenchmarkBadgeClasses(row.beforeStatus)}`}
                          >
                            {getBenchmarkStatusLabel(row.beforeStatus, locale)}
                          </span>
                        </td>
                        <td className="p-3.5 tabular-nums">
                          <div
                            className={`font-medium leading-relaxed ${
                              row.isRegression
                                ? "text-amber-200"
                                : "text-zinc-100"
                            }`}
                          >
                            {row.afterValue[locale]}
                          </div>
                          <span
                            className={`mt-1.5 inline-block rounded border px-1.5 py-0.5 text-[11px] font-medium ${getBenchmarkBadgeClasses(row.afterStatus)}`}
                          >
                            {getBenchmarkStatusLabel(row.afterStatus, locale)}
                          </span>
                        </td>
                        <td className="p-3.5">
                          <div
                            className={`font-medium ${
                              row.isRegression
                                ? "text-amber-300"
                                : "text-emerald-300"
                            }`}
                          >
                            {row.delta[locale]}
                          </div>
                          <p className="mt-1 leading-relaxed text-zinc-400">
                            {row.caveats[locale]}
                          </p>
                          <a
                            href={row.sourcePrUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1.5 inline-block font-mono text-xs text-emerald-400 hover:underline"
                          >
                            {isEn ? "Dev PR" : "PR hist."} #{row.sourcePrNumber} ({row.sourceCommitSha}) ↗
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Cards */}
              <div className="space-y-3 md:hidden">
                {study.bobDetail.benchmarks.map((row) => (
                  <article
                    key={`${row.id}-mobile`}
                    className="space-y-3 rounded-xl border border-zinc-800 bg-[#111114] p-4 text-xs"
                  >
                    <div>
                      <h3 className="text-sm font-semibold text-zinc-100">
                        {row.metric[locale]}
                      </h3>
                      <p className="mt-1 text-zinc-400">
                        {row.measuredStage[locale]}
                      </p>
                      {row.resolutionOverride ? (
                        <p className="mt-1 font-mono text-xs text-zinc-400">
                          {row.resolutionOverride}
                        </p>
                      ) : null}
                    </div>

                    <div className="grid gap-2.5 border-t border-zinc-800/80 pt-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium text-zinc-400">
                            {isEn ? "Before" : "Antes"}
                          </span>
                          <span
                            className={`rounded border px-1.5 py-0.5 text-[11px] font-medium ${getBenchmarkBadgeClasses(row.beforeStatus)}`}
                          >
                            {getBenchmarkStatusLabel(row.beforeStatus, locale)}
                          </span>
                        </div>
                        <div className="text-zinc-300 tabular-nums">
                          {row.beforeValue[locale]}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium text-zinc-400">
                            {isEn ? "After (Plumb F_v4)" : "Depois (Plumb F_v4)"}
                          </span>
                          <span
                            className={`rounded border px-1.5 py-0.5 text-[11px] font-medium ${getBenchmarkBadgeClasses(row.afterStatus)}`}
                          >
                            {getBenchmarkStatusLabel(row.afterStatus, locale)}
                          </span>
                        </div>
                        <div
                          className={`font-medium tabular-nums ${
                            row.isRegression
                              ? "text-amber-200"
                              : "text-zinc-100"
                          }`}
                        >
                          {row.afterValue[locale]}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5 border-t border-zinc-800/80 pt-3">
                      <div
                        className={`font-medium ${
                          row.isRegression
                            ? "text-amber-300"
                            : "text-emerald-300"
                        }`}
                      >
                        {row.delta[locale]}
                      </div>
                      <p className="leading-relaxed text-zinc-400">
                        {row.caveats[locale]}
                      </p>
                      <a
                        href={row.sourcePrUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block font-mono text-xs text-emerald-400 hover:underline"
                      >
                        {isEn ? "Dev PR" : "PR hist."} #{row.sourcePrNumber} ({row.sourceCommitSha}) ↗
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        ) : null}

        {/* ==================== 6 MANDATORY STRUCTURED SECTIONS ==================== */}
        <section
          aria-label={
            isEn ? "Structured case study" : "Estudo de caso estruturado"
          }
          className="space-y-5"
        >
          {structuredSections.map((item) => (
            <div
              key={item.key}
              className="rounded-xl border border-zinc-800 bg-[#111114] p-5 sm:p-6"
            >
              <h2 className="text-lg font-semibold tracking-[-0.015em] text-zinc-50">
                {item.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                {item.body}
              </p>
            </div>
          ))}

          {/* Section 4: Architectural Decisions */}
          <div className="rounded-xl border border-zinc-800 bg-[#111114] p-5 sm:p-6">
            <h2 className="text-lg font-semibold tracking-[-0.015em] text-zinc-50">
              {isEn ? "Architectural Decisions" : "Decisões Arquiteturais"}
            </h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-zinc-300 marker:text-emerald-400/70">
              {study.architecturalDecisions.map((decision, idx) => (
                <li key={`${study.id}-dec-${idx}`}>{decision[locale]}</li>
              ))}
            </ul>
          </div>

          {/* Section 5: Result */}
          <div className="rounded-xl border border-zinc-800 bg-[#111114] p-5 sm:p-6">
            <h2 className="text-lg font-semibold tracking-[-0.015em] text-zinc-50">
              {isEn ? "Result" : "Resultado"}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              {study.result[locale]}
            </p>
          </div>

          {/* Section 6: Evidence Verification */}
          <div className="rounded-xl border border-zinc-800 bg-[#111114] p-5 sm:p-6">
            <h2 className="text-lg font-semibold tracking-[-0.015em] text-zinc-50">
              {isEn ? "Evidence & Verification" : "Evidências e Verificação"}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              {study.evidenceVerification[locale]}
            </p>
          </div>
        </section>

        {/* Standard Visual Artifacts (Loterias Caixa, Kernos) */}
        {study.media && study.media.length > 0 ? (
          <section className="space-y-4">
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-zinc-50">
              {isEn ? "Visual Artifacts" : "Artefatos Visuais"}
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {study.media.map((item) => (
                <figure
                  key={item.path}
                  className="overflow-hidden rounded-xl border border-zinc-800 bg-[#111114]"
                >
                  <div className="flex items-center justify-center bg-[#09090b] p-3">
                    <Image
                      src={item.path}
                      alt={item.alt[locale]}
                      width={960}
                      height={540}
                      unoptimized={item.type === "svg"}
                      className="max-h-[540px] w-auto rounded-md object-contain"
                    />
                  </div>
                  <figcaption className="border-t border-zinc-800/80 p-4 text-xs leading-relaxed text-zinc-400">
                    {item.caption[locale]}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {/* Plumb Historical Development PRs & Audit Caveats */}
        {study.bobDetail ? (
          <div className="space-y-8">
            <section className="space-y-4">
              <div className="space-y-1">
                <h2 className="text-xl font-semibold tracking-[-0.02em] text-zinc-50">
                  {isEn
                    ? "Historical Development PRs (Prior to Plumb v0.1.0)"
                    : "PRs Históricos de Desenvolvimento (Pré-Plumb v0.1.0)"}
                </h2>
                <p className="text-xs leading-relaxed text-zinc-400">
                  {isEn
                    ? "These verified pull requests document the development milestones on SouzaRodrigo61/bob whose complete Git history was carried forward into the standalone MIT SouzaRodrigo61/plumb v0.1.0 release."
                    : "Estes pull requests verificados documentam os marcos de desenvolvimento em SouzaRodrigo61/bob cujo histórico Git completo foi preservado no lançamento MIT independente SouzaRodrigo61/plumb v0.1.0."}
                </p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {study.bobDetail.curatedPrs.map((pr) => (
                  <li
                    key={pr.number}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-zinc-800 bg-[#111114] p-4 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={pr.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono font-semibold text-emerald-400 hover:underline"
                      >
                        {isEn ? `Dev PR #${pr.number} ↗` : `PR hist. #${pr.number} ↗`}
                      </a>
                      <span className="font-mono text-xs text-zinc-400">
                        {pr.mergeCommitSha}
                      </span>
                    </div>
                    <p className="leading-relaxed text-zinc-300">
                      {pr.focus[locale]}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3 rounded-xl border border-zinc-800 bg-[#111114] p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                <AlertTriangle className="h-4 w-4 text-amber-300" />
                <h2>
                  {isEn
                    ? "Known Limitations, Scope & Resolved Regressions"
                    : "Limitações Explícitas, Escopo e Regressões Resolvidas"}
                </h2>
              </div>
              <ul className="list-disc space-y-2 pl-5 text-xs leading-relaxed text-zinc-300 marker:text-zinc-600">
                {study.bobDetail.auditCaveats.map((caveat, idx) => (
                  <li key={`caveat-${idx}`}>{caveat[locale]}</li>
                ))}
              </ul>
            </section>
          </div>
        ) : null}

        {/* Related Case Studies */}
        {relatedStudies.length > 0 ? (
          <section className="space-y-4 border-t border-zinc-800 pt-10">
            <h2 className="text-lg font-semibold text-zinc-50">
              {isEn ? "Related Case Studies" : "Outros Estudos de Caso"}
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {relatedStudies.map((item) => (
                <Link
                  key={item.id}
                  href={getCaseStudyPath(item.slug, locale)}
                  className="group flex flex-col justify-between gap-3 rounded-xl border border-zinc-800 bg-[#111114] p-4 transition-colors hover:border-zinc-700"
                >
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-zinc-400">
                      {item.period[locale]}
                    </span>
                    <div className="text-sm font-semibold text-zinc-100 group-hover:text-emerald-400">
                      {item.title[locale]}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
                    <span>{isEn ? "Read" : "Ler"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {/* Closing Contact & CV CTA Band */}
        <section className="flex flex-col justify-between gap-5 rounded-xl border border-zinc-800 bg-[#111114] p-5 sm:p-6 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <h2 className="text-base font-semibold text-zinc-50">
              {isEn
                ? "Interested in discussing this architecture or a role?"
                : "Quer conversar sobre esta arquitetura ou uma oportunidade?"}
            </h2>
            <p className="text-xs leading-relaxed text-zinc-400">
              {isEn
                ? "Tailored CVs (Full-Stack / Backend, Mobile, Systems) are sent privately by email upon request."
                : "Versões direcionadas do CV (Full-Stack / Backend, Mobile, Sistemas) são enviadas de forma privada por e-mail."}
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={cvMailto}
              className="inline-flex items-center justify-center gap-1.5 rounded-md bg-zinc-50 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>
                {CANONICAL_PROFILE.contact.ctaLabels.requestCv[locale]}
              </span>
            </a>
            <a
              href={generalMailto}
              className="inline-flex items-center justify-center rounded-md border border-zinc-700 bg-[#09090b] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-zinc-50"
            >
              {CANONICAL_PROFILE.contact.ctaLabels.contact[locale]}
            </a>
            <CopyEmailButton
              email={CANONICAL_PROFILE.identity.email}
              locale={locale}
            />
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} altLocaleHref={altPath} />
    </div>
  );
}
