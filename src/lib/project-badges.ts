import type { Locale, ProjectNature, VerificationStatus } from "@/data/canonical";

export const NATURE_BADGE_LABELS: Record<ProjectNature, Record<Locale, string>> =
  {
    commercial: { pt: "Comercial", en: "Commercial" },
    venture: { pt: "Startup Cofundada", en: "Co-Founded Venture" },
    personal: { pt: "Produto Próprio", en: "Personal Product" },
    voluntary: { pt: "Projeto Voluntário", en: "Volunteer Project" },
    open_source_original: {
      pt: "Open Source Original",
      en: "Open-Source Original",
    },
    open_source_standalone: {
      pt: "Open Source · MIT",
      en: "Standalone Open Source · MIT",
    },
    open_source_fork: { pt: "Fork Open Source", en: "Open-Source Fork" },
  };

export function getNatureBadgeClasses(nature: ProjectNature): string {
  switch (nature) {
    case "commercial":
      return "border-zinc-700 bg-zinc-900 text-zinc-200";
    case "venture":
      return "border-zinc-700 bg-zinc-900 text-zinc-200";
    case "personal":
      return "border-emerald-500/30 bg-emerald-950/30 text-emerald-300";
    case "voluntary":
      return "border-zinc-700 bg-zinc-900/80 text-zinc-300";
    case "open_source_original":
    case "open_source_standalone":
      return "border-emerald-500/30 bg-emerald-950/30 text-emerald-300";
    case "open_source_fork":
      return "border-amber-500/30 bg-amber-950/30 text-amber-200";
  }
}

export const EVIDENCE_LABEL: Record<VerificationStatus, Record<Locale, string>> =
  {
    VERIFIED: { pt: "Evidência Pública", en: "Public Evidence" },
    COMMERCIAL_RECORD: {
      pt: "Experiência Comercial",
      en: "Commercial Track Record",
    },
    VOLUNTEER_RECORD: {
      pt: "Trabalho Voluntário",
      en: "Volunteer Work",
    },
  };
