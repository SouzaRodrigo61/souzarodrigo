"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Locale, ProjectNature } from "@/data/canonical";
import {
  NATURE_BADGE_LABELS,
  getNatureBadgeClasses,
} from "@/lib/project-badges";

export interface ProjectCardProjection {
  readonly id: string;
  readonly href: string;
  readonly nature: ProjectNature;
  readonly period: string;
  readonly organization: string;
  readonly title: string;
  readonly summary: string;
  readonly technologies: readonly string[];
  readonly totalTechCount: number;
  readonly externalLabel?: string;
}

type CommercialGroup = "enterprise" | "product";
type FilterValue = "all" | CommercialGroup;

interface ProjectsShowcaseProps {
  locale: Locale;
  groups: {
    readonly group: CommercialGroup;
    readonly items: readonly ProjectCardProjection[];
  }[];
  systemsCount: number;
}

const GROUP_COPY: Record<
  CommercialGroup,
  {
    readonly tab: Record<Locale, string>;
    readonly title: Record<Locale, string>;
    readonly description: Record<Locale, string>;
  }
> = {
  enterprise: {
    tab: { pt: "Enterprise", en: "Enterprise" },
    title: { pt: "Enterprise Engineering", en: "Enterprise Engineering" },
    description: {
      pt: "Sistemas bancários regulados, crédito consignado, SDKs B2B2C e aplicativos móveis de grande escala em produção.",
      en: "Regulated banking systems, payroll-loan fintech funnels, B2B2C SDKs, and high-scale production mobile apps.",
    },
  },
  product: {
    tab: { pt: "Produtos", en: "Products" },
    title: { pt: "Product Engineering", en: "Product Engineering" },
    description: {
      pt: "Produtos próprios, startup cofundada e plataformas multi-tenant com propriedade técnica ponta a ponta.",
      en: "Own products, co-founded venture, and multi-tenant platforms with end-to-end technical ownership.",
    },
  },
};

export function ProjectsShowcase({
  locale,
  groups,
  systemsCount,
}: ProjectsShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const isEn = locale === "en";

  const totalCount = groups.reduce((acc, g) => acc + g.items.length, 0);
  const visibleGroups =
    activeFilter === "all"
      ? groups
      : groups.filter((g) => g.group === activeFilter);

  return (
    <div className="space-y-10">
      {/* Filter bar — default "all" renders Enterprise + Product in SSR HTML; Systems jumps directly to Section 5 (zero duplication) */}
      <div className="flex flex-wrap items-center gap-2">
        <div
          role="tablist"
          aria-label={
            isEn
              ? "Filter projects by category"
              : "Filtrar projetos por categoria"
          }
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === "all"}
            onClick={() => setActiveFilter("all")}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              activeFilter === "all"
                ? "border-zinc-200 bg-zinc-100 text-zinc-950"
                : "border-zinc-800 bg-[#111114] text-zinc-300 hover:border-zinc-700 hover:text-zinc-50"
            }`}
          >
            <span>{isEn ? "All Commercial & Product" : "Enterprise & Produtos"}</span>
            <span className="font-mono text-[11px] opacity-75">
              {totalCount}
            </span>
          </button>

          {groups.map(({ group, items }) => {
            const isSelected = activeFilter === group;
            return (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(group)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? "border-zinc-200 bg-zinc-100 text-zinc-950"
                    : "border-zinc-800 bg-[#111114] text-zinc-300 hover:border-zinc-700 hover:text-zinc-50"
                }`}
              >
                <span>{GROUP_COPY[group].tab[locale]}</span>
                <span className="font-mono text-[11px] opacity-75">
                  {items.length}
                </span>
              </button>
            );
          })}
        </div>

        <a
          href="#open-source"
          className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-[#111114] px-3 py-1.5 text-xs font-medium text-emerald-400 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
        >
          <span>{isEn ? "Systems & Open Source" : "Sistemas & Open Source"}</span>
          <span className="font-mono text-[11px] opacity-80">
            {systemsCount}
          </span>
          <ArrowDown className="h-3 w-3" />
        </a>
      </div>

      {/* Balanced Grouped Grids (zero odd-count desktop voids) */}
      <div className="space-y-12">
        {visibleGroups.map(({ group, items }) => {
          const isProductRow = group === "product";
          return (
            <div key={group} className="space-y-5">
              <div className="flex flex-col gap-1 border-b border-zinc-800/80 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-zinc-50">
                  {GROUP_COPY[group].title[locale]}
                </h3>
                <p className="text-sm text-zinc-400">
                  {GROUP_COPY[group].description[locale]}
                </p>
              </div>

              <div
                className={
                  isProductRow
                    ? "grid gap-4 md:grid-cols-2 lg:grid-cols-3"
                    : "grid gap-4 md:grid-cols-2"
                }
              >
                {items.map((study, idx) => {
                  const isFeaturedEnterprise =
                    group === "enterprise" && idx === 0 && items.length % 2 === 1;
                  const maxVisibleTechs = isFeaturedEnterprise ? 6 : 4;
                  const shownTechs = study.technologies.slice(
                    0,
                    maxVisibleTechs,
                  );
                  const hiddenCount = study.totalTechCount - shownTechs.length;

                  return (
                    <article
                      key={study.id}
                      className={`group flex min-w-0 flex-col justify-between gap-4 rounded-xl border border-zinc-800 bg-[#111114] p-5 transition-colors hover:border-zinc-700 ${
                        isFeaturedEnterprise ? "md:col-span-2" : ""
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-medium ${getNatureBadgeClasses(study.nature)}`}
                          >
                            {NATURE_BADGE_LABELS[study.nature][locale]}
                          </span>
                          <span className="font-mono text-xs text-zinc-400 tabular-nums">
                            {study.period}
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <p className="text-xs font-medium text-zinc-400">
                            {study.organization}
                          </p>
                          <h4 className="text-base font-semibold leading-snug tracking-[-0.015em] text-zinc-50">
                            <Link
                              href={study.href}
                              className="transition-colors hover:text-emerald-400"
                            >
                              {study.title}
                            </Link>
                          </h4>
                        </div>

                        <p className="text-sm leading-relaxed text-zinc-300">
                          {study.summary}
                        </p>
                      </div>

                      <div className="space-y-3 border-t border-zinc-800/80 pt-3.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {shownTechs.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-zinc-800 bg-zinc-900/90 px-2 py-0.5 text-[11px] text-zinc-300"
                            >
                              {tech}
                            </span>
                          ))}
                          {hiddenCount > 0 ? (
                            <span className="font-mono text-[11px] text-zinc-400">
                              +{hiddenCount}
                            </span>
                          ) : null}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <Link
                            href={study.href}
                            className="inline-flex items-center gap-1 font-medium text-emerald-400 transition-colors hover:text-emerald-300 hover:underline"
                          >
                            <span>
                              {isEn
                                ? "Read case study"
                                : "Ler estudo de caso"}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>

                          {study.externalLabel ? (
                            <span className="font-mono text-zinc-400">
                              {study.externalLabel}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
