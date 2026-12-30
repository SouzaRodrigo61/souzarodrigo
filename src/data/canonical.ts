/**
 * Single Source of Truth for Rodrigo Santos de Souza's portfolio, SEO, JSON-LD, and case studies.
 *
 * Truth & Privacy Contract:
 * - Contains only publicly verifiable facts and commercial track-record summaries audited on 2026-12-30.
 * - Excludes unverified claims and confidential client/employer implementation details.
 * - Zero PII (no phone number, street address, CEP, CPF, birthdate, or salary).
 * - Zero public CV document links — CV requests go strictly via on-demand email.
 */

export type Locale = "pt" | "en";

export interface LocalizedText {
  readonly pt: string;
  readonly en: string;
}

export type VerificationStatus =
  | "VERIFIED"
  | "COMMERCIAL_RECORD"
  | "VOLUNTEER_RECORD";
export type BenchmarkStatus = "VERIFIED" | "REPORTED";
export type ProficiencyContext =
  | "commercial_primary"
  | "commercial_secondary"
  | "project_oss";
export type ProjectNature =
  | "commercial"
  | "venture"
  | "personal"
  | "voluntary"
  | "open_source_original"
  | "open_source_standalone"
  | "open_source_fork";
export type CaseStudyGroup = "enterprise" | "product" | "systems";

export interface PublicLink {
  readonly id: string;
  readonly label: LocalizedText;
  readonly url: string;
  readonly verifiedAt: string;
  readonly status: VerificationStatus;
}

export interface Identity {
  readonly fullName: string;
  readonly displayName: string;
  readonly handle: string;
  readonly email: string;
  readonly location: {
    readonly city: string;
    readonly region: string;
    readonly country: LocalizedText;
    readonly timezone: string;
    readonly display: LocalizedText;
  };
  readonly availability: LocalizedText;
  readonly careerStart: string;
  readonly totalYearsLabel: string;
}

export interface Positioning {
  readonly primaryHeadline: LocalizedText;
  readonly shortRole: LocalizedText;
  readonly heroSubtitle: LocalizedText;
  readonly summary: LocalizedText;
  readonly secondarySpecializations: readonly {
    readonly id: string;
    readonly title: LocalizedText;
    readonly summary: LocalizedText;
  }[];
  readonly tenureBoundariesNote: LocalizedText;
}

export interface HeroHighlight {
  readonly id: string;
  readonly value: LocalizedText;
  readonly label: LocalizedText;
  readonly detail: LocalizedText;
  readonly status: VerificationStatus;
}

export interface ImpactEvidenceCard {
  readonly id: string;
  readonly label: LocalizedText;
  readonly headline: LocalizedText;
  readonly description: LocalizedText;
  readonly evidenceSource: LocalizedText;
  readonly status: VerificationStatus;
  readonly relatedSlug?: string;
}

export interface CommercialExperience {
  readonly id: string;
  readonly company: LocalizedText;
  readonly client: LocalizedText | null;
  readonly role: LocalizedText;
  readonly periodStart: string;
  readonly periodEnd: string | null;
  readonly isCurrent: boolean;
  readonly periodDisplay: LocalizedText;
  readonly nature: "commercial";
  readonly status: VerificationStatus;
  readonly problem: LocalizedText;
  readonly responsibility: LocalizedText;
  readonly approach: LocalizedText;
  readonly architecturalDecisions: readonly LocalizedText[];
  readonly result: LocalizedText;
  readonly evidenceVerification: LocalizedText;
  readonly bullets: readonly LocalizedText[];
  readonly technologies: {
    readonly commercialPrimary: readonly string[];
    readonly commercialSecondary: readonly string[];
  };
  readonly relatedCaseStudySlug?: string;
}

export interface BobRenderAsset {
  readonly filename: string;
  readonly publicPath: string;
  readonly sha256: string;
  readonly resolution: string;
  readonly sourceCommitSha: string;
  readonly originatingPrNumber: number;
  readonly originatingPrUrl: string;
  readonly sceneOrMaterial: string;
  readonly reproductionCommand: string;
  readonly status: "VERIFIED";
  readonly alt: LocalizedText;
  readonly caption: LocalizedText;
}

export interface BobPipelineStage {
  readonly id: string;
  readonly order: number;
  readonly title: LocalizedText;
  readonly summary: LocalizedText;
  readonly artifacts: readonly string[];
}

export interface BobBenchmarkRow {
  readonly id: string;
  readonly metric: LocalizedText;
  readonly measuredStage: LocalizedText;
  readonly hardwareAndResolution: string;
  readonly resolutionOverride?: string;
  readonly isRegression?: boolean;
  readonly beforeValue: LocalizedText;
  readonly beforeStatus: BenchmarkStatus;
  readonly afterValue: LocalizedText;
  readonly afterStatus: BenchmarkStatus;
  readonly delta: LocalizedText;
  readonly caveats: LocalizedText;
  readonly sourcePrNumber: number;
  readonly sourcePrUrl: string;
  readonly sourceCommitSha: string;
}

export interface BobCuratedPr {
  readonly number: number;
  readonly mergeCommitSha: string;
  readonly url: string;
  readonly focus: LocalizedText;
}

export interface BobForkDetail {
  readonly repoUrl: string;
  readonly releaseTag: string;
  readonly releaseUrl: string;
  readonly ciRunUrl: string;
  readonly historicalDevRepoUrl: string;
  readonly upstreamRepoUrl: string;
  readonly upstreamAuthor: string;
  readonly headSha: string;
  readonly renderCaptureCommitSha: string;
  readonly mergeBaseSha: string;
  readonly commitsSinceBase: number;
  readonly historicalDevPrs: number;
  readonly upstreamMergedPrs: 0;
  readonly upstreamClosedUnmergedPrs: number;
  readonly attributionNotice: LocalizedText;
  readonly captureEnvironment: {
    readonly hardware: string;
    readonly os: string;
    readonly slangcVersion: string;
    readonly executedGpuBackend: string;
    readonly compileOnlyTargets: readonly string[];
    readonly executionScopeNote: LocalizedText;
  };
  readonly auditCaveats: readonly LocalizedText[];
  readonly pipelineStages: readonly BobPipelineStage[];
  readonly benchmarks: readonly BobBenchmarkRow[];
  readonly curatedPrs: readonly BobCuratedPr[];
  readonly renders: readonly BobRenderAsset[];
}

export interface CaseStudyMedia {
  readonly path: string;
  readonly type: "image" | "svg";
  readonly alt: LocalizedText;
  readonly caption: LocalizedText;
}

export interface CaseStudy {
  readonly id: string;
  readonly slug: string;
  readonly group: CaseStudyGroup;
  readonly nature: ProjectNature;
  readonly title: LocalizedText;
  readonly subtitle: LocalizedText;
  readonly organization: LocalizedText;
  readonly role: LocalizedText;
  readonly period: LocalizedText;
  readonly status: VerificationStatus;
  readonly summary: LocalizedText;
  readonly problem: LocalizedText;
  readonly responsibility: LocalizedText;
  readonly approach: LocalizedText;
  readonly architecturalDecisions: readonly LocalizedText[];
  readonly result: LocalizedText;
  readonly evidenceVerification: LocalizedText;
  readonly technologies: readonly string[];
  readonly externalUrl?: string;
  readonly repositoryUrl?: string;
  readonly forkAttribution?: {
    readonly isFork: boolean;
    readonly upstreamRepo: string;
    readonly upstreamUrl: string;
    readonly upstreamMergedPrs: 0;
    readonly note: LocalizedText;
  };
  readonly repoStats?: {
    readonly stars: number;
    readonly forks: number;
    readonly verifiedAt: string;
  };
  readonly media?: readonly CaseStudyMedia[];
  readonly bobDetail?: BobForkDetail;
}

export interface SkillItem {
  readonly name: string;
  readonly context: ProficiencyContext;
  readonly tenureOrScope: LocalizedText;
  readonly status: VerificationStatus;
}

export interface SkillDomain {
  readonly id: string;
  readonly title: LocalizedText;
  readonly description: LocalizedText;
  readonly items: readonly SkillItem[];
}

export interface EducationItem {
  readonly id: string;
  readonly title: LocalizedText;
  readonly institution: string;
  readonly period: string;
  readonly completed: boolean;
  readonly optionalForConciseCv: boolean;
  readonly status: VerificationStatus;
}

export interface LanguageItem {
  readonly id: string;
  readonly name: LocalizedText;
  readonly level: LocalizedText;
  readonly status: VerificationStatus;
}

export interface ContactConfig {
  readonly email: string;
  readonly noPublicCvPdf: true;
  readonly cvPolicyNote: LocalizedText;
  readonly mailtoSubjects: {
    readonly general: LocalizedText;
    readonly cv: LocalizedText;
    readonly advisory: LocalizedText;
  };
  readonly mailtoBodies: {
    readonly general: LocalizedText;
    readonly cv: LocalizedText;
    readonly advisory: LocalizedText;
  };
  readonly ctaLabels: {
    readonly contact: LocalizedText;
    readonly requestCv: LocalizedText;
    readonly advisory: LocalizedText;
  };
}

export interface AdvisoryOffer {
  readonly id: string;
  readonly title: LocalizedText;
  readonly audience: LocalizedText;
  readonly description: LocalizedText;
  readonly deliverable: LocalizedText;
}

export interface AdvisoryConfig {
  readonly eyebrow: LocalizedText;
  readonly headline: LocalizedText;
  readonly headlineMuted: LocalizedText;
  readonly intro: LocalizedText;
  readonly availabilityNotice: LocalizedText;
  readonly offers: readonly AdvisoryOffer[];
  readonly workingPrinciples: readonly {
    readonly title: LocalizedText;
    readonly detail: LocalizedText;
  }[];
  readonly proofPoints: readonly {
    readonly metric: LocalizedText;
    readonly description: LocalizedText;
    readonly status: VerificationStatus;
  }[];
}

export interface CanonicalProfile {
  readonly auditedAt: string;
  readonly siteUrl: string;
  readonly identity: Identity;
  readonly publicLinks: {
    readonly website: PublicLink;
    readonly github: PublicLink;
    readonly linkedin: PublicLink;
    readonly kernos: PublicLink;
  };
  readonly positioning: Positioning;
  readonly heroHighlights: readonly HeroHighlight[];
  readonly impactEvidence: readonly ImpactEvidenceCard[];
  readonly experiences: readonly CommercialExperience[];
  readonly caseStudies: readonly CaseStudy[];
  readonly skillDomains: readonly SkillDomain[];
  readonly education: readonly EducationItem[];
  readonly languages: readonly LanguageItem[];
  readonly contact: ContactConfig;
  readonly advisory: AdvisoryConfig;
}

export const SITE_URL = "https://souzarodrigo.com.br" as const;

const BOB_FORK_DETAIL: BobForkDetail = {
  repoUrl: "https://github.com/SouzaRodrigo61/plumb",
  releaseTag: "v0.1.0",
  releaseUrl: "https://github.com/SouzaRodrigo61/plumb/releases/tag/v0.1.0",
  ciRunUrl: "https://github.com/SouzaRodrigo61/plumb/actions/runs/52810211081",
  historicalDevRepoUrl: "https://github.com/SouzaRodrigo61/bob",
  upstreamRepoUrl: "https://github.com/Bndrwe/bob",
  upstreamAuthor: "Andrew (Bndrwe)",
  headSha: "be986cbffbea585df18377878a2e75026d33b4e9",
  renderCaptureCommitSha: "f2533e7093d28288e549a016a86039252ee0041d",
  mergeBaseSha: "689603988d84789473f795b675bbe93106859ee0",
  commitsSinceBase: 150,
  historicalDevPrs: 101,
  upstreamMergedPrs: 0,
  upstreamClosedUnmergedPrs: 10,
  attributionNotice: {
    pt: "Repositório open-source independente sob licença MIT (SouzaRodrigo61/plumb v0.1.0, isFork: false), evoluído a partir de Bndrwe/bob (MIT, commit base 689603988d) com histórico Git completo, copyright original e arquivo NOTICE preservados. 150 commits próprios desde a base (incluindo os PRs históricos de desenvolvimento em SouzaRodrigo61/bob antes do lançamento standalone); 0 PRs integrados no upstream Bndrwe/bob.",
    en: "Standalone public MIT open-source repository (SouzaRodrigo61/plumb v0.1.0, isFork: false), evolved from Bndrwe/bob (MIT, base commit 689603988d) with full Git history, original copyright, and NOTICE preserved. 150 commits ahead of base (including historical development PRs on SouzaRodrigo61/bob prior to the standalone release); 0 PRs merged upstream into Bndrwe/bob.",
  },
  captureEnvironment: {
    hardware: "Apple M4 Pro (16-core GPU, 24 GB unified memory)",
    os: "macOS 26.6.2 (Build 25G83)",
    slangcVersion: "2026.24.2",
    executedGpuBackend: "Apple Metal 4 (macOS)",
    compileOnlyTargets: ["Vulkan SPIR-V 1.5 (.spv)", "D3D12 HLSL SM 6.0 (.hlsl)"],
    executionScopeNote: {
      pt: "Shaders em fonte única Slang compilam com zero erros para Metal MSL/AIR, Vulkan SPIR-V 1.5 e D3D12 HLSL SM 6.0 via slangc 2026.24.2 (verificado no CI CPU-only do GitHub Actions em Ubuntu). Execução e medição real em GPU permanecem validadas exclusivamente em Apple Metal (M4 Pro / macOS); não há hosts de execução Vulkan/D3D12 neste release.",
      en: "Single-source Slang shaders compile with zero errors to Metal MSL/AIR, Vulkan SPIR-V 1.5, and D3D12 HLSL SM 6.0 via slangc 2026.24.2 (verified in Ubuntu CPU-only GitHub Actions CI). Real GPU runtime execution and profiling remain validated exclusively on Apple Metal (M4 Pro / macOS); no Vulkan/D3D12 runtime hosts exist in this release.",
    },
  },
  auditCaveats: [
    {
      pt: "O pipeline GPU F_v4, o compilador .mat.pipe e os estudos de biomas/sub-bosque residem em research/surface-poc/ (separados do núcleo Rattle .rt herdado de Bndrwe/bob). Os estudos de biomas e geologia são PoCs experimentais de composição de materiais — o Plumb não se declara um motor de terreno geológico de produção.",
      en: "The F_v4 GPU pipeline, .mat.pipe compiler, and biome/understory studies live under research/surface-poc/ (separate from the inherited Bndrwe/bob Rattle .rt core). Biome and geological studies are experimental material-composition PoCs — Plumb does not claim to be a production geological terrain engine.",
    },
    {
      pt: "Escopo do CI (plumb CPU CI, run 52810211081 verde no commit be986cbffb): roda em ubuntu-latest (CPU-only, Python 3.12 + slangc 2026.24.2) validando ./plumb CLI, .mat.pipe, blend_to_slang, invariantes PBR CPU shader-sharedlib (organic_skin_pores e avian_podotheca), compilação multi-API de forest_understory.slang e arch-guard/hygiene. Execução real em GPU e benchmarks continuam sendo Apple Metal-only no M4 Pro (sem runners GPU Vulkan/D3D12).",
      en: "CI scope (plumb CPU CI, green run 52810211081 at commit be986cbffb): runs on ubuntu-latest (CPU-only, Python 3.12 + slangc 2026.24.2) verifying ./plumb CLI, .mat.pipe, blend_to_slang, CPU shader-sharedlib PBR invariants (organic_skin_pores & avian_podotheca), cross-API compilation of forest_understory.slang, and arch-guard/hygiene checks. Actual GPU runtime and hardware benchmarks remain Apple Metal-only on M4 Pro (no Vulkan/D3D12 GPU runners).",
    },
    {
      pt: "As 2 regressões anteriormente abertas no commit f2533e7093 foram resolvidas no Plumb v0.1.0: (1) forest_understory.slang foi atualizado para os 17 argumentos de eval_prop_surface e compila limpo para Metal, SPIR-V e HLSL no CI verde; (2) research/surface-poc/materials/ passou no arch-guard com 25 arquivos diretos (dentro do teto de 25, com shaders aviários organizados em materials/avian/).",
      en: "Both regressions previously open at commit f2533e7093 are resolved in Plumb v0.1.0: (1) forest_understory.slang now passes all 17 arguments to eval_prop_surface and compiles cleanly across Metal, SPIR-V, and HLSL in green CI; (2) research/surface-poc/materials/ passes arch-guard at 25 direct files (within the 25-file cap, with avian shaders organized under materials/avian/).",
    },
    {
      pt: "Benchmarks sub-milissegundo em GPU apresentam variação térmica e de carga de ~10–23% entre execuções (por isso valores reproduzidos localmente no Apple M4 Pro e valores históricos de PR são sempre exibidos separadamente). Compatibilidade de exportação .usdz com Reality Composer Pro não foi testada e não é reivindicada.",
      en: "Sub-millisecond GPU benchmarks show ~10–23% thermal and workstation-load variance between runs, so locally reproduced Apple M4 Pro timings and historical PR timings are always separated explicitly. USDZ compatibility with Reality Composer Pro has not been tested and is not claimed.",
    },
  ],
  pipelineStages: [
    {
      id: "authoring",
      order: 1,
      title: {
        pt: "Entradas Declarativas (Zero PNGs em Disco)",
        en: "Declarative Inputs (Zero Disk PNGs)",
      },
      summary: {
        pt: "Receitas compactas .mat.pipe (<1 KB, 57 receitas no catálogo e 31 arquétipos Slang com DSL orgânica multi-zona zones(...)), grafos Blender/MaterialX (.mtlx) e estruturas binárias BiomeRecipe (304B) + GeologyProfile (48B).",
        en: "Compact .mat.pipe recipes (<1 KB, 57 catalog recipes and 31 Slang archetypes with multi-zone organic zones(...) DSL), Blender/MaterialX (.mtlx) node graphs, and binary BiomeRecipe (304B) + GeologyProfile (48B) layouts.",
      },
      artifacts: [".mat.pipe (57 recipes · 31 archetypes)", "Blender / MaterialX 1.38", "BiomeRecipe 304B + GeologyProfile 48B"],
    },
    {
      id: "compilers",
      order: 2,
      title: {
        pt: "Compiladores, Transpiladores & CLI ./plumb",
        en: "Compilers, Transpilers & ./plumb CLI",
      },
      summary: {
        pt: "mat_pipe.py gera MaterialPhysicalProfile/MaterialDynamicContract JSON + wrappers Slang com deform_stamp.slang (ABI ContactStamp 48B); blend_to_slang.py transpila grafos via ordenação topológica de DAG; ./plumb unifica contract, validate, emit, render, cook e blend-to-slang.",
        en: "mat_pipe.py emits MaterialPhysicalProfile/MaterialDynamicContract JSON + thin Slang wrappers paired with deform_stamp.slang (48B ContactStamp ABI); blend_to_slang.py transpiles graphs via topological DAG sorting; ./plumb wraps contract, validate, emit, render, cook, and blend-to-slang.",
      },
      artifacts: ["./plumb CLI + mat_pipe.py", "blend_to_slang.py (482 LOC)", "deform_stamp.slang (48B ABI)"],
    },
    {
      id: "slang-targets",
      order: 3,
      title: {
        pt: "Compilação Slang Multi-Alvo (slangc 2026.24.2 · CI CPU Verde)",
        en: "Single-Source Slang Compilation (slangc 2026.24.2 · Green CPU CI)",
      },
      summary: {
        pt: "Compilação verificada no CI CPU-only (Ubuntu) para Metal MSL/AIR/.metallib (executado em GPU no M4 Pro), Vulkan SPIR-V 1.5 e D3D12 HLSL SM 6.0 (verificados apenas em compilação), além de CPU shader-sharedlib para invariantes PBR.",
        en: "Compilation verified in Ubuntu CPU-only CI to Metal MSL/AIR/.metallib (executed on M4 Pro GPU), Vulkan SPIR-V 1.5 and D3D12 HLSL SM 6.0 (compile-verified only), plus CPU shader-sharedlib for deterministic PBR invariants.",
      },
      artifacts: ["Metal MSL -> AIR -> .metallib (Executed)", "Vulkan SPIR-V 1.5 (Compile-Only)", "D3D12 HLSL SM 6.0 (Compile-Only)"],
    },
    {
      id: "fv4-gpu",
      order: 4,
      title: {
        pt: "Pipeline GPU F_v4 em Apple Metal (1080p)",
        en: "F_v4 Apple Metal GPU Pipeline (1080p)",
      },
      summary: {
        pt: "BRDF LUT dual-lobe 64×64 RG16F (8 KB L1), compressor BC7 Mode 6 em GPU (10,67 MB @ 2048px) com empacotamento .glb, GeologyField + Triplanar Adaptativo (N.y < 0,65), Visibility Buffer 64-bit, compute tile shading 8×8 e ground_skirt_blend.",
        en: "64×64 RG16F dual-lobe BRDF LUT (8 KB L1), GPU BC7 Mode 6 compressor (10.67 MB @ 2048px) with .glb packaging, GeologyField + Adaptive Triplanar (N.y < 0.65), 64-bit Visibility Buffer, 8×8 compute tile shading, and ground_skirt_blend.",
      },
      artifacts: ["BRDF LUT 8 KB (0.254 ms)", "GPU BC7 Mode 6 (0.815 ms)", "64-bit VisBuffer + 8×8 Compute Tile"],
    },
  ],
  benchmarks: [
    {
      id: "fv4-near-shading",
      metric: {
        pt: "Sombreamento GPU Próximo (2m — Cobblestone)",
        en: "Near-Field (2m) GPU Shading (Cobblestone)",
      },
      measuredStage: {
        pt: "Passe isolado de sombreamento em 1920×1080 (10 warmup + 60 frames)",
        en: "Isolated single-material 1920×1080 shading pass (10 warmup + 60 timed frames)",
      },
      hardwareAndResolution: "Apple M4 Pro · macOS 26.6.2 · Metal 4 · 1920×1080",
      beforeValue: {
        pt: "0,443 ms (F_v3.5, P95 0,557 ms) · F_v2: 1,780 ms (PR #89)",
        en: "0.443 ms (F_v3.5, P95 0.557 ms) · F_v2: 1.780 ms (PR #89)",
      },
      beforeStatus: "VERIFIED",
      afterValue: {
        pt: "0,213 ms média / 0,218 ms P95 (F_v4, PSNR 37,61 dB, MAE 2,40)",
        en: "0.213 ms avg / 0.218 ms P95 (F_v4, 37.61 dB PSNR, 2.40 MAE)",
      },
      afterStatus: "VERIFIED",
      delta: {
        pt: "2,08× mais rápido vs F_v3.5 (passe de material único)",
        en: "2.08× faster vs F_v3.5 (single-material pass)",
      },
      caveats: {
        pt: "Microbenchmark isolado de material único; F_v2 (1,780 ms) é registro histórico do PR #89. Sob carga de fundo na Run 2, med_15m atingiu 0,151 ms vs teto 0,14 ms.",
        en: "Isolated single-material microbenchmark; historical F_v2 (1.780 ms) is from PR #89. Under background contention in Run 2, med_15m hit 0.151 ms vs 0.14 ms cap.",
      },
      sourcePrNumber: 89,
      sourcePrUrl: "https://github.com/SouzaRodrigo61/bob/pull/89",
      sourceCommitSha: "d2eefd8682",
    },
    {
      id: "fv4-vram-2048",
      metric: {
        pt: "VRAM por Material Procedural @ 2048px",
        en: "VRAM per Procedural Material @ 2048px",
      },
      measuredStage: {
        pt: "2 texturas empacotadas × 12 mips (alocação Metal)",
        en: "2 packed textures × 12 mips (Metal texture allocation)",
      },
      hardwareAndResolution: "Apple M4 Pro · Metal 4 · 2048×2048 (12 mips)",
      resolutionOverride: "2048×2048 (12 mips)",
      beforeValue: {
        pt: "42,67 MB (F_v3.5 sem compressão)",
        en: "42.67 MB (F_v3.5 uncompressed)",
      },
      beforeStatus: "VERIFIED",
      afterValue: {
        pt: "10,67 MB (F_v4 GPU BC7 Mode 6; bake em 0,815 ms)",
        en: "10.67 MB (F_v4 GPU BC7 Mode 6; 0.815 ms GPU compress)",
      },
      afterStatus: "VERIFIED",
      delta: {
        pt: "-75,0% VRAM (4,0× menor)",
        en: "-75.0% VRAM (4.0× reduction)",
      },
      caveats: {
        pt: "Custo único de bake inicial do material Cobblestone em 2048px é 130,09 ms no startup, amortizado entre quadros.",
        en: "One-time 2048px material startup bake takes 130.09 ms at load time, amortized across runtime frames.",
      },
      sourcePrNumber: 89,
      sourcePrUrl: "https://github.com/SouzaRodrigo61/bob/pull/89",
      sourceCommitSha: "d2eefd8682",
    },
    {
      id: "fv4-vram-1024",
      metric: {
        pt: "VRAM Adaptativa para Materiais Suaves @ 1024px",
        en: "Adaptive Smooth-Material VRAM Tier @ 1024px",
      },
      measuredStage: {
        pt: "Classificador adaptativo (alpine_snow 39,58 dB / tile_ceramic 42,55 dB PSNR)",
        en: "Adaptive classifier (alpine_snow 39.58 dB / tile_ceramic 42.55 dB PSNR)",
      },
      hardwareAndResolution: "Apple M4 Pro · Metal 4 · 1024×1024 BC7",
      resolutionOverride: "1024×1024 BC7",
      beforeValue: {
        pt: "42,67 MB (F_v3.5 @ 2048px)",
        en: "42.67 MB (F_v3.5 @ 2048px)",
      },
      beforeStatus: "VERIFIED",
      afterValue: {
        pt: "2,67 MB (F_v4 BC7 @ 1024px)",
        en: "2.67 MB (F_v4 BC7 @ 1024px)",
      },
      afterStatus: "VERIFIED",
      delta: {
        pt: "-93,7% VRAM (16,0× menor)",
        en: "-93.7% VRAM (16.0× reduction)",
      },
      caveats: {
        pt: "Aplicado somente a superfícies de baixa frequência espacial validadas por PSNR >= 39 dB.",
        en: "Applied only to low-spatial-frequency surfaces validated at >= 39 dB PSNR.",
      },
      sourcePrNumber: 89,
      sourcePrUrl: "https://github.com/SouzaRodrigo61/bob/pull/89",
      sourceCommitSha: "d2eefd8682",
    },
    {
      id: "biome-forest",
      metric: {
        pt: "Bioma Floresta Completo (GPU Total & Terreno)",
        en: "Full Forest Biome Frame (GPU Total & Ground)",
      },
      measuredStage: {
        pt: "Sombra + terreno F_v4 + 49.771 lâminas de grama + 2.038 props + 4.096 folhas",
        en: "Shadow + F_v4 ground + 49,771 grass blades + 2,038 props + 4,096 loose leaves",
      },
      hardwareAndResolution: "Apple M4 Pro · macOS 26.6.2 · Metal 4 · 1920×1080",
      beforeValue: {
        pt: "5,3703 ms total / 1,4421 ms terreno (F_v3, 1.054 props)",
        en: "5.3703 ms total / 1.4421 ms ground (F_v3, 1,054 props)",
      },
      beforeStatus: "REPORTED",
      afterValue: {
        pt: "3,1511 ms total / 0,5554 ms terreno (HEAD no M4 Pro; PR #100: 2,5781 ms)",
        en: "3.1511 ms total / 0.5554 ms ground (HEAD on M4 Pro; PR #100: 2.5781 ms)",
      },
      afterStatus: "VERIFIED",
      delta: {
        pt: "1,70× no HEAD (2,08× no registro do PR #100) com ~2× mais props",
        en: "1.70× at HEAD (2.08× in PR #100 record) with ~2× more props",
      },
      caveats: {
        pt: "Baseline F_v3 (5,37 ms) e melhor execução do PR #100 (2,58 ms) vêm do registro de PR; reprodução local no HEAD sob carga de estação mediu 3,15 ms (P95 3,44 ms) e clipmap_bake de 2891 ms.",
        en: "F_v3 baseline (5.37 ms) and PR #100 best run (2.58 ms) come from PR records; local HEAD reproduction under workstation load measured 3.15 ms (P95 3.44 ms) with 2891 ms startup clipmap_bake.",
      },
      sourcePrNumber: 100,
      sourcePrUrl: "https://github.com/SouzaRodrigo61/bob/pull/100",
      sourceCommitSha: "44098a70e3",
    },
    {
      id: "biome-alpine",
      metric: {
        pt: "Bioma Alpino Completo (GPU Total & Terreno)",
        en: "Full Alpine Ridge Frame (GPU Total & Ground)",
      },
      measuredStage: {
        pt: "Sombra + terreno F_v4 + Triplanar + ContactStamp + 4.998 lâminas + 465 props",
        en: "Shadow + F_v4 ground + Triplanar + ContactStamp + 4,998 blades + 465 props",
      },
      hardwareAndResolution: "Apple M4 Pro · macOS 26.6.2 · Metal 4 · 1920×1080",
      beforeValue: {
        pt: "1,6900 ms total / 0,8432 ms terreno (F_v3)",
        en: "1.6900 ms total / 0.8432 ms ground (F_v3)",
      },
      beforeStatus: "REPORTED",
      afterValue: {
        pt: "1,5562 ms total / 0,5404 ms terreno (HEAD no M4 Pro; PR #100: 1,2623 ms)",
        en: "1.5562 ms total / 0.5404 ms ground (HEAD on M4 Pro; PR #100: 1.2623 ms)",
      },
      afterStatus: "VERIFIED",
      delta: {
        pt: "1,09× no HEAD (1,34× no registro do PR #100)",
        en: "1.09× at HEAD (1.34× in PR #100 record)",
      },
      caveats: {
        pt: "Mesmo shader de Floresta sem branches por bioma (304B BiomeRecipe). Variação de +23% entre PR #100 (1,26 ms) e HEAD sob carga (1,56 ms, P95 1,88 ms).",
        en: "Same shader as Forest with zero biome branches (304B BiomeRecipe). +23% thermal/load delta between PR #100 (1.26 ms) and loaded HEAD run (1.56 ms, P95 1.88 ms).",
      },
      sourcePrNumber: 100,
      sourcePrUrl: "https://github.com/SouzaRodrigo61/bob/pull/100",
      sourceCommitSha: "44098a70e3",
    },
    {
      id: "closed-canopy-forest",
      metric: {
        pt: "Floresta Densa 286 Árvores (PR #87 — Corrigido no Plumb v0.1.0)",
        en: "Closed-Canopy 286-Tree Forest (PR #87 — Fixed in Plumb v0.1.0)",
      },
      measuredStage: {
        pt: "286 árvores (122 visíveis), 735.242 tris visíveis, 46 draw calls, 160,49 MB VRAM",
        en: "286 trees (122 visible), 735,242 visible tris, 46 draw calls, 160.49 MB VRAM",
      },
      hardwareAndResolution: "Apple M4 Pro · Metal 4 · 1920×1080",
      isRegression: false,
      beforeValue: {
        pt: "N/A (cena nova no PR #87)",
        en: "N/A (new benchmark scene in PR #87)",
      },
      beforeStatus: "REPORTED",
      afterValue: {
        pt: "5,0008 ms média (P95 5,2515 ms) no PR #87 · Compilação multi-API verde no Plumb v0.1.0",
        en: "5.0008 ms avg (P95 5.2515 ms) in PR #87 · Cross-API compile green in Plumb v0.1.0",
      },
      afterStatus: "REPORTED",
      delta: {
        pt: "Regressão 16→17 args resolvida em forest_understory.slang (CI CPU verde); tempo GPU é registro do PR #87",
        en: "16→17 arg regression fixed in forest_understory.slang (green CPU CI); GPU timing remains PR #87 record",
      },
      caveats: {
        pt: "A assinatura eval_prop_surface (17 argumentos) foi corrigida no Plumb v0.1.0 e validada para Metal, SPIR-V e HLSL no GitHub Actions (run 52810211081); o tempo GPU de 5,00 ms permanece registro histórico do PR #87.",
        en: "The 17-argument eval_prop_surface signature was fixed in Plumb v0.1.0 and verified across Metal, SPIR-V, and HLSL in GitHub Actions (run 52810211081); the 5.00 ms GPU timing remains a historical PR #87 record.",
      },
      sourcePrNumber: 87,
      sourcePrUrl: "https://github.com/SouzaRodrigo61/bob/pull/87",
      sourceCommitSha: "b565a05f2b",
    },
  ],
  curatedPrs: [
    {
      number: 5,
      mergeCommitSha: "3956e9dfa5",
      url: "https://github.com/SouzaRodrigo61/bob/pull/5",
      focus: {
        pt: "Exportação GLB/USDZ com MikkTSpace tangents, box UVs automáticos e LOD0/1/2",
        en: "GLB/USDZ export with MikkTSpace tangents, automatic box UVs, and LOD0/1/2",
      },
    },
    {
      number: 30,
      mergeCommitSha: "6742ff356e",
      url: "https://github.com/SouzaRodrigo61/bob/pull/30",
      focus: {
        pt: "Migração dos 8 kernels GPU de raytracing do BOB para Slang em fonte única (MSL + SPIR-V)",
        en: "Migration of all 8 BOB GPU raytracing kernels to single-source Slang (MSL + SPIR-V)",
      },
    },
    {
      number: 47,
      mergeCommitSha: "c39b0332f3",
      url: "https://github.com/SouzaRodrigo61/bob/pull/47",
      focus: {
        pt: "Transpilador offline Blender/MaterialX → Slang (DAG topológico + --emit-mtlx 1.38)",
        en: "Offline Blender/MaterialX-to-Slang transpiler (DAG topo sort + --emit-mtlx 1.38)",
      },
    },
    {
      number: 60,
      mergeCommitSha: "86ee9fcb98",
      url: "https://github.com/SouzaRodrigo61/bob/pull/60",
      focus: {
        pt: "Governança arquitetural declarativa via .harness/architecture.toml (arch-guard)",
        en: "Declarative architectural guardrails via .harness/architecture.toml (arch-guard)",
      },
    },
    {
      number: 80,
      mergeCommitSha: "202ee7940c",
      url: "https://github.com/SouzaRodrigo61/bob/pull/80",
      focus: {
        pt: "Compilador .mat.pipe, deform_stamp.slang (ABI 48B) e catálogo de 32→37 receitas",
        en: ".mat.pipe compiler, deform_stamp.slang (48B ABI), and 32→37 recipe catalog",
      },
    },
    {
      number: 89,
      mergeCommitSha: "d2eefd8682",
      url: "https://github.com/SouzaRodrigo61/bob/pull/89",
      focus: {
        pt: "Pipeline GPU F_v4: BRDF LUT 64×64 RG16F, GPU BC7 Mode 6 e 64-bit VisBuffer + 8×8 compute",
        en: "F_v4 GPU pipeline: 64×64 RG16F BRDF LUT, GPU BC7 Mode 6, and 64-bit VisBuffer + 8×8 compute",
      },
    },
    {
      number: 93,
      mergeCommitSha: "d1e950090f",
      url: "https://github.com/SouzaRodrigo61/bob/pull/93",
      focus: {
        pt: "Fauna procedural (T-Body estanque), rig de 23 ossos e plumagem procedural em 10 zonas",
        en: "Procedural fauna (watertight T-Body), 23-bone wing rig, and 10-zone procedural plumage",
      },
    },
    {
      number: 94,
      mergeCommitSha: "3c20196c95",
      url: "https://github.com/SouzaRodrigo61/bob/pull/94",
      focus: {
        pt: "organic_skin_pores.slang dual-mode + testes de invariantes físicos em 4 alvos de compilação",
        en: "Dual-mode organic_skin_pores.slang + 4-target compile & physical invariant test suite",
      },
    },
    {
      number: 100,
      mergeCommitSha: "44098a70e3",
      url: "https://github.com/SouzaRodrigo61/bob/pull/100",
      focus: {
        pt: "GeologyField, BiomeRecipe (304B), Triplanar Adaptativo e ground_skirt_blend",
        en: "GeologyField, BiomeRecipe (304B), Adaptive Triplanar, and ground_skirt_blend",
      },
    },
  ],
  renders: [
    {
      filename: "forest-biome-fv4.png",
      publicPath: "/images/bob/forest-biome-fv4.png",
      sha256: "34dec558bc74f765c15a3c67f97bf74c216b77251cd3c2bb1ab3c515a2279fdc",
      resolution: "1920x1080",
      sourceCommitSha: "f2533e7093d28288e549a016a86039252ee0041d",
      originatingPrNumber: 100,
      originatingPrUrl: "https://github.com/SouzaRodrigo61/bob/pull/100",
      sceneOrMaterial:
        "Procedural Forest Biome (F_v4 terrain + GeologyField + 49,771 visible GPU grass blades + 2,038 procedural props + 4,096 loose leaves)",
      reproductionCommand:
        "PYTHONDONTWRITEBYTECODE=1 python3 -B research/surface-poc/biome/biome_bench.py --biome forest --out /tmp/r01-worker-c-verify/biome-forest",
      status: "VERIFIED",
      alt: {
        pt: "Renderização em tempo real 1080p no Apple M4 Pro do bioma Floresta 100% procedural no Plumb (evoluído de Bndrwe/bob): trilha de paralelepípedos, 49.771 lâminas de grama em GPU, samambaias, trevos, cogumelos, troncos caídos e blocos de granito com sombras projetadas.",
        en: "Real-time 1080p Apple M4 Pro GPU render of the 100% procedural Forest biome PoC in Plumb (evolved from Bndrwe/bob): cobblestone trail, 49,771 GPU grass blades, ferns, clovers, mushrooms, fallen logs, and granite boulders with cast shadows.",
      },
      caption: {
        pt: "Bioma Floresta F_v4 (PoC de composição, PR hist. #100) — 100% procedural (zero PNGs/meshes em disco), reproduzido em 1920×1080 no Apple M4 Pro (3,15 ms total verificado localmente; 2,58 ms reportado no PR).",
        en: "F_v4 Forest Biome (composition PoC, historical PR #100) — 100% procedural (zero disk PNGs/meshes), reproduced at 1920×1080 on Apple M4 Pro (3.15 ms total locally verified; 2.58 ms reported in PR).",
      },
    },
    {
      filename: "alpine-biome-fv4.png",
      publicPath: "/images/bob/alpine-biome-fv4.png",
      sha256: "e021c55f4ccb3735b6a4c16d63e75078d66ca19918f94ca6e311df3f37622ffc",
      resolution: "1920x1080",
      sourceCommitSha: "f2533e7093d28288e549a016a86039252ee0041d",
      originatingPrNumber: 100,
      originatingPrUrl: "https://github.com/SouzaRodrigo61/bob/pull/100",
      sceneOrMaterial:
        "Data-Driven Alpine Ridge Biome (304B BiomeRecipe GPU ABI + GeologyField + Adaptive Triplanar cliffs + ContactStamp footprints + 4,998 grass blades + 465 props)",
      reproductionCommand:
        "PYTHONDONTWRITEBYTECODE=1 python3 -B research/surface-poc/biome/biome_bench.py --biome alpine --out /tmp/r01-worker-c-verify/biome-alpine --skip-cross-api",
      status: "VERIFIED",
      alt: {
        pt: "Renderização em tempo real 1080p do bioma Alpino guiado por dados (BiomeRecipe 304B) no Plumb (evoluído de Bndrwe/bob): trilha de cascalho com pegadas deformáveis, neve acumulada em superfícies horizontais, paredões de granito com mapeamento triplanar adaptativo e tufos alpinos.",
        en: "Real-time 1080p render of the data-driven Alpine Ridge biome PoC (304B BiomeRecipe) in Plumb (evolved from Bndrwe/bob): gravel trail with deformable footprints, snow accumulation on upward-facing surfaces, adaptive triplanar granite slopes, and dry alpine tufts.",
      },
      caption: {
        pt: "Bioma Alpino F_v4 (PoC de composição, PR hist. #100) — mesmo shader sem branches por bioma (304B BiomeRecipe), reproduzido em 1920×1080 no Apple M4 Pro (1,56 ms total verificado localmente; 1,26 ms reportado no PR).",
        en: "F_v4 Alpine Ridge Biome (composition PoC, historical PR #100) — same shader with zero biome branches (304B BiomeRecipe), reproduced at 1920×1080 on Apple M4 Pro (1.56 ms total locally verified; 1.26 ms reported in PR).",
      },
    },
    {
      filename: "geology-skirt-blend-closeup.png",
      publicPath: "/images/bob/geology-skirt-blend-closeup.png",
      sha256: "0ea113f0461f7ebe9aa6ff4bbf8395bc8ca2a43e476f6223ac12f135afb26dec",
      resolution: "1920x1080",
      sourceCommitSha: "f2533e7093d28288e549a016a86039252ee0041d",
      originatingPrNumber: 100,
      originatingPrUrl: "https://github.com/SouzaRodrigo61/bob/pull/100",
      sceneOrMaterial:
        "Close-up of ground_skirt_blend (sb_height_blend + Normal Blending + Contact AO) across boulders, fallen logs, snow ledges, and loose leaves",
      reproductionCommand:
        "PYTHONDONTWRITEBYTECODE=1 python3 -B research/surface-poc/biome/biome_bench.py --biome alpine --out /tmp/r01-worker-c-verify/biome-alpine --skip-cross-api",
      status: "VERIFIED",
      alt: {
        pt: "Close-up 1080p da junção entre rochas, troncos caídos e terreno nevado no Plumb, demonstrando ground_skirt_blend com fusão por altura, normal blending e oclusão de contato.",
        en: "1080p close-up of boulders, fallen logs, and snowy terrain junctions in Plumb, demonstrating ground_skirt_blend with height-based blending, normal blending, and contact AO.",
      },
      caption: {
        pt: "Close-up de ground_skirt_blend (PR #100) — transição física entre rochas/troncos procedurais e terreno com height-blend e Contact AO.",
        en: "ground_skirt_blend close-up (PR #100) — physical seam transition between procedural rocks/logs and terrain using height-blend and Contact AO.",
      },
    },
    {
      filename: "fv35-vs-fv4-cobblestone-parity.png",
      publicPath: "/images/bob/fv35-vs-fv4-cobblestone-parity.png",
      sha256: "4ba30c646b47918608f685b626e4fb0e59a62e0f8475d6980d932fe20b2ce00e6",
      resolution: "1920x1080",
      sourceCommitSha: "f2533e7093d28288e549a016a86039252ee0041d",
      originatingPrNumber: 89,
      originatingPrUrl: "https://github.com/SouzaRodrigo61/bob/pull/89",
      sceneOrMaterial:
        "Side-by-side Cobblestone F_v3.5 (42.67 MB uncompressed) vs F_v4 (10.67 MB BC7 Mode 6 + 8 KB RG16F BRDF LUT + 8×8 compute tile shading) at 2m Near camera",
      reproductionCommand:
        "PYTHONDONTWRITEBYTECODE=1 python3 -B research/surface-poc/tests/test_fv4_hardware_perf.py",
      status: "VERIFIED",
      alt: {
        pt: "Comparação lado a lado em 1080p de paralelepípedos procedurais: F_v3.5 à esquerda (42,67 MB VRAM) contra F_v4 à direita (10,67 MB BC7 + BRDF LUT 8 KB + tile compute 8×8), mantendo PSNR de 37,61 dB.",
        en: "1080p side-by-side comparison of procedural cobblestone: F_v3.5 on the left (42.67 MB VRAM) versus F_v4 on the right (10.67 MB BC7 + 8 KB BRDF LUT + 8×8 compute tile shading), maintaining 37.61 dB PSNR.",
      },
      caption: {
        pt: "Paridade visual F_v3.5 vs F_v4 (PR #89) — compressão BC7 em GPU (-75% VRAM) e compute tile shading (0,213 ms verificado em 1080p) com PSNR 37,61 dB.",
        en: "F_v3.5 vs F_v4 Visual Parity (PR #89) — GPU BC7 compression (-75% VRAM) and compute tile shading (0.213 ms verified @ 1080p) at 37.61 dB PSNR.",
      },
    },
    {
      filename: "material-roof-shingles-arena.png",
      publicPath: "/images/bob/material-roof-shingles-arena.png",
      sha256: "2df4a4298a708cf2d3cbaa9a9d4ddd8d2a441474fafa9fbef1b297c6a50a1fd8",
      resolution: "1920x1080",
      sourceCommitSha: "f2533e7093d28288e549a016a86039252ee0041d",
      originatingPrNumber: 97,
      originatingPrUrl: "https://github.com/SouzaRodrigo61/bob/pull/97",
      sceneOrMaterial:
        "Procedural Architectural Terracotta Shingles (roof_shingles_thatch.slang) in 4-primitive Material Arena",
      reproductionCommand:
        "PYTHONDONTWRITEBYTECODE=1 python3 -B research/surface-poc/mat_bench.py --slang research/surface-poc/materials/roof_shingles_thatch.slang --entry rs_eval_terracotta_shingles --out /tmp/r01-worker-c-verify/roof --skip-vps",
      status: "VERIFIED",
      alt: {
        pt: "Material procedural de telhas de terracota envelhecidas (roof_shingles_thatch.slang) renderizado em 1080p na Material Arena em Metal sobre esfera, cubo chanfrado, parede e plano inclinado.",
        en: "Procedural weathered terracotta roof shingles material (roof_shingles_thatch.slang) rendered at 1080p in the Metal Material Arena across a sphere, beveled cube, wall, and angled plane.",
      },
      caption: {
        pt: "Material Arena — telhas de terracota 100% procedurais em Slang (PR #97), bake 2048px em 98 ms e render 1080p em 1,26 ms no Apple M4 Pro.",
        en: "Material Arena — 100% procedural Slang terracotta shingles (PR #97), 2048px bake in 98 ms and 1080p render in 1.26 ms on Apple M4 Pro.",
      },
    },
    {
      filename: "material-crystal-ice-arena.png",
      publicPath: "/images/bob/material-crystal-ice-arena.png",
      sha256: "ed1db83981d7d29bb260b795e46ab0f73a1b758322f4347f61129a8ad06d2e5c",
      resolution: "1920x1080",
      sourceCommitSha: "f2533e7093d28288e549a016a86039252ee0041d",
      originatingPrNumber: 98,
      originatingPrUrl: "https://github.com/SouzaRodrigo61/bob/pull/98",
      sceneOrMaterial:
        "Procedural Glacial Crystal Ice Fracture (crystal_ice_fracture.slang) in 4-primitive Material Arena",
      reproductionCommand:
        "PYTHONDONTWRITEBYTECODE=1 python3 -B research/surface-poc/mat_bench.py --slang research/surface-poc/materials/crystal_ice_fracture.slang --entry evalCrystalIceFracture --out /tmp/r01-worker-c-verify/ice --skip-vps",
      status: "VERIFIED",
      alt: {
        pt: "Material procedural de gelo cristalino com fraturas internas e bolhas presas (crystal_ice_fracture.slang) renderizado em 1080p na Material Arena em Metal.",
        en: "Procedural glacial crystal ice material with internal fractures and trapped bubbles (crystal_ice_fracture.slang) rendered at 1080p in the Metal Material Arena.",
      },
      caption: {
        pt: "Material Arena — gelo glacial procedural em Slang com fraturas internas e bolhas (PR #98), bake 2048px em 211 ms e render 1080p em 1,51 ms no Apple M4 Pro.",
        en: "Material Arena — procedural Slang glacial ice with internal fractures and bubbles (PR #98), 2048px bake in 211 ms and 1080p render in 1.51 ms on Apple M4 Pro.",
      },
    },
  ],
};

export const CANONICAL_PROFILE: CanonicalProfile = {
  auditedAt: "2026-12-30",
  siteUrl: SITE_URL,
  identity: {
    fullName: "Rodrigo Santos de Souza",
    displayName: "Rodrigo Souza",
    handle: "SouzaRodrigo61",
    email: "souza.rodrigo61@gmail.com",
    location: {
      city: "Brasília",
      region: "DF",
      country: { pt: "Brasil", en: "Brazil" },
      timezone: "America/Sao_Paulo",
      display: { pt: "Brasília, DF, Brasil", en: "Brasília, DF, Brazil" },
    },
    availability: {
      pt: "Disponível para conversas sobre oportunidades em engenharia full-stack, backend e mobile, e consultoria técnica pontual sob consulta.",
      en: "Open to conversations on full-stack, backend, and mobile engineering roles and selective technical advisory upon inquiry.",
    },
    careerStart: "2016-06",
    totalYearsLabel: "10+",
  },
  publicLinks: {
    website: {
      id: "website",
      label: { pt: "Portfólio", en: "Portfolio" },
      url: SITE_URL,
      verifiedAt: "2026-12-30",
      status: "VERIFIED",
    },
    github: {
      id: "github",
      label: { pt: "GitHub", en: "GitHub" },
      url: "https://github.com/SouzaRodrigo61",
      verifiedAt: "2026-12-30",
      status: "VERIFIED",
    },
    linkedin: {
      id: "linkedin",
      label: { pt: "LinkedIn", en: "LinkedIn" },
      url: "https://www.linkedin.com/in/souzarodrigo61",
      verifiedAt: "2026-12-30",
      status: "COMMERCIAL_RECORD",
    },
    kernos: {
      id: "kernos",
      label: { pt: "Kernos (Produto)", en: "Kernos (Product)" },
      url: "https://kernos.com.br",
      verifiedAt: "2026-12-30",
      status: "VERIFIED",
    },
  },
  positioning: {
    primaryHeadline: {
      pt: "Engenheiro de Software Sênior — Sistemas Full-Stack, Backend & Mobile",
      en: "Senior Software Engineer — Full-Stack, Backend & Mobile Systems",
    },
    shortRole: {
      pt: "Senior Software Engineer · Full-Stack · Backend · Sistemas Mobile",
      en: "Senior Software Engineer · Full-Stack · Backend · Mobile Systems",
    },
    heroSubtitle: {
      pt: "10+ anos entregando aplicativos móveis, modernizações bancárias e sistemas de missão crítica para Caixa, Banco do Brasil, PagSeguro, Natura e fintechs — combinando mobile nativo e multiplataforma, backends distribuídos, produtos próprios em Rust/PostgreSQL e engenharia orientada a especificações e testes.",
      en: "10+ years shipping mobile apps, banking modernizations, and mission-critical systems for Caixa, Banco do Brasil, PagSeguro, Natura, and fintechs — spanning native and cross-platform mobile, enterprise backends, own Rust/PostgreSQL products, and spec-driven, test-verified engineering.",
    },
    summary: {
      pt: "Engenheiro de software sênior em Brasília com 10+ anos de carreira entregando sistemas de missão crítica em bancos, fintechs e produtos próprios. Atuação comercial consolidada em iOS nativo (Swift/UIKit/Combine), Flutter (BLoC), React Native (SDKs B2B2C e Native Modules), modernização backend Java (Quarkus/Spring Batch) e Node.js, além de atuação recente em .NET Core e Next.js. Em produtos próprios, startup encerrada e open source, constrói sistemas em Rust (Axum, CLI, Rhai) e pipelines procedurais em GPU com Slang e Apple Metal.",
      en: "Senior software engineer based in Brasília with 10+ years of experience shipping mission-critical systems across banks, fintechs, and own products. Commercial track record across native iOS (Swift/UIKit/Combine), Flutter (BLoC), React Native (B2B2C SDKs and Native Modules), enterprise backend modernization in Java (Quarkus/Spring Batch) and Node.js, plus recent .NET Core and Next.js work. Across own products, a wound-down startup, and open source, builds Rust systems (Axum, CLI, Rhai) and GPU procedural pipelines in Slang and Apple Metal.",
    },
    secondarySpecializations: [
      {
        id: "mobile-sdks",
        title: {
          pt: "Arquitetura Mobile & SDKs B2B2C",
          en: "Mobile Architecture & B2B2C SDKs",
        },
        summary: {
          pt: "iOS nativo (Swift, UIKit, Combine, Core Data, VoiceOver, Apple Wallet), Flutter (BLoC) e React Native com pontes nativas e distribuição white-label.",
          en: "Native iOS (Swift, UIKit, Combine, Core Data, VoiceOver, Apple Wallet), Flutter (BLoC), and React Native with native bridges and white-label SDK distribution.",
        },
      },
      {
        id: "backend-modernization",
        title: {
          pt: "Backends, Modernização & Multi-Tenancy",
          en: "Backends, Modernization & Multi-Tenancy",
        },
        summary: {
          pt: "Migração gradual de mainframes bancários (COBOL → Java Quarkus/Spring Batch/K8s), APIs Node.js/.NET Core e backends Rust + PostgreSQL multi-tenant em produtos próprios.",
          en: "Incremental banking mainframe modernization (COBOL → Java Quarkus/Spring Batch/K8s), Node.js/.NET Core services, and multi-tenant Rust + PostgreSQL backends in own products.",
        },
      },
      {
        id: "ai-systems-gpu",
        title: {
          pt: "Engenharia Orientada a Especificações & Open Source",
          en: "Spec-Driven Engineering & Open-Source Tooling",
        },
        summary: {
          pt: "Ferramentas de automação e agentes sob especificação e testes, criador do codemode-cli (Rust + Rhai, CI verde) e autor do Plumb v0.1.0 (motor procedural GPU/Slang MIT evoluído de Bndrwe/bob, CI CPU verde).",
          en: "Test-verified agentic tooling governed by specs and automated checks, creator of codemode-cli (Rust + Rhai, passing CI), and author of Plumb v0.1.0 (standalone MIT procedural GPU/Slang engine evolved from Bndrwe/bob, green CPU CI).",
        },
      },
    ],
    tenureBoundariesNote: {
      pt: "10+ anos referem-se à carreira total em engenharia de software (desde 06/2016): ~4,75 anos comerciais em Java/mainframe (2016–2021), ~4,75 anos comerciais em iOS nativo (2021–2025), Flutter/RN comerciais e ~3 anos em Rust via startup, produto próprio, voluntariado e open source.",
      en: "10+ years refers to total software engineering career (since 06/2016): ~4.75 commercial years in Java/mainframe (2016–2021), ~4.75 commercial years in native iOS (2021–2025), commercial Flutter/RN, and ~3 years in Rust across startup, own product, volunteer work, and open source.",
    },
  },
  heroHighlights: [
    {
      id: "career-tenure",
      value: { pt: "10+ anos", en: "10+ years" },
      label: { pt: "Engenharia de Software", en: "Software Engineering" },
      detail: {
        pt: "Caixa, Banco do Brasil, PagSeguro, Natura e fintechs desde 06/2016",
        en: "Caixa, Banco do Brasil, PagSeguro, Natura, and fintechs since 06/2016",
      },
      status: "COMMERCIAL_RECORD",
    },
    {
      id: "mobile-sdks",
      value: { pt: "Mobile & SDKs", en: "Mobile & SDKs" },
      label: {
        pt: "iOS · Flutter · React Native",
        en: "iOS · Flutter · React Native",
      },
      detail: {
        pt: "~5,75 anos mobile comercial · Apps nacionais & SDK white-label B2B2C",
        en: "~5.75 yrs commercial mobile · National apps & B2B2C white-label SDK",
      },
      status: "COMMERCIAL_RECORD",
    },
    {
      id: "backend-products",
      value: { pt: "Backend & Produtos", en: "Backend & Products" },
      label: {
        pt: "Java · Node.js · .NET · Rust",
        en: "Java · Node.js · .NET · Rust",
      },
      detail: {
        pt: "~4,75 anos backend bancário · PostgreSQL multi-tenant (Kernos no ar)",
        en: "~4.75 yrs banking backend · Multi-tenant PostgreSQL (Kernos live)",
      },
      status: "COMMERCIAL_RECORD",
    },
    {
      id: "oss-tooling",
      value: { pt: "Open Source & CLI", en: "Open Source & CLI" },
      label: {
        pt: "SwiftDataTCA · codemode-cli",
        en: "SwiftDataTCA · codemode-cli",
      },
      detail: {
        pt: "SwiftDataTCA 87 ★ / 12 forks · MIT Rust + Rhai com 9 suítes CI verde",
        en: "SwiftDataTCA 87 ★ / 12 forks · MIT Rust + Rhai with 9 green CI suites",
      },
      status: "VERIFIED",
    },
  ],
  impactEvidence: [
    {
      id: "regulated-enterprise",
      label: { pt: "Mobile em Escala Nacional", en: "National-Scale Mobile" },
      headline: {
        pt: "Loterias Caixa iOS, PagSeguro FGTS & Natura Híbrido",
        en: "Loterias Caixa iOS, PagSeguro FGTS & Hybrid Natura",
      },
      description: {
        pt: "Evolução do aplicativo oficial Loterias Caixa em iOS (Swift/UIKit/Combine, MVVM, Core Data, VoiceOver, Apple Wallet), fluxos de FGTS no PagSeguro (Swift + Flutter Method Channel) e arquitetura híbrida iOS/React Native na Natura.",
        en: "Evolved the official Loterias Caixa iOS app (Swift/UIKit/Combine, MVVM, Core Data, VoiceOver, Apple Wallet), built PagSeguro FGTS flows (Swift + Flutter Method Channel), and delivered hybrid iOS/React Native at Natura.",
      },
      evidenceSource: {
        pt: "Carreira comercial mobile (2021–2025)",
        en: "Documented commercial mobile career (2021–2025)",
      },
      status: "COMMERCIAL_RECORD",
      relatedSlug: "loterias-caixa-ios",
    },
    {
      id: "fintech-mobile-sdk",
      label: { pt: "Fintech & SDK B2B2C", en: "Fintech & B2B2C SDK" },
      headline: {
        pt: "Funil de Crédito Consignado, BLoC + SDK Dual-Stack",
        en: "Payroll-Loan Credit Funnel, BLoC & Dual-Stack SDK",
      },
      description: {
        pt: "Construção do funil CLT em Flutter (simulação, biometria antifraude, OTP, assinatura e retomada de jornada), consolidação de Home com BLoC + restartable(), SDK white-label em React Native e Flutter com observabilidade Datadog, Maestro E2E e contribuições em .NET Core e Next.js.",
        en: "Built the CLT credit funnel in Flutter (simulation, anti-fraud biometrics, OTP, e-signature, and journey resumption), unified Home orchestration with BLoC + restartable(), delivered a B2B2C white-label SDK in React Native and Flutter with Datadog observability, Maestro E2E, and .NET Core / Next.js contributions.",
      },
      evidenceSource: {
        pt: "Atuação comercial atual (02/2026 – presente · NDA)",
        en: "Current commercial role (02/2026 – present · NDA)",
      },
      status: "COMMERCIAL_RECORD",
      relatedSlug: "fintech-credito-consignado",
    },
    {
      id: "banking-backend-modernization",
      label: { pt: "Backend & Modernização Bancária", en: "Backend & Banking Modernization" },
      headline: {
        pt: "Banco do Brasil: COBOL → Java Quarkus, Spring Batch & K8s",
        en: "Banco do Brasil: COBOL → Java Quarkus, Spring Batch & K8s",
      },
      description: {
        pt: "Migração híbrida de validação de taxas de intercâmbio (Visa, Mastercard e Elo) de mainframe COBOL para microsserviços Java Quarkus, rotinas Spring Batch e frontend Angular 8 em Docker/Kubernetes/Rancher, além de projetos blockchain (Hyperledger Fabric) e sustentação na Polícia Federal.",
        en: "Hybrid migration of card-network interchange validation (Visa, Mastercard, Elo) from COBOL mainframe to Java Quarkus microservices, Spring Batch jobs, and Angular 8 on Docker/Kubernetes/Rancher, plus Hyperledger Fabric blockchain and Federal Police systems.",
      },
      evidenceSource: {
        pt: "Carreira comercial backend (2016–2021)",
        en: "Documented commercial backend career (2016–2021)",
      },
      status: "COMMERCIAL_RECORD",
      relatedSlug: "banco-do-brasil-modernizacao",
    },
    {
      id: "products-and-oss",
      label: { pt: "Produtos & Open Source", en: "Products & Open Source" },
      headline: {
        pt: "Kernos no Ar, codemode-cli em Rust & SwiftDataTCA",
        en: "Live Kernos Product, Rust codemode-cli & SwiftDataTCA",
      },
      description: {
        pt: "Produto próprio Kernos (kernos.com.br e /wms) com PostgreSQL multi-tenant e testes negativos de isolamento; binário MIT original codemode-cli (Rust + Rhai, CI verde no GitHub Actions, 9 suítes de integração); e SwiftDataTCA com 87 estrelas e 12 forks.",
        en: "Own live product Kernos (kernos.com.br & /wms) backed by integration-tested multi-tenant PostgreSQL isolation; original MIT Rust + Rhai binary codemode-cli (green GitHub Actions CI, 9 integration test suites); and SwiftDataTCA with 87 stars and 12 forks.",
      },
      evidenceSource: {
        pt: "GitHub API & HTTPS conferidos em 30/12/2026",
        en: "GitHub API & HTTPS checked 2026-12-30",
      },
      status: "VERIFIED",
      relatedSlug: "codemode-cli",
    },
  ],
  experiences: [
    {
      id: "fintech-credito-consignado",
      company: {
        pt: "Fintech de Crédito Consignado (NDA)",
        en: "Payroll-Loan Fintech (NDA)",
      },
      client: {
        pt: "Produto próprio (B2C + SDK B2B2C)",
        en: "Own product (B2C + B2B2C SDK)",
      },
      role: {
        pt: "Desenvolvedor Full-Stack Mobile",
        en: "Full-Stack Mobile Developer",
      },
      periodStart: "2026-02",
      periodEnd: null,
      isCurrent: true,
      periodDisplay: { pt: "02/2026 – presente", en: "02/2026 – present" },
      nature: "commercial",
      status: "COMMERCIAL_RECORD",
      problem: {
        pt: "Construir funil digital de crédito consignado CLT com verificação antifraude, retomada resiliente de jornada, eliminação de condições de corrida na Home e distribuição B2B2C via SDK white-label sem desestabilizar apps parceiros.",
        en: "Build an end-to-end digital CLT payroll-loan funnel with anti-fraud verification, resilient journey resumption, race-condition-free Home orchestration, and B2B2C white-label SDK distribution without destabilizing host apps.",
      },
      responsibility: {
        pt: "Desenvolvimento do funil CLT em Flutter, consolidação da orquestração da Home em BLoC + restartable(), engenharia de SDK white-label B2B2C em React Native e Flutter, observabilidade Datadog, testes unitários/Maestro e2e e contribuições em .NET Core e Next.js.",
        en: "Built the Flutter CLT credit funnel from scratch, unified Home orchestration with BLoC + restartable(), engineered the B2B2C white-label SDK across React Native and Flutter, implemented Datadog observability and unit/Maestro e2e tests, and contributed to .NET Core and Next.js.",
      },
      approach: {
        pt: "Máquina de estados determinística na Home com cancelamento de eventos concorrentes, isolamento de falhas e feature flags remotas no SDK parceiro, instrumentação contínua com Datadog RUM/Logs e integração ponta a ponta com backend e deep links universais.",
        en: "Deterministic Home state machine cancelling concurrent polling events, host-app fault isolation and remote feature flags inside the partner SDK, continuous Datadog RUM/Logs telemetry, and end-to-end integration with backend services and universal deep links.",
      },
      architecturalDecisions: [
        {
          pt: "Consolidou múltiplos pollers e cubits em arquitetura única BLoC + restartable() para eliminar condições de corrida, telas brancas e polling duplicado.",
          en: "Consolidated multiple pollers and cubits into a single BLoC + restartable() architecture to eliminate race conditions, blank screens, and duplicate polling.",
        },
        {
          pt: "Entregou o SDK white-label B2B2C com paridade nas stacks React Native e Flutter, publicação automatizada, proteção de dados sensíveis ponta a ponta e controle remoto por OpenFeature.",
          en: "Delivered the B2B2C white-label SDK across both React Native and Flutter with automated publishing, end-to-end sensitive-data protection, and remote OpenFeature controls.",
        },
        {
          pt: "Atuou além da camada mobile contribuindo no microsserviço .NET Core de elegibilidade de crédito e no roteamento de Android App Links / iOS Universal Links no webapp Next.js.",
          en: "Worked across stack boundaries by contributing to the .NET Core credit-eligibility microservice and Android App Links / iOS Universal Links routing in Next.js.",
        },
      ],
      result: {
        pt: "Funil CLT entregue em produção, eliminação das falhas de concorrência na Home, SDK white-label disponível em React Native e Flutter com telemetria Datadog e suíte unitária/e2e em módulos críticos.",
        en: "Shipped the CLT credit funnel, eliminated Home concurrency defects, delivered the B2B2C white-label SDK in both React Native and Flutter with Datadog telemetry, and established unit/e2e tests on critical modules.",
      },
      evidenceVerification: {
        pt: "Atuação comercial sob NDA; nome do empregador e métricas privadas de parceiros permanecem anonimizados.",
        en: "Commercial role under NDA; employer naming and private partner metrics remain anonymized.",
      },
      bullets: [
        {
          pt: "Construiu do zero o funil de crédito consignado CLT no app principal em Flutter: simulação, biometria/documentoscopia antifraude, OTP, assinatura eletrônica e desembolso, com retomada de jornada interrompida.",
          en: "Built the CLT payroll-loan credit funnel from scratch in the main Flutter app: simulation, anti-fraud biometrics/document verification, OTP, e-signature, and disbursement with interrupted-journey resumption.",
        },
        {
          pt: "Consolidou a orquestração da Home (múltiplos pollers e cubits) em arquitetura única com BLoC + restartable(), eliminando condições de corrida e falhas de produção (tela branca e polling concorrente).",
          en: "Consolidated home-screen orchestration (multiple pollers and cubits) into a single BLoC + restartable() architecture, eliminating race conditions and production defects (blank screen and concurrent polling).",
        },
        {
          pt: "Desenvolveu SDK white-label B2B2C para parceiros em React Native e Flutter, com publicação automatizada, proteção de dados sensíveis ponta a ponta, isolamento de falhas e controle remoto de fluxos por feature flags.",
          en: "Developed a B2B2C white-label partner SDK in React Native and Flutter with automated package publishing, end-to-end sensitive-data protection, host-app fault isolation, and remote feature-flag controls.",
        },
        {
          pt: "Implementou observabilidade com Datadog (RUM + Logs) em Flutter e React Native, além de suíte de testes unitários em módulos críticos (telemetria, cache, feature flags) e testes e2e com Maestro.",
          en: "Implemented observability with Datadog (RUM + Logs) across Flutter and React Native, alongside focused unit tests across critical modules (telemetry, cache, feature flags) and Maestro e2e tests.",
        },
        {
          pt: "Contribuiu no microsserviço .NET Core de elegibilidade/decisão de crédito por parceiro e no roteamento de deep links universais (Android App Links e iOS Universal Links) no webapp Next.js.",
          en: "Contributed to the .NET Core credit-eligibility microservice and universal deep linking (Android App Links and iOS Universal Links) in the Next.js web app.",
        },
      ],
      technologies: {
        commercialPrimary: [
          "Flutter",
          "Dart",
          "BLoC",
          "React Native",
          "TypeScript",
          "Datadog (RUM/Logs)",
          "OpenFeature",
          "Maestro e2e",
          "GitHub Actions",
        ],
        commercialSecondary: [".NET Core", "Next.js"],
      },
      relatedCaseStudySlug: "fintech-credito-consignado",
    },
    {
      id: "qintess-loterias-caixa",
      company: { pt: "Qintess", en: "Qintess" },
      client: {
        pt: "Caixa Econômica Federal — Loterias Caixa",
        en: "Caixa Econômica Federal — Loterias Caixa",
      },
      role: { pt: "iOS Developer", en: "iOS Developer" },
      periodStart: "2022-10",
      periodEnd: "2025-12",
      isCurrent: false,
      periodDisplay: { pt: "10/2022 – 12/2025", en: "10/2022 – 12/2025" },
      nature: "commercial",
      status: "COMMERCIAL_RECORD",
      problem: {
        pt: "Manter e evoluir o aplicativo oficial iOS das Loterias Caixa (usado por milhões de brasileiros) sobre uma base legada em UIKit Storyboard/XIB e MVC, introduzindo novas funcionalidades reativas, acessibilidade e conformidade contínua com a App Store.",
        en: "Maintain and evolve Brazil's official Loterias Caixa iOS app (used by millions nationwide) on a legacy UIKit Storyboard/XIB and MVC codebase while shipping reactive features, accessibility, and ongoing App Store compliance.",
      },
      responsibility: {
        pt: "Manutenção da base legada Swift/UIKit MVC, construção das features Apostas Favoritas e Marketplace em MVVM + Combine + Diffable Data Sources + Core Data, sincronização de horário com servidor, VoiceOver, Apple Wallet e releases via Xcode Archive em time de 4 devs iOS.",
        en: "Maintained the legacy Swift/UIKit MVC base, built Favorite Bets and Marketplace in MVVM + Combine + Diffable Data Sources + Core Data, implemented server-time sync, VoiceOver, Apple Wallet, and coordinated Git Flow & Xcode Archive releases in a 4-dev iOS team.",
      },
      approach: {
        pt: "Modernização incremental sem reescrita arriscada: preservou estabilidade do núcleo UIKit/MVC legado enquanto estruturou módulos novos com MVVM, bindings reativos em Combine, Diffable Data Sources e persistência Core Data.",
        en: "Incremental modernization without risky rewrites: kept the legacy UIKit/MVC foundation stable while building new modules with MVVM, reactive Combine bindings, Diffable Data Sources, and Core Data persistence.",
      },
      architecturalDecisions: [
        {
          pt: "Separou fronteira clara entre base legada (UIKit Storyboard/XIB + MVC em Swift 5.5+ evoluindo até Swift 6) e novas features (MVVM + Combine + UICollectionView Diffable Data Sources + Core Data).",
          en: "Maintained a clean boundary between legacy core screens (UIKit Storyboard/XIB + MVC in Swift 5.5+ toward Swift 6) and new features (MVVM + Combine + UICollectionView Diffable Data Sources + Core Data).",
        },
        {
          pt: "Implementou sincronização centralizada de horário com servidor para janelas de apostas e ciclo de vida do app.",
          en: "Implemented centralized server-time synchronization for betting cutoffs and app lifecycle handling.",
        },
        {
          pt: "Priorizou conformidade de plataforma com acessibilidade VoiceOver, integração nativa com Apple Wallet e adequação contínua às diretrizes de privacidade da App Store.",
          en: "Prioritized platform compliance with VoiceOver accessibility, native Apple Wallet integration, and continuous App Store privacy/review updates.",
        },
      ],
      result: {
        pt: "Mais de 3 anos de entregas contínuas no app oficial iOS das Loterias Caixa, com Apostas Favoritas e Marketplace publicados e compatibilidade mantida ao longo das evoluções de iOS/Xcode.",
        en: "Over 3 years of continuous releases on the official Loterias Caixa iOS app, shipping Favorite Bets and Marketplace while sustaining compatibility across iOS and Xcode upgrades.",
      },
      evidenceVerification: {
        pt: "App oficial Loterias Caixa público na App Store; capturas das features Marketplace e sincronização de calendário apresentadas no estudo de caso.",
        en: "Official Loterias Caixa app is public on the App Store; Marketplace and calendar synchronization captures are presented in the case study.",
      },
      bullets: [
        {
          pt: "Atuou por mais de 3 anos no aplicativo oficial iOS das Loterias Caixa, usado por milhões de usuários em todo o Brasil, evoluindo estabilidade e compatibilidade de versões iOS/Xcode.",
          en: "Worked for 3+ years on the official Loterias Caixa iOS app, used by millions nationwide, evolving stability and iOS/Xcode compatibility.",
        },
        {
          pt: "Manteve a base existente em UIKit (Storyboard/XIB) e MVC com Swift 5.5+ (evoluindo até Swift 6), e estruturou novas funcionalidades — Apostas Favoritas e Marketplace de bolões e combos — em MVVM + Combine, UICollectionView Diffable Data Sources e Core Data.",
          en: "Maintained the existing UIKit (Storyboard/XIB) and MVC codebase in Swift 5.5+ (evolving toward Swift 6), and built new features — Favorite Bets and Marketplace — using MVVM + Combine, UICollectionView Diffable Data Sources, and Core Data.",
        },
        {
          pt: "Implementou recursos de acessibilidade com VoiceOver, integração nativa com Apple Wallet e adequações contínuas às diretrizes de privacidade e revisão da App Store.",
          en: "Implemented VoiceOver accessibility, native Apple Wallet integration, and ongoing compliance with App Store privacy and review guidelines.",
        },
        {
          pt: "Coordenou entregas em Git Flow em time de 4 desenvolvedores iOS, gerenciando builds e releases via Xcode Archive e sincronização centralizada de horário com servidor.",
          en: "Coordinated Git Flow deliveries in a 4-developer iOS team, managing builds and releases via Xcode Archive plus centralized server-time synchronization.",
        },
      ],
      technologies: {
        commercialPrimary: [
          "Swift 5.5+ / Swift 6",
          "UIKit (Storyboard/XIB)",
          "MVC (base legada)",
          "MVVM (novas features)",
          "Combine",
          "Diffable Data Sources",
          "Core Data",
          "VoiceOver",
          "Apple Wallet",
          "Xcode",
          "Git Flow",
        ],
        commercialSecondary: [],
      },
      relatedCaseStudySlug: "loterias-caixa-ios",
    },
    {
      id: "invillia-pagseguro",
      company: { pt: "Invillia", en: "Invillia" },
      client: { pt: "PagSeguro", en: "PagSeguro" },
      role: { pt: "iOS Developer", en: "iOS Developer" },
      periodStart: "2021-12",
      periodEnd: "2022-09",
      isCurrent: false,
      periodDisplay: { pt: "12/2021 – 09/2022", en: "12/2021 – 09/2022" },
      nature: "commercial",
      status: "COMMERCIAL_RECORD",
      problem: {
        pt: "Entregar fluxos de saque-aniversário do FGTS no ecossistema mobile do PagSeguro conectando telas nativas iOS a módulos Flutter sob rollouts seguros.",
        en: "Deliver FGTS anniversary-withdrawal flows inside the PagSeguro mobile ecosystem bridging native iOS UI with Flutter modules under controlled rollouts.",
      },
      responsibility: {
        pt: "Desenvolvimento nativo iOS (Swift 5.4, XIB em transição para ViewCode e SwiftUI), ponte Flutter Method Channel no lado iOS, controle por feature toggles e pipeline CI/CD no Bitrise.",
        en: "Native iOS engineering (Swift 5.4, XIB transitioning to ViewCode and SwiftUI), iOS-side Flutter Method Channel bridge, feature toggles, and Bitrise CI/CD pipeline maintenance.",
      },
      approach: {
        pt: "Integração bidirecional segura entre camada nativa iOS e módulos Flutter, adotando feature flags para liberação gradual e automação de build no Bitrise.",
        en: "Safe bidirectional bridging between native iOS and Flutter modules with feature flags for gradual rollouts and Bitrise CI/CD build automation.",
      },
      architecturalDecisions: [
        {
          pt: "Construiu a camada iOS do Flutter Method Channel para interoperabilidade entre código nativo Swift e fluxos multiplataforma.",
          en: "Implemented the iOS side of Flutter Method Channel to interoperate cleanly between native Swift and cross-platform modules.",
        },
        {
          pt: "Conduziu transição gradual de interfaces XIB para ViewCode e SwiftUI sem quebrar o ritmo de entrega do produto.",
          en: "Transitioned screens incrementally from XIB to ViewCode and SwiftUI without disrupting release cadence.",
        },
      ],
      result: {
        pt: "Entregas da jornada de saque-aniversário FGTS em produção com liberação controlada por feature toggles e pipeline Bitrise automatizado.",
        en: "Delivered FGTS anniversary-withdrawal journeys in production with feature-toggle rollouts and automated Bitrise CI/CD.",
      },
      evidenceVerification: {
        pt: "Histórico comercial documentado em trajetória profissional e referências técnicas.",
        en: "Documented commercial career history and technical references.",
      },
      bullets: [
        {
          pt: "Desenvolveu a plataforma de saque-aniversário do FGTS no ecossistema PagSeguro em Swift 5.4 (XIB em transição para ViewCode e SwiftUI) com integração a módulos Flutter via Method Channel na camada iOS, feature toggles e CI/CD no Bitrise.",
          en: "Developed the FGTS anniversary-withdrawal platform in the PagSeguro ecosystem using Swift 5.4 (XIB transitioning to ViewCode and SwiftUI) with iOS-side Flutter Method Channel integration, feature toggles, and Bitrise CI/CD.",
        },
      ],
      technologies: {
        commercialPrimary: [
          "Swift 5.4",
          "UIKit (XIB/ViewCode)",
          "SwiftUI",
          "Flutter Method Channel (iOS)",
          "Bitrise CI/CD",
          "Feature Toggles",
        ],
        commercialSecondary: [],
      },
      relatedCaseStudySlug: "pagseguro-fgts",
    },
    {
      id: "vizir-natura",
      company: { pt: "Vizir", en: "Vizir" },
      client: {
        pt: "Natura & Co (Natura Pay & Natura FVN)",
        en: "Natura & Co (Natura Pay & Natura FVN)",
      },
      role: { pt: "Mobile Developer", en: "Mobile Developer" },
      periodStart: "2021-04",
      periodEnd: "2021-12",
      isCurrent: false,
      periodDisplay: { pt: "04/2021 – 12/2021", en: "04/2021 – 12/2021" },
      nature: "commercial",
      status: "COMMERCIAL_RECORD",
      problem: {
        pt: "Integrar telas nativas iOS a novos módulos React Native nos aplicativos Natura Pay e Natura FVN, conectados a serviços Node.js na AWS.",
        en: "Integrate native iOS screens with newer React Native modules across Natura Pay and Natura FVN backed by AWS Node.js services.",
      },
      responsibility: {
        pt: "Telas nativas iOS em Swift/ViewCode, pontes React Native via iOS Native Modules, contribuições em backend Node.js/TypeScript na AWS, investigação de logs no Elasticsearch/Kibana e CI no GitHub Actions.",
        en: "Built native iOS ViewCode screens, React Native bridges via iOS Native Modules, contributed to AWS Node.js/TypeScript backend services, queried Elasticsearch/Kibana logs, and maintained GitHub Actions CI.",
      },
      approach: {
        pt: "Arquitetura híbrida pragmática expondo capacidades nativas iOS ao runtime React Native e utilizando telemetria centralizada em Elasticsearch/Kibana para diagnóstico ponta a ponta.",
        en: "Pragmatic hybrid architecture exposing native iOS capabilities to React Native while using centralized Elasticsearch/Kibana logging for end-to-end diagnostics.",
      },
      architecturalDecisions: [
        {
          pt: "Encapsulou integrações nativas via iOS Native Modules para compartilhar capacidades entre fluxos Swift/ViewCode e telas React Native.",
          en: "Encapsulated native bridges via iOS Native Modules to share capabilities cleanly between Swift/ViewCode and React Native screens.",
        },
        {
          pt: "Atuou no backend Node.js/TypeScript na AWS e em consultas Elasticsearch/Kibana para rastrear falhas de ponta a ponta.",
          en: "Contributed to the AWS Node.js/TypeScript backend and Elasticsearch/Kibana log queries for end-to-end troubleshooting.",
        },
      ],
      result: {
        pt: "Entrega de funcionalidades híbridas nativo iOS + React Native em Natura Pay e Natura FVN integradas ao backend AWS.",
        en: "Shipped hybrid native iOS + React Native features across Natura Pay and Natura FVN integrated with AWS backend services.",
      },
      evidenceVerification: {
        pt: "Histórico comercial documentado em trajetória profissional e referências técnicas.",
        en: "Documented commercial career history and technical references.",
      },
      bullets: [
        {
          pt: "Desenvolveu Natura Pay e Natura FVN em arquitetura híbrida iOS nativo (Swift/ViewCode) + React Native (iOS Native Modules), com backend Node.js/TypeScript na AWS, observabilidade via Elasticsearch/Kibana e CI no GitHub Actions.",
          en: "Developed Natura Pay and Natura FVN in a hybrid native iOS (Swift/ViewCode) + React Native (iOS Native Modules) architecture, with a Node.js/TypeScript backend on AWS, Elasticsearch/Kibana observability, and GitHub Actions CI.",
        },
      ],
      technologies: {
        commercialPrimary: [
          "Swift",
          "UIKit (ViewCode)",
          "React Native",
          "iOS Native Modules",
          "TypeScript",
          "Node.js",
          "AWS",
          "Elasticsearch / Kibana",
          "GitHub Actions",
        ],
        commercialSecondary: [],
      },
      relatedCaseStudySlug: "natura-mobile-hibrido",
    },
    {
      id: "qintess-policia-federal",
      company: { pt: "Qintess", en: "Qintess" },
      client: { pt: "Polícia Federal", en: "Brazilian Federal Police" },
      role: { pt: "Analista de Sistemas", en: "Systems Analyst" },
      periodStart: "2020-11",
      periodEnd: "2021-03",
      isCurrent: false,
      periodDisplay: { pt: "11/2020 – 03/2021", en: "11/2020 – 03/2021" },
      nature: "commercial",
      status: "COMMERCIAL_RECORD",
      problem: {
        pt: "Garantir continuidade operacional e resolução de incidentes em sistemas legados federais críticos.",
        en: "Ensure operational continuity and production incident resolution across critical legacy federal systems.",
      },
      responsibility: {
        pt: "Sustentação, manutenção evolutiva e correção de defeitos em aplicações legadas Java 6–8.",
        en: "Sustentation, maintenance, and production defect resolution across legacy Java 6–8 applications.",
      },
      approach: {
        pt: "Diagnóstico conservador e correções cirúrgicas em ambientes regulados preservando compatibilidade e estabilidade operacional.",
        en: "Conservative root-cause diagnostics and surgical fixes in regulated environments preserving compatibility and operational stability.",
      },
      architecturalDecisions: [
        {
          pt: "Priorizou correções de baixo risco e rastreabilidade operacional em sistemas Java 6–8 em produção.",
          en: "Prioritized low-risk fixes and operational traceability on production Java 6–8 systems.",
        },
      ],
      result: {
        pt: "Continuidade operacional preservada em sistemas críticos em produção durante o ciclo de sustentação.",
        en: "Preserved operational continuity of production legacy systems throughout the sustentation engagement.",
      },
      evidenceVerification: {
        pt: "Histórico comercial em sustentação de sistemas federais; detalhes internos omitidos por confidencialidade.",
        en: "Commercial sustentation engagement on federal systems; internal details omitted for confidentiality.",
      },
      bullets: [
        {
          pt: "Atuou na sustentação e evolução de sistemas legados da Polícia Federal em Java 6–8, garantindo continuidade operacional e correção de incidentes em produção.",
          en: "Maintained and supported legacy Java 6–8 systems at Brazil's Federal Police, ensuring operational continuity and production incident resolution.",
        },
      ],
      technologies: {
        commercialPrimary: ["Java 6–8", "Sustentação de Sistemas Legados"],
        commercialSecondary: [],
      },
    },
    {
      id: "connectis-banco-do-brasil",
      company: { pt: "Connectis", en: "Connectis" },
      client: {
        pt: "Banco do Brasil (Interchange - VIP)",
        en: "Banco do Brasil (Interchange - VIP)",
      },
      role: { pt: "Analista de Sistemas", en: "Systems Analyst" },
      periodStart: "2019",
      periodEnd: "2020",
      isCurrent: false,
      periodDisplay: { pt: "2019 – 2020", en: "2019 – 2020" },
      nature: "commercial",
      status: "COMMERCIAL_RECORD",
      problem: {
        pt: "Migrar a validação de taxas de intercâmbio das bandeiras Visa, Mastercard e Elo do mainframe COBOL para a plataforma 3.0 em contêineres do Banco do Brasil sem quebrar conciliação contábil nem dependências legadas.",
        en: "Migrate card-network interchange-fee validation (Visa, Mastercard, Elo) from COBOL mainframe to Banco do Brasil's containerized 3.0 platform without breaking accounting reconciliation or legacy dependencies.",
      },
      responsibility: {
        pt: "Desenvolvimento da arquitetura híbrida com Java Quarkus, Spring Batch, APIs em COBOL online no padrão do banco, painéis Angular 8 e pipelines com Docker, Kubernetes/Rancher, Jenkins e Elasticsearch.",
        en: "Built the hybrid architecture with Java Quarkus, Spring Batch, bank-standard COBOL online APIs, Angular 8 panels, and container pipelines with Docker, Kubernetes/Rancher, Jenkins, and Elasticsearch.",
      },
      approach: {
        pt: "Migração gradual em modelo híbrido (strangler-fig), expondo APIs COBOL online para convivência segura enquanto rotinas em lote e serviços foram migrados para Java Quarkus e Spring Batch em Kubernetes.",
        en: "Incremental strangler-fig hybrid migration exposing COBOL online APIs for safe coexistence while batch and service workloads moved to Java Quarkus and Spring Batch on Kubernetes.",
      },
      architecturalDecisions: [
        {
          pt: "Combinou Java Quarkus (serviços leves), Spring Batch (processamento em lote) e APIs COBOL online para transição incremental sem big-bang.",
          en: "Combined Java Quarkus services, Spring Batch workloads, and COBOL online APIs for incremental transition without risky big-bang cutovers.",
        },
        {
          pt: "Construiu painéis em Angular 8 integrados simultaneamente aos serviços Quarkus e às APIs COBOL legadas.",
          en: "Built Angular 8 operational dashboards integrated simultaneously with Quarkus services and legacy COBOL APIs.",
        },
        {
          pt: "Operou esteiras de entrega em Docker, Kubernetes/Rancher, Jenkins e monitoramento de logs no Elasticsearch.",
          en: "Operated delivery pipelines across Docker, Kubernetes/Rancher, Jenkins, and Elasticsearch log monitoring.",
        },
      ],
      result: {
        pt: "Migração gradual da validação de taxas de intercâmbio para a plataforma 3.0 mantendo compatibilidade contábil e convivência segura com o mainframe.",
        en: "Achieved gradual migration of card interchange-fee validation onto the 3.0 platform while preserving accounting compatibility and mainframe coexistence.",
      },
      evidenceVerification: {
        pt: "Escopo arquitetural de modernização documentado na trajetória profissional; métricas internas do banco mantidas sob confidencialidade.",
        en: "Modernization architectural scope documented across career records; internal bank metrics kept confidential.",
      },
      bullets: [
        {
          pt: "Migrou o sistema de validação de taxas de intercâmbio das bandeiras (Visa, Mastercard, Elo) do mainframe COBOL para arquitetura híbrida com Java Quarkus, Spring Batch, APIs em COBOL online e frontend Angular 8 na plataforma 3.0 do Banco do Brasil (Docker, Kubernetes/Rancher, Jenkins, Elasticsearch).",
          en: "Migrated card-network interchange-fee validation (Visa, Mastercard, Elo) from COBOL mainframe to a hybrid architecture with Java Quarkus, Spring Batch, COBOL online APIs, and Angular 8 on Banco do Brasil's 3.0 platform (Docker, Kubernetes/Rancher, Jenkins, Elasticsearch).",
        },
      ],
      technologies: {
        commercialPrimary: [
          "Java Quarkus",
          "Spring Batch",
          "COBOL (online APIs & mainframe)",
          "Angular 8",
          "Docker",
          "Kubernetes",
          "Rancher",
          "Jenkins",
          "Elasticsearch",
          "Natural",
        ],
        commercialSecondary: [],
      },
      relatedCaseStudySlug: "banco-do-brasil-modernizacao",
    },
    {
      id: "cast-group-banco-do-brasil",
      company: { pt: "Cast Group", en: "Cast Group" },
      client: { pt: "Banco do Brasil", en: "Banco do Brasil" },
      role: { pt: "Analista de Sistemas Pleno", en: "Mid-Level Systems Analyst" },
      periodStart: "2018",
      periodEnd: "2019",
      isCurrent: false,
      periodDisplay: { pt: "2018 – 2019", en: "2018 – 2019" },
      nature: "commercial",
      status: "COMMERCIAL_RECORD",
      problem: {
        pt: "Construir rede corporativa blockchain (projeto SBP) e sustentar/evoluir fluxos da área de Administração de Dados cruzando mainframe batch/online e aplicações web.",
        en: "Deliver an enterprise blockchain solution (project SBP) and maintain/evolve Data Administration workflows spanning mainframe batch/online and web interfaces.",
      },
      responsibility: {
        pt: "Desenvolvimento do projeto Blockchain SBP com Hyperledger Fabric, Node.js, CouchDB e OpenShift/Docker, além de sistemas da Administração de Dados (Evidenciação de Modelos de Dados e Manter Reunião AD) em COBOL, Natural, JCL, Java e AngularJS.",
        en: "Developed the SBP Blockchain project with Hyperledger Fabric, Node.js, CouchDB, and OpenShift/Docker, plus Data Administration systems (Evidenciação de Modelos de Dados and Manter Reunião AD) in COBOL, Natural, JCL, Java, and AngularJS.",
      },
      approach: {
        pt: "Orquestrou serviços Node.js integrados ao ledger Hyperledger Fabric/CouchDB em OpenShift, enquanto manteve interoperabilidade com APIs REST COBOL e rotinas batch JCL/Natural.",
        en: "Built Node.js services integrated with Hyperledger Fabric/CouchDB on OpenShift while maintaining interoperability with COBOL REST APIs and JCL/Natural batch routines.",
      },
      architecturalDecisions: [
        {
          pt: "Adotou Hyperledger Fabric com CouchDB e Node.js em contêineres OpenShift para rastreabilidade corporativa no projeto Blockchain SBP.",
          en: "Implemented Hyperledger Fabric with CouchDB and Node.js on OpenShift containers for enterprise auditability in project SBP.",
        },
        {
          pt: "Evoluiu módulos de Administração de Dados conectando rotinas COBOL/Natural/JCL a serviços Java e telas AngularJS.",
          en: "Evolved Data Administration modules bridging COBOL/Natural/JCL routines with Java services and AngularJS views.",
        },
      ],
      result: {
        pt: "Entregas do projeto corporativo Blockchain SBP e evolução contínua dos sistemas de Administração de Dados no Banco do Brasil.",
        en: "Delivered the enterprise SBP Blockchain project and continuous Data Administration modules at Banco do Brasil.",
      },
      evidenceVerification: {
        pt: "Histórico comercial documentado em trajetória profissional.",
        en: "Documented commercial career history.",
      },
      bullets: [
        {
          pt: "Desenvolveu o projeto Blockchain SBP no Banco do Brasil com Hyperledger Fabric, Node.js, CouchDB e OpenShift/Docker, além de sistemas da área de Administração de Dados (COBOL online/batch, Natural, JCL, Java e AngularJS).",
          en: "Developed the SBP Blockchain project at Banco do Brasil using Hyperledger Fabric, Node.js, CouchDB, and OpenShift/Docker, alongside Data Administration systems (COBOL online/batch, Natural, JCL, Java, and AngularJS).",
        },
      ],
      technologies: {
        commercialPrimary: [
          "Hyperledger Fabric",
          "Node.js",
          "CouchDB",
          "OpenShift",
          "Docker",
          "COBOL",
          "Natural",
          "JCL",
          "Java",
          "AngularJS",
        ],
        commercialSecondary: [],
      },
      relatedCaseStudySlug: "banco-do-brasil-modernizacao",
    },
    {
      id: "stefanini",
      company: { pt: "Stefanini", en: "Stefanini" },
      client: null,
      role: { pt: "Analista de Sistemas Júnior", en: "Junior Systems Analyst" },
      periodStart: "2016-06",
      periodEnd: "2018-08",
      isCurrent: false,
      periodDisplay: { pt: "06/2016 – 08/2018", en: "06/2016 – 08/2018" },
      nature: "commercial",
      status: "COMMERCIAL_RECORD",
      problem: {
        pt: "Manter e migrar rotinas legadas em ambiente mainframe ao mesmo tempo em que novos módulos web eram construídos em Java e AngularJS.",
        en: "Maintain and migrate legacy mainframe routines while building new web-backed modules in Java and AngularJS.",
      },
      responsibility: {
        pt: "Manutenção e migração de rotinas COBOL e Natural e desenvolvimento de serviços Java com frontend AngularJS.",
        en: "Maintained and migrated COBOL and Natural routines and developed Java services with AngularJS frontends.",
      },
      approach: {
        pt: "Domínio disciplinado de regras de negócio em COBOL/Natural para migração fiel para serviços Java e interfaces web.",
        en: "Disciplined analysis of COBOL/Natural business rules to migrate behavior cleanly into Java services and web UIs.",
      },
      architecturalDecisions: [
        {
          pt: "Construiu base sólida em engenharia corporativa combinando leitura de legado mainframe (COBOL/Natural) com entregas Java e AngularJS.",
          en: "Built core enterprise engineering foundations bridging legacy mainframe (COBOL/Natural) with Java and AngularJS delivery.",
        },
      ],
      result: {
        pt: "Mais de 2 anos de sustentação e migração de rotinas mainframe e módulos Java/AngularJS.",
        en: "Over 2 years sustaining and migrating mainframe routines alongside Java/AngularJS modules.",
      },
      evidenceVerification: {
        pt: "Histórico profissional inicial consistente nos registros de carreira.",
        en: "Early commercial career history consistent across career records.",
      },
      bullets: [
        {
          pt: "Manteve e migrou rotinas mainframe em COBOL e Natural e desenvolveu serviços em Java com frontend AngularJS.",
          en: "Maintained and migrated mainframe routines in COBOL and Natural, and developed Java services with AngularJS frontends.",
        },
      ],
      technologies: {
        commercialPrimary: ["COBOL", "Natural", "Mainframe", "Java", "AngularJS"],
        commercialSecondary: [],
      },
    },
  ],
  caseStudies: [
    // ==================== GROUP 1: ENTERPRISE ====================
    {
      id: "case-fintech-credito-consignado",
      slug: "fintech-credito-consignado",
      group: "enterprise",
      nature: "commercial",
      title: {
        pt: "Funil de Crédito Consignado & SDK White-Label B2B2C",
        en: "Payroll-Loan Credit Funnel & B2B2C White-Label SDK",
      },
      subtitle: {
        pt: "App Flutter B2C, SDK parceiro em React Native e Flutter, observabilidade Datadog e integração .NET Core / Next.js",
        en: "B2C Flutter app, dual-stack React Native & Flutter partner SDK, Datadog observability, and .NET Core / Next.js integration",
      },
      organization: {
        pt: "Fintech de Crédito Consignado (NDA)",
        en: "Payroll-Loan Fintech (NDA)",
      },
      role: {
        pt: "Desenvolvedor Full-Stack Mobile",
        en: "Full-Stack Mobile Developer",
      },
      period: { pt: "02/2026 – presente", en: "02/2026 – present" },
      status: "COMMERCIAL_RECORD",
      summary: {
        pt: "Construção do funil completo de crédito consignado CLT em Flutter, consolidação da Home com BLoC + restartable(), entrega de SDK white-label B2B2C em React Native e Flutter com observabilidade Datadog e contribuições em .NET Core e Next.js.",
        en: "Built the end-to-end CLT payroll-loan funnel in Flutter, unified Home orchestration with BLoC + restartable(), delivered a B2B2C white-label partner SDK across React Native and Flutter with Datadog observability, and contributed to .NET Core and Next.js.",
      },
      problem: {
        pt: "Operar aquisição digital de crédito consignado CLT exige biometria/documentoscopia antifraude, retomada confiável de jornadas interrompidas e zero condições de corrida no polling da Home. Em paralelo, distribuir a jornada dentro de apps de parceiros exigia um SDK white-label isolado contra falhas, com proteção de dados sensíveis e suporte tanto a React Native quanto a Flutter.",
        en: "Digital CLT payroll-loan acquisition requires anti-fraud biometrics/document verification, reliable resumption of interrupted journeys, and zero race conditions in Home polling. Distributing the flow inside partner apps additionally required a fault-isolated white-label SDK protecting sensitive data across both React Native and Flutter hosts.",
      },
      responsibility: {
        pt: "Engenharia do funil CLT no app principal Flutter, reestruturação da orquestração da Home, arquitetura e implementação do SDK white-label B2B2C em React Native e Flutter, telemetria Datadog (RUM + Logs), testes unitários e Maestro e2e, além de contribuições no microsserviço .NET Core de elegibilidade e nos deep links universais em Next.js.",
        en: "Engineered the CLT funnel in the main Flutter app, refactored Home orchestration, architected and implemented the B2B2C white-label SDK in React Native and Flutter, rolled out Datadog telemetry (RUM + Logs), unit and Maestro e2e tests, and contributed to the .NET Core credit-eligibility microservice and Next.js universal deep linking.",
      },
      approach: {
        pt: "Substituiu múltiplos pollers e cubits concorrentes por uma máquina de estados única em BLoC com transformador restartable(), projetou o SDK parceiro com publicação automatizada, isolamento de erros e controle remoto de fluxos via OpenFeature, e alinhou telemetria e deep linking ponta a ponta entre mobile, web e backend.",
        en: "Replaced competing pollers and cubits with a single BLoC state machine using the restartable() transformer, designed the partner SDK with automated package publishing, error boundaries, and remote OpenFeature controls, and aligned telemetry and deep linking end-to-end across mobile, web, and backend.",
      },
      architecturalDecisions: [
        {
          pt: "BLoC + restartable() na Home: garante cancelamento determinístico de requisições anteriores ao atualizar estado, erradicando telas brancas e polling concorrente.",
          en: "BLoC + restartable() on Home: enforces deterministic cancellation of stale requests on state transitions, eliminating blank screens and concurrent polling.",
        },
        {
          pt: "Paridade de SDK B2B2C em React Native e Flutter com proteção de dados sensíveis ponta a ponta, isolamento de falhas do host e feature flags remotas (OpenFeature).",
          en: "Dual-stack B2B2C SDK parity across React Native and Flutter with end-to-end sensitive-data protection, host-app fault isolation, and remote OpenFeature controls.",
        },
        {
          pt: "Observabilidade unificada com Datadog (RUM + Logs) nos dois ecossistemas mobile e cobertura focada de testes unitários (telemetria, cache, feature flags) mais testes e2e com Maestro.",
          en: "Unified Datadog (RUM + Logs) observability across both mobile stacks, backed by focused unit tests (telemetry, cache, feature flags) and Maestro e2e flows.",
        },
        {
          pt: "Integração full-stack atuando no microsserviço .NET Core de decisão/elegibilidade por parceiro e nos Android App Links / iOS Universal Links em Next.js.",
          en: "Full-stack contributions spanning the .NET Core partner eligibility microservice and Next.js Android App Links / iOS Universal Links routing.",
        },
      ],
      result: {
        pt: "Funil CLT completo entregue em produção, eliminação dos defeitos de concorrência na Home, SDK white-label publicado nas duas stacks (React Native e Flutter) e rastreabilidade operacional com Datadog e Maestro.",
        en: "Full CLT credit funnel shipped in production, Home race conditions eliminated, white-label SDK delivered on both React Native and Flutter stacks, and operational traceability established with Datadog and Maestro.",
      },
      evidenceVerification: {
        pt: "Atuação comercial sob confidencialidade (NDA); nome do empregador, detalhes criptográficos internos e volumes de parceiros permanecem anonimizados.",
        en: "Commercial engineering under NDA; employer naming, internal cryptographic details, and partner volumes remain anonymized.",
      },
      technologies: [
        "Flutter",
        "Dart",
        "BLoC",
        "React Native",
        "TypeScript",
        "Datadog (RUM/Logs)",
        "OpenFeature",
        "Maestro e2e",
        ".NET Core",
        "Next.js",
        "GitHub Actions",
      ],
    },
    {
      id: "case-pagseguro-fgts",
      slug: "pagseguro-fgts",
      group: "enterprise",
      nature: "commercial",
      title: {
        pt: "Saque-Aniversário FGTS — PagSeguro",
        en: "FGTS Anniversary-Withdrawal — PagSeguro",
      },
      subtitle: {
        pt: "Desenvolvimento iOS nativo, ponte Flutter Method Channel, feature toggles e CI/CD no Bitrise",
        en: "Native iOS engineering, Flutter Method Channel bridge, feature toggles, and Bitrise CI/CD",
      },
      organization: {
        pt: "PagSeguro (via Invillia)",
        en: "PagSeguro (via Invillia)",
      },
      role: { pt: "iOS Developer", en: "iOS Developer" },
      period: { pt: "12/2021 – 09/2022", en: "12/2021 – 09/2022" },
      status: "COMMERCIAL_RECORD",
      summary: {
        pt: "Construção de jornadas de saque-aniversário do FGTS no ecossistema mobile do PagSeguro em Swift 5.4, integrando telas nativas (XIB, ViewCode e SwiftUI) a módulos Flutter via Method Channel na camada iOS.",
        en: "Built FGTS anniversary-withdrawal journeys in PagSeguro's mobile ecosystem using Swift 5.4, integrating native UI (XIB, ViewCode, and SwiftUI) with Flutter modules via the iOS-side Method Channel.",
      },
      problem: {
        pt: "Evoluir fluxos financeiros regulados do saque-aniversário FGTS dentro de um superapp com convivência entre código nativo iOS (legado XIB + novas telas ViewCode/SwiftUI) e módulos compartilhados em Flutter.",
        en: "Evolve regulated FGTS anniversary-withdrawal financial flows inside a large mobile app combining native iOS (legacy XIB + newer ViewCode/SwiftUI) with shared Flutter modules.",
      },
      responsibility: {
        pt: "Implementação nativa iOS em Swift 5.4, manutenção da camada iOS do Flutter Method Channel, controle de liberação com feature toggles e operação das pipelines no Bitrise.",
        en: "Native iOS implementation in Swift 5.4, iOS-side Flutter Method Channel bridge maintenance, feature-toggle rollout controls, and Bitrise CI/CD pipelines.",
      },
      approach: {
        pt: "Interoperabilidade nativa explícita via Method Channel com contratos claros de mensagens, transição gradual de UI para ViewCode/SwiftUI e liberação segura por feature flags.",
        en: "Explicit native interoperability via Method Channel with clear message contracts, incremental UI transition toward ViewCode/SwiftUI, and safe feature-flag rollouts.",
      },
      architecturalDecisions: [
        {
          pt: "Isolou a comunicação iOS ↔ Flutter na camada Method Channel para evitar acoplamento de estado entre os dois runtimes.",
          en: "Isolated iOS ↔ Flutter communication at the Method Channel boundary to prevent state coupling between runtimes.",
        },
        {
          pt: "Utilizou feature toggles combinados a builds automatizados no Bitrise para desacoplar deploy de ativação comercial.",
          en: "Paired feature toggles with automated Bitrise builds to decouple release binary deployment from feature activation.",
        },
      ],
      result: {
        pt: "Entrega contínua dos fluxos de saque-aniversário FGTS com interoperabilidade iOS/Flutter estável e rollouts controlados no Bitrise.",
        en: "Continuous delivery of FGTS anniversary-withdrawal flows with stable iOS/Flutter interoperability and controlled Bitrise rollouts.",
      },
      evidenceVerification: {
        pt: "Histórico comercial documentado em trajetória profissional e referências técnicas no ecossistema PagSeguro.",
        en: "Documented commercial career history and technical references within the PagSeguro ecosystem.",
      },
      technologies: [
        "Swift 5.4",
        "UIKit (XIB/ViewCode)",
        "SwiftUI",
        "Flutter Method Channel (iOS)",
        "Feature Toggles",
        "Bitrise CI/CD",
      ],
    },
    {
      id: "case-bb-modernizacao",
      slug: "banco-do-brasil-modernizacao",
      group: "enterprise",
      nature: "commercial",
      title: {
        pt: "Modernização Bancária no Banco do Brasil (Interchange VIP & Blockchain SBP)",
        en: "Banco do Brasil Modernization (Interchange VIP & SBP Blockchain)",
      },
      subtitle: {
        pt: "Migração híbrida COBOL → Java Quarkus + Spring Batch + Kubernetes e rede corporativa Hyperledger Fabric",
        en: "Hybrid COBOL → Java Quarkus + Spring Batch + Kubernetes migration and Hyperledger Fabric enterprise network",
      },
      organization: {
        pt: "Banco do Brasil (via Connectis & Cast Group)",
        en: "Banco do Brasil (via Connectis & Cast Group)",
      },
      role: {
        pt: "Analista de Sistemas Pleno / Analista de Sistemas",
        en: "Mid-Level Systems Analyst / Systems Analyst",
      },
      period: { pt: "2018 – 2020", en: "2018 – 2020" },
      status: "COMMERCIAL_RECORD",
      summary: {
        pt: "Dois ciclos complementares de engenharia enterprise no Banco do Brasil: migração gradual da validação de taxas de intercâmbio (Visa, Mastercard, Elo) de mainframe COBOL para Java Quarkus + Spring Batch + Angular 8 na plataforma 3.0, e construção do projeto corporativo Blockchain SBP com Hyperledger Fabric, Node.js, CouchDB e OpenShift.",
        en: "Two complementary enterprise cycles at Banco do Brasil: gradual migration of card-network interchange-fee validation (Visa, Mastercard, Elo) from COBOL mainframe to Java Quarkus + Spring Batch + Angular 8 on platform 3.0, and delivery of the enterprise SBP Blockchain project with Hyperledger Fabric, Node.js, CouchDB, and OpenShift.",
      },
      problem: {
        pt: "Sistemas bancários críticos em mainframe COBOL acumulam alto acoplamento operacional, mas não toleram cortes big-bang que coloquem em risco a validação contábil das bandeiras (Visa, Mastercard, Elo) ou fluxos regulados da Administração de Dados.",
        en: "Mission-critical COBOL mainframe banking systems carry heavy operational coupling yet cannot tolerate big-bang cutovers that risk card-network accounting accuracy (Visa, Mastercard, Elo) or regulated Data Administration workflows.",
      },
      responsibility: {
        pt: "Na Connectis (2019–2020), desenvolvimento da arquitetura híbrida Java Quarkus, Spring Batch, APIs COBOL online, Angular 8 e pipelines Docker/Kubernetes/Rancher/Jenkins/Elasticsearch. Na Cast Group (2018–2019), desenvolvimento do projeto Blockchain SBP (Hyperledger Fabric, Node.js, CouchDB, OpenShift) e sistemas de Administração de Dados (COBOL, Natural, JCL, Java, AngularJS).",
        en: "At Connectis (2019–2020), engineered the hybrid Java Quarkus, Spring Batch, COBOL online APIs, Angular 8 frontend, and Docker/Kubernetes/Rancher/Jenkins/Elasticsearch pipelines. At Cast Group (2018–2019), built the SBP Blockchain project (Hyperledger Fabric, Node.js, CouchDB, OpenShift) and Data Administration systems (COBOL, Natural, JCL, Java, AngularJS).",
      },
      approach: {
        pt: "Aplicou coexistência híbrida entre o legado mainframe e contêineres na plataforma 3.0: APIs COBOL online preservaram contratos contábeis enquanto a validação de intercâmbio avançava em Java Quarkus e Spring Batch, com rastreabilidade em Elasticsearch.",
        en: "Applied hybrid coexistence between mainframe and platform 3.0 containers: COBOL online APIs preserved accounting contracts while interchange validation moved to Java Quarkus and Spring Batch with Elasticsearch observability.",
      },
      architecturalDecisions: [
        {
          pt: "Arquitetura strangler-fig combinando Java Quarkus + Spring Batch com APIs COBOL online para migração por etapas sem interrupção operacional.",
          en: "Strangler-fig architecture pairing Java Quarkus + Spring Batch with COBOL online APIs for staged migration with zero operational cutover risk.",
        },
        {
          pt: "Frontend Angular 8 consumindo simultaneamente serviços modernos em Quarkus e APIs legadas COBOL durante a transição.",
          en: "Angular 8 operational UI consuming both modern Quarkus services and legacy COBOL APIs during transition.",
        },
        {
          pt: "Infraestrutura conteinerizada distinta por contexto: Kubernetes/Rancher + Jenkins no Interchange VIP (Connectis) e Hyperledger Fabric + Node.js + CouchDB + OpenShift no Blockchain SBP (Cast Group).",
          en: "Context-accurate containerized infrastructure: Kubernetes/Rancher + Jenkins on Interchange VIP (Connectis) and Hyperledger Fabric + Node.js + CouchDB + OpenShift on SBP Blockchain (Cast Group).",
        },
      ],
      result: {
        pt: "Evolução segura de dois sistemas bancários corporativos em produção, combinando modernização de mainframe para contêineres e entrega de rede blockchain permissionada.",
        en: "Safe evolution of two enterprise banking systems in production, combining mainframe-to-container modernization with a permissioned blockchain network.",
      },
      evidenceVerification: {
        pt: "Arquitetura e stack documentadas em histórico profissional no Banco do Brasil; detalhes internos e métricas operacionais do banco são confidenciais.",
        en: "Architecture and stack documented across Banco do Brasil career records; internal bank details and operational figures remain confidential.",
      },
      technologies: [
        "Java Quarkus",
        "Spring Batch",
        "COBOL",
        "Natural",
        "JCL",
        "Angular 8",
        "AngularJS",
        "Node.js",
        "Hyperledger Fabric",
        "CouchDB",
        "Docker",
        "Kubernetes / Rancher",
        "OpenShift",
        "Jenkins",
        "Elasticsearch",
      ],
    },
    {
      id: "case-loterias-caixa",
      slug: "loterias-caixa-ios",
      group: "enterprise",
      nature: "commercial",
      title: {
        pt: "Aplicativo iOS das Loterias Caixa",
        en: "Loterias Caixa Official iOS App",
      },
      subtitle: {
        pt: "Evolução incremental de base UIKit/MVC para features em MVVM + Combine, Diffable Data Sources, Core Data, VoiceOver e Apple Wallet",
        en: "Incremental evolution from legacy UIKit/MVC to MVVM + Combine, Diffable Data Sources, Core Data, VoiceOver, and Apple Wallet",
      },
      organization: {
        pt: "Caixa Econômica Federal (via Qintess)",
        en: "Caixa Econômica Federal (via Qintess)",
      },
      role: { pt: "iOS Developer", en: "iOS Developer" },
      period: { pt: "10/2022 – 12/2025", en: "10/2022 – 12/2025" },
      status: "COMMERCIAL_RECORD",
      summary: {
        pt: "Mais de 3 anos de evolução do aplicativo oficial iOS das Loterias Caixa, usado por milhões de usuários: manutenção da base legada em UIKit (Storyboard/XIB) + MVC em Swift 5.5+/6 e entrega de novas funcionalidades (Apostas Favoritas e Marketplace) em MVVM + Combine, Diffable Data Sources e Core Data.",
        en: "Over 3 years evolving Brazil's official Loterias Caixa iOS app used by millions: maintained the legacy UIKit (Storyboard/XIB) + MVC codebase in Swift 5.5+/6 and built new features (Favorite Bets and Marketplace) in MVVM + Combine, Diffable Data Sources, and Core Data.",
      },
      problem: {
        pt: "Um aplicativo nacional de alto tráfego com picos sazonais construído originalmente em UIKit (Storyboard/XIB) e MVC precisa absorver novas jornadas comerciais (bolões/combos e apostas recorrentes), acessibilidade e mudanças anuais do iOS/App Store sem comprometer estabilidade.",
        en: "A high-traffic national app with seasonal peaks built originally in UIKit (Storyboard/XIB) and MVC must absorb new commercial features (pools/combos and saved bets), accessibility, and annual iOS/App Store changes without compromising stability.",
      },
      responsibility: {
        pt: "Manutenção contínua da base Swift/UIKit MVC, construção das features Apostas Favoritas e Marketplace, sincronização de horário com servidor, acessibilidade VoiceOver, integração com Apple Wallet e coordenação de entregas em Git Flow / Xcode Archive em time de 4 desenvolvedores iOS.",
        en: "Ongoing maintenance of the Swift/UIKit MVC codebase, delivery of Favorite Bets and Marketplace features, server-time synchronization, VoiceOver accessibility, Apple Wallet integration, and Git Flow / Xcode Archive releases in a 4-developer iOS team.",
      },
      approach: {
        pt: "Respeitou a arquitetura existente nas telas legadas (UIKit Storyboard/XIB + MVC) enquanto introduziu padrões reativos e modernos (MVVM + Combine, UICollectionView Diffable Data Sources e Core Data) nas novas funcionalidades de maior densidade de estado.",
        en: "Respected the existing UIKit Storyboard/XIB + MVC architecture across legacy flows while introducing reactive modern patterns (MVVM + Combine, UICollectionView Diffable Data Sources, and Core Data) for stateful new features.",
      },
      architecturalDecisions: [
        {
          pt: "Fronteira explícita legado vs novo: base mantida em UIKit (Storyboard/XIB) + MVC sem reescrita desnecessária; Apostas Favoritas e Marketplace estruturados em MVVM + Combine + Diffable Data Sources + Core Data.",
          en: "Explicit legacy-vs-new boundary: kept core screens in UIKit (Storyboard/XIB) + MVC without risky rewrites; built Favorite Bets and Marketplace in MVVM + Combine + Diffable Data Sources + Core Data.",
        },
        {
          pt: "Sincronização centralizada de horário com o servidor para evitar inconsistências causadas pelo relógio local do dispositivo em janelas de sorteio.",
          en: "Centralized server-time synchronization to prevent local device clock drift around lottery cutoff windows.",
        },
        {
          pt: "Suporte a VoiceOver, integração nativa com Apple Wallet e adequações contínuas de privacidade e revisão da App Store (Swift 5.5+ evoluindo até Swift 6).",
          en: "VoiceOver accessibility, native Apple Wallet integration, and ongoing App Store privacy/review compliance from Swift 5.5+ toward Swift 6.",
        },
      ],
      result: {
        pt: "Publicação contínua de novas funcionalidades (Apostas Favoritas, Marketplace) e evolução estável de iOS/Xcode durante mais de 3 anos em um aplicativo usado por milhões de usuários.",
        en: "Shipped major new features (Favorite Bets, Marketplace) and sustained iOS/Xcode stability over 3+ years on a national app used by millions.",
      },
      evidenceVerification: {
        pt: "Aplicativo oficial Loterias Caixa público na App Store; capturas de interface das features Marketplace e sincronização de calendário exibidas abaixo.",
        en: "Official Loterias Caixa app is public on the App Store; Marketplace UI and draw calendar synchronization captures are displayed below.",
      },
      technologies: [
        "Swift 5.5+ / Swift 6",
        "UIKit (Storyboard/XIB)",
        "MVC (base legada)",
        "MVVM (novas features)",
        "Combine",
        "UICollectionView Diffable Data Sources",
        "Core Data",
        "VoiceOver",
        "Apple Wallet",
        "Xcode",
        "Git Flow",
      ],
      media: [
        {
          path: "/data/markdown/media/marketplace-ui.PNG",
          type: "image",
          alt: {
            pt: "Interface do Marketplace de bolões e combos no aplicativo iOS das Loterias Caixa",
            en: "Marketplace UI for lottery pools and combos inside the Loterias Caixa iOS app",
          },
          caption: {
            pt: "Captura da feature Marketplace construída com MVVM + Combine e Diffable Data Sources.",
            en: "Capture of the Marketplace feature built with MVVM + Combine and Diffable Data Sources.",
          },
        },
        {
          path: "/data/markdown/media/calendar.PNG",
          type: "image",
          alt: {
            pt: "Calendário de sorteios com sincronização de horário do servidor no Loterias Caixa iOS",
            en: "Draw calendar with server-time synchronization in the Loterias Caixa iOS app",
          },
          caption: {
            pt: "Sincronização de horário com servidor e exibição de janelas de sorteios.",
            en: "Server-time synchronization and draw cutoff calendar view.",
          },
        },
      ],
    },
    {
      id: "case-natura-mobile",
      slug: "natura-mobile-hibrido",
      group: "enterprise",
      nature: "commercial",
      title: {
        pt: "Natura Pay & Natura FVN — Mobile Híbrido & Backend AWS",
        en: "Natura Pay & Natura FVN — Hybrid Mobile & AWS Backend",
      },
      subtitle: {
        pt: "iOS nativo (Swift ViewCode) integrado a React Native via iOS Native Modules + backend Node.js/TypeScript na AWS",
        en: "Native iOS (Swift ViewCode) bridged to React Native via iOS Native Modules + AWS Node.js/TypeScript backend",
      },
      organization: {
        pt: "Natura & Co (via Vizir)",
        en: "Natura & Co (via Vizir)",
      },
      role: { pt: "Mobile Developer", en: "Mobile Developer" },
      period: { pt: "04/2021 – 12/2021", en: "04/2021 – 12/2021" },
      status: "COMMERCIAL_RECORD",
      summary: {
        pt: "Desenvolvimento dos aplicativos Natura Pay e Natura FVN em arquitetura híbrida unindo telas nativas iOS (Swift/ViewCode) e React Native (iOS Native Modules), integrados a serviços Node.js/TypeScript na AWS com observabilidade em Elasticsearch/Kibana.",
        en: "Developed Natura Pay and Natura FVN in a hybrid architecture pairing native iOS screens (Swift/ViewCode) with React Native (iOS Native Modules), backed by AWS Node.js/TypeScript services and Elasticsearch/Kibana observability.",
      },
      problem: {
        pt: "Entregar novas jornadas em React Native convivendo com fluxos nativos iOS existentes em Natura Pay e Natura FVN, exigindo comunicação confiável entre módulos nativos, runtime JS e APIs na AWS.",
        en: "Ship new React Native journeys alongside existing native iOS flows in Natura Pay and Natura FVN, requiring reliable bridging across native modules, JS runtime, and AWS APIs.",
      },
      responsibility: {
        pt: "Construção de telas iOS em Swift/ViewCode, implementação de iOS Native Modules para React Native, contribuições em backend Node.js/TypeScript na AWS, análise de logs no Elasticsearch/Kibana e CI no GitHub Actions.",
        en: "Built Swift/ViewCode iOS screens, implemented iOS Native Modules for React Native, contributed to AWS Node.js/TypeScript backend services, investigated logs in Elasticsearch/Kibana, and worked with GitHub Actions CI.",
      },
      approach: {
        pt: "Integração modular entre Swift e React Native por meio de Native Modules tipados, complementada por atuação direta no backend Node.js/TypeScript e rastreamento de logs em Kibana.",
        en: "Modular bridging between Swift and React Native through typed Native Modules, complemented by direct Node.js/TypeScript backend contributions and Kibana log tracing.",
      },
      architecturalDecisions: [
        {
          pt: "Adotou iOS Native Modules dedicados para expor fluxos nativos ao React Native sem duplicar lógica de plataforma.",
          en: "Built dedicated iOS Native Modules to expose native capabilities to React Native without duplicating platform logic.",
        },
        {
          pt: "Combinou atuação mobile e backend Node.js/TypeScript na AWS com consultas Elasticsearch/Kibana para reduzir atrito entre squads.",
          en: "Spanned mobile and AWS Node.js/TypeScript backend plus Elasticsearch/Kibana queries to speed up cross-layer debugging.",
        },
      ],
      result: {
        pt: "Entrega consistente de funcionalidades híbridas em Natura Pay e Natura FVN integradas ao ecossistema AWS e CI no GitHub Actions.",
        en: "Consistent delivery of hybrid features across Natura Pay and Natura FVN integrated with AWS services and GitHub Actions CI.",
      },
      evidenceVerification: {
        pt: "Histórico comercial consistente nos registros de carreira.",
        en: "Commercial history consistent across career records.",
      },
      technologies: [
        "Swift",
        "UIKit (ViewCode)",
        "React Native",
        "iOS Native Modules",
        "TypeScript",
        "Node.js",
        "AWS",
        "Elasticsearch / Kibana",
        "GitHub Actions",
      ],
    },

    // ==================== GROUP 2: PRODUCT ====================
    {
      id: "case-kernos",
      slug: "kernos",
      group: "product",
      nature: "personal",
      title: {
        pt: "Kernos — Controle de Estoque e WMS no Celular",
        en: "Kernos — Mobile-First Inventory & WMS",
      },
      subtitle: {
        pt: "Produto próprio no ar (kernos.com.br e /wms): Rust (Axum), PostgreSQL multi-tenant com testes negativos de isolamento, React + Vite e Cloudflare Workers",
        en: "Live own product (kernos.com.br & /wms): Rust (Axum), integration-tested multi-tenant PostgreSQL isolation, React + Vite, and Cloudflare Workers",
      },
      organization: {
        pt: "Produto próprio (kernos.com.br)",
        en: "Own product (kernos.com.br)",
      },
      role: {
        pt: "Fundador e Desenvolvedor",
        en: "Founder & Developer",
      },
      period: { pt: "2026 – presente", en: "2026 – present" },
      status: "VERIFIED",
      summary: {
        pt: "Produto próprio ao vivo em kernos.com.br e kernos.com.br/wms para controle de estoque e WMS no celular e no computador, sem coletor dedicado, com integração Bling e módulos WMS/DF-e e MCP publicados na página /wms. Backend em Rust (Axum, tokio-postgres) com PostgreSQL multi-tenant validado por testes automatizados de isolamento, webapp React + Vite, Clerk e Cloudflare Workers.",
        en: "Own product live at kernos.com.br and kernos.com.br/wms for mobile and desktop inventory & WMS without dedicated handheld scanners, with Bling ERP integration and WMS/DF-e & MCP modules published on the live /wms page. Rust backend (Axum, tokio-postgres) with integration-tested multi-tenant PostgreSQL isolation, React + Vite web app, Clerk auth, and Cloudflare Workers.",
      },
      problem: {
        pt: "Distribuidoras e varejos com galpão enfrentam divergências de estoque e separação lenta, mas coletores RF dedicados e implantações tradicionais de WMS têm custo e atrito elevados para PMEs.",
        en: "SMB distributors and retail warehouses face inventory discrepancies and slow picking, yet dedicated RF handheld scanners and traditional WMS rollouts carry high cost and operational friction.",
      },
      responsibility: {
        pt: "Concepção de produto, modelagem multi-tenant em PostgreSQL, desenvolvimento da API em Rust (Axum, tokio-postgres), webapp responsivo React + Vite, landing estática Next.js na Cloudflare, autenticação Clerk e operação completa ponta a ponta.",
        en: "End-to-end product design, multi-tenant PostgreSQL modeling, Rust API engineering (Axum, tokio-postgres), responsive React + Vite web app, Next.js landing page on Cloudflare edge, Clerk authentication, and deployment operations.",
      },
      approach: {
        pt: "Substituiu hardware dedicado por leitura de código de barras/QR pela câmera do celular com conferência contra pedidos/NF-e, garantindo isolamento rigoroso entre empresas no PostgreSQL com testes de integração incluindo controle negativo.",
        en: "Replaced dedicated scanners with smartphone camera barcode/QR validation against orders/invoices while enforcing strict tenant isolation in PostgreSQL backed by integration tests including a negative control.",
      },
      architecturalDecisions: [
        {
          pt: "Isolamento multi-tenant em PostgreSQL verificado por suíte de testes de integração automatizados, incluindo teste de controle negativo que prova bloqueio de leitura cruzada entre tenants.",
          en: "Multi-tenant PostgreSQL isolation verified by automated integration tests, including a negative control test proving cross-tenant access is blocked.",
        },
        {
          pt: "Backend enxuto em Rust (Axum + tokio-postgres) com tipagem forte de ponta a ponta e autenticação gerenciada via Clerk.",
          en: "Lean Rust backend (Axum + tokio-postgres) with strong end-to-end typing and managed Clerk authentication.",
        },
        {
          pt: "Publicação na borda com Cloudflare Workers/Pages e cabeçalhos de segurança endurecidos (HSTS, X-Frame-Options: DENY, nosniff, Permissions-Policy).",
          en: "Cloudflare edge delivery with hardened security headers (HSTS, X-Frame-Options: DENY, nosniff, Permissions-Policy).",
        },
      ],
      result: {
        pt: "Produto público em produção em https://kernos.com.br e https://kernos.com.br/wms com leitura de código de barras no celular, painel operacional, integração Bling e módulos WMS/DF-e e MCP.",
        en: "Live public product at https://kernos.com.br and https://kernos.com.br/wms with smartphone barcode validation, operational dashboard, Bling integration, and WMS/DF-e & MCP modules.",
      },
      evidenceVerification: {
        pt: "Páginas públicas https://kernos.com.br e https://kernos.com.br/wms verificadas ao vivo em 30/12/2026 (HTTP/2 200, Cloudflare, cabeçalhos de segurança endurecidos). Código-fonte privado com suíte de testes de isolamento multi-tenant.",
        en: "Public pages https://kernos.com.br and https://kernos.com.br/wms verified live on 2026-12-30 (HTTP/2 200, Cloudflare, hardened security headers). Source code is private with automated multi-tenant isolation tests.",
      },
      technologies: [
        "Rust",
        "Axum",
        "tokio-postgres",
        "PostgreSQL (multi-tenant)",
        "React",
        "Vite",
        "Next.js",
        "TypeScript",
        "Cloudflare Workers",
        "Clerk",
      ],
      externalUrl: "https://kernos.com.br",
      media: [
        {
          path: "/data/markdown/media/kernos-etiqueta.svg",
          type: "svg",
          alt: {
            pt: "Diagrama de etiqueta e endereçamento logístico do Kernos WMS",
            en: "Kernos WMS warehouse addressing and label diagram",
          },
          caption: {
            pt: "Modelo visual de etiqueta e endereçamento utilizado no fluxo de conferência do Kernos.",
            en: "Label and warehouse addressing layout used in Kernos picking validation.",
          },
        },
      ],
    },
    {
      id: "case-divinapay",
      slug: "divinapay",
      group: "product",
      nature: "venture",
      title: {
        pt: "DivinaPay (Divina Cashless) — Encerrada em 2025",
        en: "DivinaPay (Divina Cashless) — Wound Down in 2025",
      },
      subtitle: {
        pt: "Plataforma cofundada de pagamentos cashless para eventos presenciais: Flutter, Rust (Axum/Salvo), PostgreSQL e Svelte 5",
        en: "Co-founded cashless event payments platform: Flutter, Rust (Axum/Salvo), PostgreSQL, and Svelte 5",
      },
      organization: {
        pt: "DivinaPay (startup cofundada, encerrada em 2025)",
        en: "DivinaPay (co-founded startup, wound down in 2025)",
      },
      role: {
        pt: "Sócio Desenvolvedor",
        en: "Co-Founder & Lead Developer",
      },
      period: {
        pt: "2024 – 2025 (encerrada)",
        en: "2024 – 2025 (wound down)",
      },
      status: "COMMERCIAL_RECORD",
      summary: {
        pt: "Plataforma completa cofundada para pagamentos cashless e controle de saldo em eventos presenciais (encerrada em 2025): app POS em Flutter 3.31+, backend assíncrono em Rust (Axum/Salvo), PostgreSQL via Supabase, painel operacional em Svelte 5 e deploy em VPS brasileira com Docker/Coolify.",
        en: "Co-founded cashless payment and balance platform for live events (wound down in 2025): Flutter 3.31+ mobile POS app, async Rust backend (Axum/Salvo), PostgreSQL via Supabase, Svelte 5 operations dashboard, and Docker/Coolify deployment on a Brazilian VPS.",
      },
      problem: {
        pt: "Eventos presenciais com cartões/pulseiras QR concentram picos abruptos de consumo em filas de bar e alimentação, frequentemente sob conectividade móvel instável e tolerância mínima a falhas de saldo.",
        en: "Live events running on QR cards/wristbands concentrate abrupt consumption spikes at bars and food stalls, frequently under unstable mobile connectivity with minimal tolerance for balance inconsistencies.",
      },
      responsibility: {
        pt: "Arquitetura, implementação e operação ponta a ponta do ecossistema: aplicativo mobile POS em Flutter, APIs assíncronas em Rust (Axum/Salvo), banco PostgreSQL/Supabase, painel operacional Svelte 5 e infraestrutura em Docker/Coolify.",
        en: "End-to-end architecture, engineering, and operations across the Flutter mobile POS app, async Rust APIs (Axum/Salvo), PostgreSQL/Supabase database, Svelte 5 operations panel, and Docker/Coolify VPS infrastructure.",
      },
      approach: {
        pt: "Escolheu runtime assíncrono em Rust para previsibilidade de memória e concorrência sob picos de eventos, combinado a cliente Flutter ágil para leitura de QR Code e painel Svelte 5 leve para acompanhamento operacional.",
        en: "Selected an async Rust backend for predictable memory and concurrency under live event spikes, paired with a responsive Flutter QR POS client and a lightweight Svelte 5 operations dashboard.",
      },
      architecturalDecisions: [
        {
          pt: "Backend em Rust (Axum e Salvo) sobre PostgreSQL/Supabase para operações transacionais concorrentes sem pausas de garbage collector.",
          en: "Async Rust backend (Axum and Salvo) over PostgreSQL/Supabase for concurrent transactional workloads without garbage-collection pauses.",
        },
        {
          pt: "Aplicativo POS em Flutter 3.31+ para operação em campo e painel operacional separado em Svelte 5 + Tailwind CSS.",
          en: "Flutter 3.31+ mobile POS client for field staff paired with a dedicated Svelte 5 + Tailwind CSS operations panel.",
        },
        {
          pt: "Infraestrutura conteinerizada em VPS no Brasil via Docker e Coolify para reduzir latência de rede durante eventos presenciais.",
          en: "Containerized deployment on a Brazilian VPS via Docker and Coolify to minimize network round-trips during live events.",
        },
      ],
      result: {
        pt: "Plataforma operada em eventos presenciais sob picos de usuários simultâneos entre 2024 e 2025, antes do encerramento planejado da empresa em 2025.",
        en: "Operated across live events under concurrent-user peaks between 2024 and 2025 prior to the company's wind-down in 2025.",
      },
      evidenceVerification: {
        pt: "Startup cofundada e encerrada em 2025; domínio e listagem na App Store foram descontinuados após o encerramento da operação.",
        en: "Co-founded venture wound down in 2025; domain and App Store listing were retired when operations concluded.",
      },
      technologies: [
        "Flutter 3.31+",
        "Dart",
        "Rust (Axum / Salvo)",
        "PostgreSQL",
        "Supabase",
        "Svelte 5",
        "TypeScript",
        "Tailwind CSS",
        "Docker",
        "Coolify",
      ],
    },
    {
      id: "case-gestao-multi-tenant",
      slug: "gestao-campanhas-multi-tenant",
      group: "product",
      nature: "voluntary",
      title: {
        pt: "Sistema de Gestão de Campanhas Multi-Tenant (Voluntário)",
        en: "Multi-Tenant Campaign Management System (Volunteer)",
      },
      subtitle: {
        pt: "Evolução voluntária de MVP Flutter para Next.js + Rust (Axum) + PostgreSQL multi-tenant em VPS brasileira",
        en: "Volunteer platform evolved from Flutter MVP to Next.js + Rust (Axum) + multi-tenant PostgreSQL on a Brazilian VPS",
      },
      organization: {
        pt: "Organizações comunitárias (Trabalho Voluntário)",
        en: "Community organizations (Volunteer Work)",
      },
      role: {
        pt: "Desenvolvedor Voluntário",
        en: "Volunteer Developer",
      },
      period: { pt: "2023 – presente", en: "2023 – present" },
      status: "VOLUNTEER_RECORD",
      summary: {
        pt: "Plataforma mantida como trabalho voluntário para gestão financeira e de campanhas em múltiplas organizações, evoluída de um MVP inicial em Flutter para Next.js + Rust (Axum) + PostgreSQL com isolamento multi-tenant e deploy via Docker/Coolify em VPS brasileira.",
        en: "Volunteer-maintained campaign and financial management platform for multiple community organizations, evolved from an initial Flutter MVP to Next.js + Rust (Axum) + PostgreSQL with multi-tenant isolation deployed via Docker/Coolify on a Brazilian VPS.",
      },
      problem: {
        pt: "Organizações comunitárias precisavam acompanhar campanhas e prestações de contas com separação estrita de dados entre entidades, operação simples no navegador e baixo esforço de manutenção contínua.",
        en: "Community organizations needed campaign and financial tracking with strict data separation across entities, frictionless browser access, and low ongoing operational overhead.",
      },
      responsibility: {
        pt: "Evolução técnica voluntária ponta a ponta: migração de Flutter para Next.js/TypeScript, construção da API em Rust (Axum) com PostgreSQL multi-tenant e autenticação JWT, e operação de containers via Docker + Coolify.",
        en: "End-to-end volunteer engineering: migration from Flutter to Next.js/TypeScript, Rust (Axum) API with multi-tenant PostgreSQL and JWT auth, and container deployment via Docker + Coolify.",
      },
      approach: {
        pt: "Consolidou frontend web acessível sem instalação de app (Next.js + Tailwind CSS) sobre uma API Rust leve com isolamento lógico por organização no PostgreSQL e deploy reproduzível em VPS autogerenciada.",
        en: "Consolidated onto an install-free web frontend (Next.js + Tailwind CSS) backed by a lightweight Rust API enforcing organization-level PostgreSQL isolation with reproducible self-managed VPS deployment.",
      },
      architecturalDecisions: [
        {
          pt: "Migrou do MVP inicial em Flutter para Next.js + Rust (Axum) para eliminar atrito de distribuição em lojas e simplificar manutenção voluntária.",
          en: "Migrated from the initial Flutter MVP to Next.js + Rust (Axum) to remove app-store distribution friction and simplify volunteer upkeep.",
        },
        {
          pt: "Isolamento multi-tenant por organização em PostgreSQL com autenticação JWT.",
          en: "Organization-scoped multi-tenant isolation in PostgreSQL paired with JWT authentication.",
        },
        {
          pt: "Migração de PaaS gerenciado para VPS brasileira autogerenciada com Docker e Coolify para maior previsibilidade operacional.",
          en: "Moved from managed PaaS hosting to a self-managed Brazilian VPS with Docker and Coolify for operational predictability.",
        },
      ],
      result: {
        pt: "Plataforma multi-tenant estável em operação voluntária contínua desde 2023 sobre VPS autogerenciada no Brasil.",
        en: "Stable multi-tenant platform running continuously as volunteer infrastructure since 2023 on a self-managed Brazilian VPS.",
      },
      evidenceVerification: {
        pt: "Projeto mantido como trabalho voluntário (separado da trajetória comercial), em operação contínua desde 2023.",
        en: "Maintained strictly as volunteer engineering work (distinct from commercial employment), operating continuously since 2023.",
      },
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Rust (Axum)",
        "PostgreSQL (multi-tenant)",
        "JWT",
        "Docker",
        "Coolify",
      ],
    },

    // ==================== GROUP 3: SYSTEMS & OPEN SOURCE ====================
    {
      id: "case-plumb",
      slug: "plumb",
      group: "systems",
      nature: "open_source_standalone",
      title: {
        pt: "Plumb v0.1.0 — Motor Procedural GPU de Materiais & Assets em Slang",
        en: "Plumb v0.1.0 — Procedural GPU Material & Asset Engine in Slang",
      },
      subtitle: {
        pt: "Repositório MIT independente evoluído de Bndrwe/bob (base 689603988d) com CI CPU verde: 31 arquétipos Slang, 57 receitas .mat.pipe, pipeline GPU F_v4 + BC7 (-75% VRAM) e transpilador Blender/MaterialX → Slang",
        en: "Standalone MIT repository evolved from Bndrwe/bob (base 689603988d) with green CPU CI: 31 Slang archetypes, 57 .mat.pipe recipes, F_v4 + BC7 GPU pipeline (-75% VRAM), and Blender/MaterialX-to-Slang transpiler",
      },
      organization: {
        pt: "Open Source (MIT) — Evoluído de Bndrwe/bob",
        en: "Open Source (MIT) — Evolved from Bndrwe/bob",
      },
      role: {
        pt: "Autor & Mantenedor (SouzaRodrigo61/plumb)",
        en: "Author & Maintainer (SouzaRodrigo61/plumb)",
      },
      period: { pt: "12/2026 · v0.1.0", en: "12/2026 · v0.1.0" },
      status: "VERIFIED",
      summary: {
        pt: "Motor procedural open-source independente sob licença MIT (SouzaRodrigo61/plumb v0.1.0), evoluído a partir de Bndrwe/bob (MIT, commit base 689603988d) preservando histórico Git e atribuição upstream: 31 arquétipos de materiais Slang, compilador declarativo .mat.pipe (57 receitas + DSL orgânica multi-zona zones(...)), pipeline GPU F_v4 + BC7 (-75% VRAM), empacotador PBR/GLB, transpilador offline Blender/MaterialX → Slang, CLI ./plumb e CI CPU-only verde no GitHub Actions.",
        en: "Standalone MIT open-source procedural GPU material and asset engine (SouzaRodrigo61/plumb v0.1.0), evolved from Bndrwe/bob (MIT, base commit 689603988d) with full Git history and upstream attribution preserved: 31 Slang material archetypes, declarative .mat.pipe compiler (57 recipes + multi-zone organic zones(...) DSL), F_v4 + BC7 GPU bake pipeline (-75% VRAM), PBR/GLB packager, offline Blender/MaterialX-to-Slang transpiler, ./plumb CLI, and green CPU-only GitHub Actions CI.",
      },
      problem: {
        pt: "Ao evoluir o núcleo enxuto herdado de Bndrwe/bob para materiais procedurais PBR em GPU, cenas de composição em 1080p e exportação GLB/USDZ pronta para engines, surgiram quatro gargalos: 42,67 MB de VRAM por material em 2048px, fragmentação entre shaders Metal/CPU sem ingestão de grafos Blender/MaterialX, ramificações hardcoded por bioma com costuras visíveis entre rochas e terreno, e necessidade de verificação automatizada contínua para evitar regressões arquiteturais.",
        en: "Evolving the lean Bndrwe/bob core toward GPU-authored procedural PBR materials, 1080p composition studies, and engine-ready GLB/USDZ export exposed four bottlenecks: 42.67 MB VRAM per 2048px material, duplicated Metal/CPU shaders with no Blender/MaterialX ingestion, hardcoded biome branching with visible rock-to-terrain seams, and the need for automated CI guardrails against architectural drift.",
      },
      responsibility: {
        pt: "Atribuição explícita: Plumb (SouzaRodrigo61/plumb v0.1.0, repositório MIT independente, isFork: false) evoluiu a partir de Bndrwe/bob (criado por Andrew / Bndrwe, MIT, base 689603988d), preservando copyright original, histórico Git completo e arquivo NOTICE. Dirigi, revisei e integrei os 150 commits próprios desde a base (incluindo os PRs históricos de desenvolvimento em SouzaRodrigo61/bob antes do lançamento standalone), sob especificações escritas, .harness/architecture.toml e CI automatizado. Zero PRs foram integrados ao upstream Bndrwe/bob.",
        en: "Explicit attribution: Plumb (SouzaRodrigo61/plumb v0.1.0, standalone MIT repo, isFork: false) evolved from Bndrwe/bob (created by Andrew / Bndrwe, MIT, base 689603988d), preserving original copyright, full Git history, and NOTICE. I directed, reviewed, and integrated all 150 commits ahead of base (including historical development PRs on SouzaRodrigo61/bob prior to the standalone release), governed by written specs, .harness/architecture.toml, and automated CI. Zero PRs were merged upstream into Bndrwe/bob.",
      },
      approach: {
        pt: "Combinou compilação Slang em fonte única (slangc 2026.24.2 para Metal MSL/AIR, Vulkan SPIR-V 1.5, D3D12 HLSL SM 6.0 e CPU shader-sharedlib; execução GPU validada em Apple Metal) com um pipeline GPU F_v4 focado em largura de banda e memória (BRDF LUT 8 KB em L1, BC7 Mode 6 em compute shader, Visibility Buffer 64-bit), dois compiladores de domínio (.mat.pipe e blend_to_slang.py), o CLI ./plumb e uma esteira CPU-only no GitHub Actions validando invariantes determinísticos e arch-guard.",
        en: "Combined single-source Slang compilation (slangc 2026.24.2 targeting Metal MSL/AIR, Vulkan SPIR-V 1.5, D3D12 HLSL SM 6.0, and CPU shader-sharedlib; GPU runtime validated on Apple Metal) with a bandwidth-oriented F_v4 GPU pipeline (8 KB L1 BRDF LUT, GPU BC7 Mode 6 compute, 64-bit VisBuffer), two domain compilers (.mat.pipe and blend_to_slang.py), the ./plumb CLI, and a CPU-only GitHub Actions workflow verifying deterministic invariants and arch-guard.",
      },
      architecturalDecisions: [
        {
          pt: "Pipeline F_v4 + BC7 (PR hist. #89 & cooker #110): BRDF LUT 64×64 RG16F (0,254 ms, max_err 4,88e-4), compressão GPU BC7 Mode 6 (0,815 ms, reduzindo VRAM 4× de 42,67 para 10,67 MB @ 2048px), empacotamento .glb e 64-bit VisBuffer + compute tile shading 8×8.",
          en: "F_v4 + BC7 pipeline (historical PR #89 & cooker #110): 64×64 RG16F BRDF LUT (0.254 ms, max_err 4.88e-4), GPU BC7 Mode 6 compressor (0.815 ms, cutting VRAM 4× from 42.67 to 10.67 MB @ 2048px), .glb packaging, and 64-bit VisBuffer + 8×8 compute tile shading.",
        },
        {
          pt: "Compilador declarativo .mat.pipe + 31 arquétipos Slang (PRs hist. #80, #109, #110): 57 receitas compactas, DSL orgânica multi-zona zones(...), MaterialPhysicalProfile / Bekker-Wong e deform_stamp.slang com ABI ContactStamp de 48 bytes.",
          en: "Declarative .mat.pipe compiler + 31 Slang archetypes (historical PRs #80, #109, #110): 57 compact recipes, multi-zone organic zones(...) DSL, MaterialPhysicalProfile / Bekker-Wong metadata, and deform_stamp.slang with a 48-byte ContactStamp ABI.",
        },
        {
          pt: "Transpilador offline Blender/MaterialX → Slang (PR hist. #47) e CLI ./plumb: Python stdlib puro (482 LOC) com ordenação topológica de DAG, detecção de ciclos, exportação MaterialX 1.38 XML e interface unificada ./plumb preservando compatibilidade com fluxos bob.",
          en: "Offline Blender/MaterialX-to-Slang transpiler (historical PR #47) and ./plumb CLI: pure Python stdlib (482 LOC) with topological DAG sorting, cycle validation, MaterialX 1.38 XML export, and a unified ./plumb entrypoint preserving bob workflows.",
        },
        {
          pt: "PoCs de composição data-driven (PR hist. #100): ABI 1:1 C++/Slang BiomeRecipe (304B) + GeologyProfile (48B), Triplanar Adaptativo (N.y < 0,65) e ground_skirt_blend para eliminar costuras entre rochas/troncos e terreno.",
          en: "Data-driven composition PoCs (historical PR #100): 1:1 C++/Slang BiomeRecipe (304B) + GeologyProfile (48B), Adaptive Triplanar (N.y < 0.65), and ground_skirt_blend removing rock/log-to-terrain seams.",
        },
        {
          pt: "CI CPU-only verde & fronteira honesta de backend: GitHub Actions (run 52810211081) valida CLI, .mat.pipe, blend_to_slang, invariantes CPU shader-sharedlib (organic_skin_pores e avian_podotheca), compilação multi-API de forest_understory.slang (Metal, SPIR-V, HLSL) e arch-guard (<= 25 arquivos); execução GPU real permanece exclusiva de Apple Metal (M4 Pro).",
          en: "Green CPU-only CI & honest backend boundary: GitHub Actions (run 52810211081) validates CLI, .mat.pipe, blend_to_slang, CPU shader-sharedlib invariants (organic_skin_pores & avian_podotheca), cross-API compilation of forest_understory.slang (Metal, SPIR-V, HLSL), and arch-guard (<= 25 files); actual GPU runtime remains Apple Metal-only (M4 Pro).",
        },
      ],
      result: {
        pt: "Lançamento standalone MIT Plumb v0.1.0 (HEAD be986cbffb) com CI CPU-only verde no GitHub Actions (run 52810211081) e as duas regressões anteriores resolvidas (forest_understory.slang atualizado para 17 args e arch-guard em 25/25 arquivos). Benchmarks reproduzidos localmente no Apple M4 Pro @ 1920×1080 (captura f2533e7093): passe isolado de material único (Cobblestone a 2m) caiu de 0,443 ms (F_v3.5) para 0,213 ms média / 0,218 ms P95 (F_v4) com PSNR 37,61 dB; VRAM caiu 4× (42,67 → 10,67 MB @ 2048px; 2,67 MB @ 1024px); PoCs de biomas completos rodaram em 3,15 ms (Floresta) e 1,56 ms (Alpino).",
        en: "Standalone MIT release Plumb v0.1.0 (HEAD be986cbffb) with green CPU-only GitHub Actions CI (run 52810211081) and both prior regressions resolved (forest_understory.slang updated to 17 args and arch-guard passing at 25/25 files). Benchmarks locally reproduced on Apple M4 Pro @ 1920×1080 (capture commit f2533e7093): isolated single-material near-field pass (Cobblestone at 2m) dropped from 0.443 ms (F_v3.5) to 0.213 ms avg / 0.218 ms P95 (F_v4) at 37.61 dB PSNR; VRAM dropped 4× (42.67 → 10.67 MB @ 2048px; 2.67 MB @ 1024px); full biome PoCs rendered in 3.15 ms (Forest) and 1.56 ms (Alpine).",
      },
      evidenceVerification: {
        pt: "Repositório público MIT SouzaRodrigo61/plumb (release v0.1.0, HEAD be986cbffb, merge-base 689603988d), execução verde do GitHub Actions (run 52810211081), PRs históricos de desenvolvimento preservados em SouzaRodrigo61/bob e 6 renders 1080p reais reproduzidos no Apple M4 Pro (commit f2533e7093) com manifesto SHA-256 e separação explícita entre medições reproduzidas em M4 Pro e registros históricos de PR.",
        en: "Public MIT repository SouzaRodrigo61/plumb (release v0.1.0, HEAD be986cbffb, merge-base 689603988d), green GitHub Actions run (52810211081), historical development PRs preserved on SouzaRodrigo61/bob, and 6 real 1080p renders reproduced on Apple M4 Pro (commit f2533e7093) backed by a SHA-256 manifest and explicit separation between local M4 Pro reproductions and historical PR records.",
      },
      technologies: [
        "Slang (2026.24.2)",
        "Apple Metal 4",
        "Objective-C++",
        "Python",
        "Rust",
        "Rattle (.rt)",
        "GPU BC7 Compression",
        "Visibility Buffer",
        "MaterialX 1.38",
        "SPIR-V / HLSL (compile-verified)",
        "GitHub Actions CI",
      ],
      repositoryUrl: "https://github.com/SouzaRodrigo61/plumb",
      forkAttribution: {
        isFork: false,
        upstreamRepo: "Bndrwe/bob",
        upstreamUrl: "https://github.com/Bndrwe/bob",
        upstreamMergedPrs: 0,
        note: {
          pt: "Repositório open-source MIT independente (SouzaRodrigo61/plumb v0.1.0) evoluído a partir de Bndrwe/bob (MIT, commit base 689603988d) com histórico Git completo, copyright original e arquivo NOTICE preservados; 0 PRs integrados no upstream.",
          en: "Standalone MIT open-source repository (SouzaRodrigo61/plumb v0.1.0) evolved from Bndrwe/bob (MIT, base commit 689603988d) preserving full Git history, original copyright, and NOTICE; 0 PRs merged upstream.",
        },
      },
      repoStats: {
        stars: 0,
        forks: 0,
        verifiedAt: "2026-12-30",
      },
      bobDetail: BOB_FORK_DETAIL,
    },
    {
      id: "case-codemode-cli",
      slug: "codemode-cli",
      group: "systems",
      nature: "open_source_original",
      title: {
        pt: "codemode-cli — Programmatic Tool Calling em Rust + Rhai",
        en: "codemode-cli — Rust + Rhai Programmatic Tool Calling",
      },
      subtitle: {
        pt: "Binário MIT original em Rust (57 commits, 9 suítes de testes e CI verde no GitHub Actions) que colapsa cadeias de operações de agentes em 1 script Rhai sandboxed",
        en: "Original MIT Rust binary (57 commits, 9 test suites, green GitHub Actions CI) collapsing multi-step agent operations into one sandboxed Rhai script",
      },
      organization: {
        pt: "Open Source Original (MIT)",
        en: "Original Open Source (MIT)",
      },
      role: {
        pt: "Criador e Mantenedor",
        en: "Creator & Maintainer",
      },
      period: { pt: "08/2026 – presente", en: "08/2026 – present" },
      status: "VERIFIED",
      summary: {
        pt: "Binário Rust open source de autoria original (MIT, sem processo residente e sem protocolo MCP) que embute o motor de scripts Rhai para executar operações encadeadas de arquivo, busca e shell em uma única chamada sandboxed, com pré-validação AST (codemode check), orçamentos de saída/contexto e filtros de compressão embutidos in-process via fork do RTK.",
        en: "Original open-source MIT Rust binary (zero daemon, zero MCP overhead) embedding the Rhai scripting engine to collapse chained file, search, and shell operations into a single sandboxed invocation, featuring AST static preflight checking (codemode check), output/context budgets, and in-process compression filters via an RTK fork.",
      },
      problem: {
        pt: "Agentes de codificação que executam dezenas de leituras, edições e comandos sequenciais pagam um round-trip de LLM por passo e acumulam ruído bruto de terminal no contexto, enquanto servidores MCP adicionam processos residentes e sobrecarga de protocolo.",
        en: "Coding agents running dozens of sequential file reads, edits, and shell commands incur one LLM round-trip per step and accumulate noisy terminal output in context, while MCP servers add resident processes and protocol overhead.",
      },
      responsibility: {
        pt: "Criação original, arquitetura de sandbox e primitivas em Rust, analisador estático de AST para codemode check, integração in-process dos filtros do RTK, hooks multi-agente (Claude Code, Codex, Grok, OpenCode, Antigravity) e esteira de CI no GitHub Actions.",
        en: "Original design and implementation in Rust: Rhai sandbox and primitives, AST static preflight checker (codemode check), in-process RTK filter integration, multi-agent hooks (Claude Code, Codex, Grok, OpenCode, Antigravity), and GitHub Actions CI.",
      },
      approach: {
        pt: "Empacotou um binário nativo único otimizado para baixa latência de inicialização (LTO, strip, panic=abort) expondo primitivas controladas (read_file, write_file, edit_file, run_shell, grep via walker do ripgrep, glob) sob limites rígidos de saída e lista de bloqueio.",
        en: "Built a single native binary tuned for fast startup (LTO, strip, panic=abort) exposing controlled primitives (read_file, write_file, edit_file, run_shell, ripgrep-based grep, glob) under strict output budgets and denylist guards.",
      },
      architecturalDecisions: [
        {
          pt: "Pré-voo estático via AST do Rhai (codemode check) valida símbolos e sintaxe antes de executar qualquer operação em disco ou shell.",
          en: "Static preflight via Rhai AST (codemode check) validates symbols and syntax before executing any file or shell operation.",
        },
        {
          pt: "Embutiu os filtros do RTK como crate Rust in-process (via fork SouzaRodrigo61/rtk) para evitar spawn de subprocesso por comando.",
          en: "Embedded RTK output filters as an in-process Rust library crate (via fork SouzaRodrigo61/rtk) to avoid per-command subprocess spawn overhead.",
        },
        {
          pt: "Imposição mecânica de limites de contexto (--max-output 1 MiB, --max-context 64 KiB, --strict) e CI automatizado com cargo test --all-targets e cargo clippy -- -D warnings.",
          en: "Enforced hard context/output ceilings (--max-output 1 MiB, --max-context 64 KiB, --strict) with automated GitHub Actions CI running cargo test --all-targets and cargo clippy -- -D warnings.",
        },
      ],
      result: {
        pt: "Repositório público MIT com 57 commits, 12 módulos Rust, 9 suítes de testes de integração e CI verde no GitHub Actions.",
        en: "Public MIT repository with 57 commits, 12 Rust modules, 9 integration test suites, and passing GitHub Actions CI.",
      },
      evidenceVerification: {
        pt: "Repositório público, 57 commits, 9 arquivos de testes de integração e execuções recentes verdes no GitHub Actions verificáveis diretamente em github.com/SouzaRodrigo61/codemode-cli.",
        en: "Public repository, 57 commits, 9 integration test suites, and passing GitHub Actions CI runs verifiable directly at github.com/SouzaRodrigo61/codemode-cli.",
      },
      technologies: [
        "Rust",
        "Rhai",
        "AST Preflight",
        "Sandbox CLI",
        "GitHub Actions CI",
        "AI Agent Tooling",
      ],
      repositoryUrl: "https://github.com/SouzaRodrigo61/codemode-cli",
      repoStats: {
        stars: 0,
        forks: 0,
        verifiedAt: "2026-12-30",
      },
    },
    {
      id: "case-swiftdata-tca",
      slug: "swiftdata-tca",
      group: "systems",
      nature: "open_source_original",
      title: {
        pt: "SwiftDataTCA — Referência iOS Open Source (87 ★ / 12 forks)",
        en: "SwiftDataTCA — Open-Source iOS Reference (87 ★ / 12 forks)",
      },
      subtitle: {
        pt: "Integração entre Apple SwiftData e The Composable Architecture (TCA) com contribuições da comunidade iOS",
        en: "Reference integration between Apple SwiftData and The Composable Architecture (TCA) with merged iOS community PRs",
      },
      organization: {
        pt: "Open Source Original (MIT)",
        en: "Original Open Source (MIT)",
      },
      role: {
        pt: "Criador e Mantenedor",
        en: "Creator & Maintainer",
      },
      period: { pt: "10/2023 – 06/2024", en: "10/2023 – 06/2024" },
      status: "VERIFIED",
      summary: {
        pt: "Repositório de referência open source em Swift/SwiftUI (87 estrelas e 12 forks verificados em 30/12/2026) demonstrando a injeção de dependências do Apple SwiftData (ModelContainer, ModelContext e migrações) dentro do The Composable Architecture (TCA), com PRs da comunidade revisados e integrados.",
        en: "Open-source Swift/SwiftUI reference repository (87 stars and 12 forks verified 2026-12-30) demonstrating how to bridge Apple SwiftData (ModelContainer, ModelContext, and migrations) into The Composable Architecture (TCA) dependency system, with external community PRs reviewed and merged.",
      },
      problem: {
        pt: "Logo após o lançamento do SwiftData (WWDC 2023), faltavam exemplos práticos de como integrar ModelContainer, consultas e migrações ao modelo de injeção de dependências e fluxo unidirecional do TCA.",
        en: "Immediately after SwiftData's WWDC 2023 release, developers lacked practical examples bridging ModelContainer, queries, and schema migrations into TCA's dependency injection and unidirectional state model.",
      },
      responsibility: {
        pt: "Criação original do projeto de referência em Swift/SwiftUI, estruturação da camada de banco de dados/migrações desacoplada para TCA e revisão/merge de pull requests de colaboradores externos da comunidade TCA.",
        en: "Original authoring of the Swift/SwiftUI reference project, structuring the decoupled database/migration layer for TCA, and reviewing/merging pull requests from external TCA community contributors.",
      },
      approach: {
        pt: "Manteve o código intencionalmente enxuto e legível (7 arquivos Swift cobrindo Database, MovieDatabase, migração e views SwiftUI) para servir como referência direta de arquitetura sem ruído de boilerplate.",
        en: "Kept the codebase intentionally compact and readable (7 Swift files covering Database, MovieDatabase, migrations, and SwiftUI views) to serve as a direct architectural reference without boilerplate noise.",
      },
      architecturalDecisions: [
        {
          pt: "Encapsulou acesso ao ModelContext e migrações de schema atrás de dependências TCA testáveis em vez de acoplar diretamente às views.",
          en: "Encapsulated ModelContext access and schema migrations behind injectable TCA dependencies rather than coupling directly to views.",
        },
        {
          pt: "Incorporou evoluções propostas pela comunidade (busca, consulta via @Query em TCA e correção de observação .onChange).",
          en: "Merged community-contributed improvements covering search, @Query integration patterns in TCA, and .onChange observation fixes.",
        },
      ],
      result: {
        pt: "87 estrelas, 12 forks e PRs externos integrados (DandyLyons, leonmtg), verificado via GitHub API em 30/12/2026. Transparentemente posicionado como projeto de referência enxuto (sem suíte XCTest/CI).",
        en: "87 stars, 12 forks, and merged external PRs (DandyLyons, leonmtg), verified via GitHub API on 2026-12-30. Honestly scoped as a compact architectural reference (no XCTest/CI target).",
      },
      evidenceVerification: {
        pt: "87 estrelas, 12 forks, 18 commits, licença MIT e PRs externos integrados verificáveis diretamente em github.com/SouzaRodrigo61/SwiftDataTCA.",
        en: "87 stars, 12 forks, 18 commits, MIT license, and merged external PRs verifiable directly at github.com/SouzaRodrigo61/SwiftDataTCA.",
      },
      technologies: ["Swift", "SwiftUI", "SwiftData", "The Composable Architecture (TCA)"],
      repositoryUrl: "https://github.com/SouzaRodrigo61/SwiftDataTCA",
      repoStats: {
        stars: 87,
        forks: 12,
        verifiedAt: "2026-12-30",
      },
    },
    {
      id: "case-rtk-fork",
      slug: "rtk-fork",
      group: "systems",
      nature: "open_source_fork",
      title: {
        pt: "rtk (Fork Público de rtk-ai/rtk) — API de Biblioteca In-Process",
        en: "rtk (Public Fork of rtk-ai/rtk) — In-Process Rust Library Target",
      },
      subtitle: {
        pt: "Fork Apache-2.0 de rtk-ai/rtk (0 PRs upstream) adicionando target de biblioteca Rust e índice em tempo de compilação para o codemode-cli",
        en: "Apache-2.0 fork of rtk-ai/rtk (0 upstream PRs) adding a Rust library target and compile-time match index for codemode-cli",
      },
      organization: {
        pt: "Open Source — Fork Público de rtk-ai/rtk",
        en: "Open Source — Public Fork of rtk-ai/rtk",
      },
      role: {
        pt: "Mantenedor de Fork Técnico (não autor original)",
        en: "Technical Fork Maintainer (not original author)",
      },
      period: { pt: "08/2026 – 12/2026", en: "08/2026 – 12/2026" },
      status: "VERIFIED",
      summary: {
        pt: "Fork técnico público de rtk-ai/rtk (Apache-2.0) mantido como dependência direta do codemode-cli. Não é criação original nem possui PRs integrados no upstream: concentra 2 commits próprios expondo os filtros do RTK como crate Rust (src/lib.rs + tests/lib_api.rs) e um índice de primeiro termo gerado em build.rs.",
        en: "Public technical fork of rtk-ai/rtk (Apache-2.0) maintained directly as a Rust crate dependency for codemode-cli. Not original authorship and 0 upstream PRs merged: adds 2 custom commits exposing RTK's output filters as an in-process library target (src/lib.rs + tests/lib_api.rs) and a compile-time first-word filter index in build.rs.",
      },
      problem: {
        pt: "O RTK original (rtk-ai/rtk) opera como executável proxy externo; invocá-lo via subprocesso a cada comando dentro do codemode-cli adicionaria overhead de spawn de processo e duplicaria abertura do tracker.",
        en: "Upstream RTK (rtk-ai/rtk) runs as an external proxy binary; spawning it as a subprocess per shell call inside codemode-cli adds process-launch overhead and duplicates tracker initialization.",
      },
      responsibility: {
        pt: "Separação explícita: rtk-ai/rtk é criação de terceiros (>91k estrelas). Minha contribuição limita-se ao fork SouzaRodrigo61/rtk (3 commits à frente na branch develop, 0 PRs upstream), criando a API de biblioteca in-process e a otimização do caminho fallback.",
        en: "Explicit attribution: rtk-ai/rtk is created by third-party authors (91k+ stars). My contribution is strictly limited to fork SouzaRodrigo61/rtk (3 commits ahead on develop, 0 upstream PRs), adding the in-process library API and fallback-path optimization.",
      },
      approach: {
        pt: "Extraiu uma superfície curada de filtros (cargo_test, npx, pnpm_run, make_output, git_*, gh_pr_diff) em src/lib.rs com testes de API dedicados e gerou índice estático em build.rs para evitar recompilação redundante de regexes no caminho fallback.",
        en: "Extracted a curated filters surface (cargo_test, npx, pnpm_run, make_output, git_*, gh_pr_diff) in src/lib.rs with dedicated API tests, and generated a compile-time match index in build.rs to reduce redundant fallback matching work.",
      },
      architecturalDecisions: [
        {
          pt: "Target de biblioteca src/lib.rs (+274 LOC) + tests/lib_api.rs (+85 LOC) permitindo que o codemode-cli importe filtros diretamente em memória.",
          en: "Added library target src/lib.rs (+274 LOC) + tests/lib_api.rs (+85 LOC) so codemode-cli invokes output filters directly in memory.",
        },
        {
          pt: "Índice gerado em build.rs + RegexSet lazy e consolidação de abertura única do tracker SQLite no caminho fallback.",
          en: "Added compile-time build.rs first-word index + lazy RegexSet and single SQLite tracker open on the fallback path.",
        },
      ],
      result: {
        pt: "Fork público funcional consumido diretamente pelo Cargo.toml do codemode-cli como biblioteca Rust in-process, mantendo atribuição explícita ao upstream rtk-ai/rtk.",
        en: "Working public fork consumed directly by codemode-cli's Cargo.toml as an in-process Rust library crate, with explicit upstream attribution to rtk-ai/rtk.",
      },
      evidenceVerification: {
        pt: "Fork, parent rtk-ai/rtk, commits 446a220b6b e a5cbaff6d7 e contagem de 0 PRs upstream verificáveis diretamente em github.com/SouzaRodrigo61/rtk.",
        en: "Fork lineage, parent rtk-ai/rtk, commits 446a220b6b and a5cbaff6d7, and 0 upstream PRs verifiable directly at github.com/SouzaRodrigo61/rtk.",
      },
      technologies: ["Rust", "Cargo Library Crate", "CLI Output Filtering", "build.rs Codegen"],
      repositoryUrl: "https://github.com/SouzaRodrigo61/rtk",
      forkAttribution: {
        isFork: true,
        upstreamRepo: "rtk-ai/rtk",
        upstreamUrl: "https://github.com/rtk-ai/rtk",
        upstreamMergedPrs: 0,
        note: {
          pt: "Fork público de rtk-ai/rtk mantido como dependência de biblioteca do codemode-cli; não é criação original e tem 0 PRs upstream.",
          en: "Public fork of rtk-ai/rtk maintained as a library dependency for codemode-cli; not original authorship and 0 upstream PRs.",
        },
      },
      repoStats: {
        stars: 0,
        forks: 0,
        verifiedAt: "2026-12-30",
      },
    },
  ],
  skillDomains: [
    {
      id: "mobile",
      title: { pt: "Mobile & SDKs", en: "Mobile & SDKs" },
      description: {
        pt: "Atuação comercial contínua em iOS nativo (2021–2025), Flutter e React Native com pontes nativas e SDKs B2B2C. Kotlin/Android restrito a projetos pessoais.",
        en: "Continuous commercial track record in native iOS (2021–2025), Flutter, and React Native with native bridges and B2B2C SDKs. Kotlin/Android strictly in personal repos.",
      },
      items: [
        {
          name: "Swift & UIKit (Storyboard / XIB / ViewCode)",
          context: "commercial_primary",
          tenureOrScope: { pt: "~4,75 anos comerciais (2021–2025)", en: "~4.75 yrs commercial (2021–2025)" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "Combine, Diffable Data Sources & Core Data",
          context: "commercial_primary",
          tenureOrScope: { pt: "Novas features no Loterias Caixa (2022–2025)", en: "New features on Loterias Caixa (2022–2025)" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "VoiceOver & Apple Wallet",
          context: "commercial_primary",
          tenureOrScope: { pt: "Loterias Caixa (2022–2025)", en: "Loterias Caixa (2022–2025)" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "Flutter / Dart (BLoC)",
          context: "commercial_primary",
          tenureOrScope: { pt: "Comercial atual (2026) + startup DivinaPay + bridge PagSeguro", en: "Current commercial (2026) + DivinaPay startup + PagSeguro bridge" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "React Native (TypeScript & iOS Native Modules)",
          context: "commercial_primary",
          tenureOrScope: { pt: "~1,5 ano comercial (Natura 2021, SDK B2B2C 2026)", en: "~1.5 yrs commercial (Natura 2021, B2B2C SDK 2026)" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "SwiftUI",
          context: "commercial_secondary",
          tenureOrScope: { pt: "Transição no PagSeguro (2021–2022) + OSS", en: "PagSeguro transition (2021–2022) + OSS" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "The Composable Architecture (TCA) & SwiftData",
          context: "project_oss",
          tenureOrScope: { pt: "Open source (SwiftDataTCA — 87 ★ / 12 forks)", en: "Open source (SwiftDataTCA — 87 ★ / 12 forks)" },
          status: "VERIFIED",
        },
        {
          name: "Kotlin / Android (projetos pessoais)",
          context: "project_oss",
          tenureOrScope: { pt: "Somente repositórios pessoais (0 anos comerciais)", en: "Personal repositories only (0 commercial yrs)" },
          status: "VERIFIED",
        },
      ],
    },
    {
      id: "backend",
      title: { pt: "Backend & Dados", en: "Backend & Data" },
      description: {
        pt: "Base comercial em Java corporativo, modernização de mainframe e Node.js; atuação comercial recente em .NET Core; Rust e PostgreSQL aplicados em produtos próprios, startup e open source.",
        en: "Commercial foundation in enterprise Java, mainframe modernization, and Node.js; recent commercial .NET Core work; Rust and PostgreSQL across own products, startup, and open source.",
      },
      items: [
        {
          name: "Java (Quarkus, Spring Batch, Java 6–8)",
          context: "commercial_primary",
          tenureOrScope: { pt: "~4,75 anos comerciais (2016–2021)", en: "~4.75 yrs commercial (2016–2021)" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "COBOL / Natural / JCL / Mainframe",
          context: "commercial_primary",
          tenureOrScope: { pt: "~4,5 anos comerciais (2016–2020)", en: "~4.5 yrs commercial (2016–2020)" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "Node.js / TypeScript",
          context: "commercial_secondary",
          tenureOrScope: { pt: "~2 anos comerciais (BB 2018–2019, Natura 2021)", en: "~2 yrs commercial (BB 2018–2019, Natura 2021)" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: ".NET Core / C#",
          context: "commercial_secondary",
          tenureOrScope: { pt: "Contribuição comercial recente (<1 ano, 2026)", en: "Recent commercial contribution (<1 yr, 2026)" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "Hyperledger Fabric & CouchDB",
          context: "commercial_secondary",
          tenureOrScope: { pt: "Banco do Brasil SBP (2018–2019)", en: "Banco do Brasil SBP (2018–2019)" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "Rust (Axum, Salvo, tokio-postgres, CLI)",
          context: "project_oss",
          tenureOrScope: { pt: "~3 anos em startup (DivinaPay), produto (Kernos), voluntariado e OSS", en: "~3 yrs across startup (DivinaPay), product (Kernos), volunteer & OSS" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "PostgreSQL (multi-tenant) & Supabase",
          context: "project_oss",
          tenureOrScope: { pt: "DivinaPay, Kernos e gestão multi-tenant voluntária", en: "DivinaPay, Kernos, and volunteer multi-tenant system" },
          status: "COMMERCIAL_RECORD",
        },
      ],
    },
    {
      id: "web",
      title: { pt: "Web & Frontend", en: "Web & Frontend" },
      description: {
        pt: "TypeScript e Angular em entregas bancárias; React, Next.js e Svelte 5 em deep linking comercial, produtos próprios e sistemas voluntários.",
        en: "TypeScript and Angular across banking engagements; React, Next.js, and Svelte 5 across commercial deep linking, own products, and volunteer systems.",
      },
      items: [
        {
          name: "TypeScript & Tailwind CSS",
          context: "commercial_primary",
          tenureOrScope: { pt: "Comercial (2021, 2026) + produtos próprios", en: "Commercial (2021, 2026) + own products" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "Angular 8 & AngularJS",
          context: "commercial_primary",
          tenureOrScope: { pt: "~4,5 anos comerciais (2016–2020)", en: "~4.5 yrs commercial (2016–2020)" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "React & Next.js",
          context: "commercial_secondary",
          tenureOrScope: { pt: "Deep links comerciais (2026) + Kernos e app voluntário", en: "Commercial deep links (2026) + Kernos & volunteer app" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "Svelte 5",
          context: "project_oss",
          tenureOrScope: { pt: "Painel operacional da DivinaPay (2024–2025)", en: "DivinaPay operations dashboard (2024–2025)" },
          status: "COMMERCIAL_RECORD",
        },
      ],
    },
    {
      id: "systems_ai",
      title: {
        pt: "Engenharia Orientada a Testes, Sistemas & GPU",
        en: "Spec-Driven Tooling, Systems & GPU",
      },
      description: {
        pt: "Ferramentas de automação e agentes sob especificação e testes, CLI em Rust/Rhai e motor procedural em Slang/Metal no Plumb v0.1.0.",
        en: "Test-verified agentic tooling governed by specs, Rust/Rhai CLI engineering, and procedural Slang/Metal GPU engine work in Plumb v0.1.0.",
      },
      items: [
        {
          name: "Engenharia Orientada a Especificações & Agentes (Claude Code, Codex, Grok Build, OpenCode)",
          context: "commercial_primary",
          tenureOrScope: { pt: "Fluxo diário sob especificação, revisão e testes", en: "Daily workflow under specs, review, and automated tests" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "Programmatic Tool Calling & Sandbox (codemode-cli, Rhai)",
          context: "project_oss",
          tenureOrScope: { pt: "Open source original (MIT, CI verde)", en: "Original open source (MIT, green CI)" },
          status: "VERIFIED",
        },
        {
          name: "Slang Shaders, Apple Metal 4 & Compiladores de Domínio (.mat.pipe / DAG)",
          context: "project_oss",
          tenureOrScope: { pt: "Plumb v0.1.0 (SouzaRodrigo61/plumb, MIT, CI CPU verde; runtime Metal M4 Pro)", en: "Plumb v0.1.0 (SouzaRodrigo61/plumb, MIT, green CPU CI; Metal M4 Pro runtime)" },
          status: "VERIFIED",
        },
        {
          name: "Compressão de Contexto In-Process (fork rtk)",
          context: "project_oss",
          tenureOrScope: { pt: "Fork público de rtk-ai/rtk (0 PRs upstream)", en: "Public fork of rtk-ai/rtk (0 upstream PRs)" },
          status: "VERIFIED",
        },
      ],
    },
    {
      id: "infra_quality",
      title: { pt: "Infraestrutura, Observabilidade & Qualidade", en: "Infrastructure, Observability & Quality" },
      description: {
        pt: "Telemetria de produção, feature flags remotas, testes automatizados e entrega contínua em ambientes corporativos e self-hosted.",
        en: "Production telemetry, remote feature flags, automated testing, and continuous delivery across enterprise and self-hosted environments.",
      },
      items: [
        {
          name: "Datadog (RUM & Logs)",
          context: "commercial_primary",
          tenureOrScope: { pt: "Flutter & React Native (2026)", en: "Flutter & React Native (2026)" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "OpenFeature / Feature Toggles",
          context: "commercial_primary",
          tenureOrScope: { pt: "PagSeguro (2021–2022) & Fintech (2026)", en: "PagSeguro (2021–2022) & Fintech (2026)" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "Maestro e2e & Testes Unitários",
          context: "commercial_primary",
          tenureOrScope: { pt: "App & SDKs mobile (2026)", en: "Mobile app & SDKs (2026)" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "GitHub Actions & Bitrise CI/CD",
          context: "commercial_primary",
          tenureOrScope: { pt: "Comercial (2021–2026) & OSS", en: "Commercial (2021–2026) & OSS" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "Docker, Kubernetes, Rancher, OpenShift & Jenkins",
          context: "commercial_primary",
          tenureOrScope: { pt: "Banco do Brasil (2018–2020)", en: "Banco do Brasil (2018–2020)" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "AWS & Elasticsearch / Kibana",
          context: "commercial_secondary",
          tenureOrScope: { pt: "Banco do Brasil & Natura (2019–2021)", en: "Banco do Brasil & Natura (2019–2021)" },
          status: "COMMERCIAL_RECORD",
        },
        {
          name: "Cloudflare Workers, Coolify & VPS Autogerenciada",
          context: "project_oss",
          tenureOrScope: { pt: "Kernos, DivinaPay e plataforma voluntária", en: "Kernos, DivinaPay, and volunteer platform" },
          status: "VERIFIED",
        },
      ],
    },
  ],
  education: [
    {
      id: "pos-mobile-ucb",
      title: {
        pt: "Pós-graduação em Desenvolvimento Mobile",
        en: "Postgraduate Degree in Mobile Development",
      },
      institution: "Universidade Católica de Brasília (UCB)",
      period: "2019 – 2021",
      completed: true,
      optionalForConciseCv: false,
      status: "COMMERCIAL_RECORD",
    },
    {
      id: "bacharelado-si-projecao",
      title: {
        pt: "Bacharelado em Sistemas de Informação",
        en: "B.Sc. in Information Systems",
      },
      institution: "Centro Universitário Projeção",
      period: "2016 – 2019",
      completed: true,
      optionalForConciseCv: false,
      status: "COMMERCIAL_RECORD",
    },
    {
      id: "ciclo-basico-cc-ucb",
      title: {
        pt: "Ciência da Computação (Ciclo Básico / Fundamentos)",
        en: "Computer Science (Foundations / Basic Cycle)",
      },
      institution: "Universidade Católica de Brasília (UCB)",
      period: "2014 – 2015",
      completed: false,
      optionalForConciseCv: true,
      status: "COMMERCIAL_RECORD",
    },
  ],
  languages: [
    {
      id: "pt",
      name: { pt: "Português", en: "Portuguese" },
      level: { pt: "Nativo", en: "Native" },
      status: "COMMERCIAL_RECORD",
    },
    {
      id: "en",
      name: { pt: "Inglês", en: "English" },
      level: {
        pt: "Intermediário (leitura e escrita técnica)",
        en: "Intermediate (technical reading & writing)",
      },
      status: "COMMERCIAL_RECORD",
    },
  ],
  contact: {
    email: "souza.rodrigo61@gmail.com",
    noPublicCvPdf: true,
    cvPolicyNote: {
      pt: "Por privacidade, o currículo em PDF não fica exposto em rota pública — solicite diretamente por e-mail informando a vaga ou o contexto.",
      en: "For privacy, PDF resumes are not hosted on public URLs — request a copy directly via email with role or team context.",
    },
    mailtoSubjects: {
      general: {
        pt: "Contato — Rodrigo Souza",
        en: "Contact — Rodrigo Souza",
      },
      cv: {
        pt: "Solicitação de CV — Rodrigo Souza",
        en: "CV Request — Rodrigo Souza",
      },
      advisory: {
        pt: "Conversa sobre consultoria técnica pontual",
        en: "Inquiry — Selective Technical Advisory",
      },
    },
    mailtoBodies: {
      general: {
        pt: "Olá Rodrigo,\n\nContexto / oportunidade:\n",
        en: "Hi Rodrigo,\n\nRole / context:\n",
      },
      cv: {
        pt: "Olá Rodrigo,\n\nGostaria de receber seu CV atualizado (PT ou EN).\nEmpresa / vaga / contexto:\n",
        en: "Hi Rodrigo,\n\nI would like to request your updated CV (EN or PT).\nCompany / role / context:\n",
      },
      advisory: {
        pt: "O que você quer resolver (1 parágrafo):\n\nStack ou app envolvido:\n\nPrazo que você tem em mente:\n",
        en: "What you are looking to solve (1 paragraph):\n\nStack or app involved:\n\nTarget timeline:\n",
      },
    },
    ctaLabels: {
      contact: { pt: "Entrar em contato", en: "Get in touch" },
      requestCv: { pt: "Solicitar CV por e-mail", en: "Request CV via email" },
      advisory: { pt: "Consultoria técnica", en: "Technical advisory" },
    },
  },
  advisory: {
    eyebrow: {
      pt: "Consultoria técnica pontual · Mobile, Fintech & Engenharia sob Testes",
      en: "Selective Technical Advisory · Mobile, Fintech & Test-Verified Tooling",
    },
    headline: {
      pt: "Diagnóstico e arquitetura sênior,",
      en: "Senior diagnostics and architecture,",
    },
    headlineMuted: {
      pt: "com escopo fechado e sob disponibilidade.",
      en: "scoped in writing and subject to availability.",
    },
    intro: {
      pt: "Além da atuação em engenharia de produto, aceito conversas pontuais para diagnóstico arquitetural em mobile (iOS, Flutter, React Native), desenho de SDKs B2B2C e estruturação de fluxos de engenharia orientados a especificações e testes — sempre mediante disponibilidade de agenda.",
      en: "Alongside product engineering work, I take on selective, fixed-scope technical advisory in mobile architecture (iOS, Flutter, React Native), B2B2C SDK design, and spec-driven, test-verified engineering workflows — subject to schedule availability.",
    },
    availabilityNotice: {
      pt: "Disponibilidade limitada e avaliada caso a caso; sem conflito com compromissos ativos.",
      en: "Limited availability evaluated case by case, with zero conflict against active commitments.",
    },
    offers: [
      {
        id: "mobile-audit",
        title: {
          pt: "Diagnóstico de arquitetura mobile",
          en: "Mobile architecture diagnostics",
        },
        audience: {
          pt: "Flutter, iOS (Swift) ou React Native em produção",
          en: "Production Flutter, iOS (Swift), or React Native apps",
        },
        description: {
          pt: "Análise objetiva de concorrência de estado, gargalos de estabilidade, observabilidade (RUM/logs) e esteira de release, gerando um plano priorizado de correções sem reescritas desnecessárias.",
          en: "Focused review of state concurrency, stability bottlenecks, observability (RUM/logs), and release pipelines, producing a prioritized remediation plan without unnecessary rewrites.",
        },
        deliverable: {
          pt: "Relatório técnico escrito, plano por prioridade e sessão de alinhamento com o time.",
          en: "Written technical report, prioritized action plan, and team walkthrough session.",
        },
      },
      {
        id: "b2b2c-sdk",
        title: {
          pt: "Arquitetura de SDK para parceiros (B2B2C)",
          en: "Partner SDK architecture (B2B2C)",
        },
        audience: {
          pt: "Produtos embarcados em aplicativos de terceiros",
          en: "Products embedded inside third-party mobile apps",
        },
        description: {
          pt: "Apoio arquitetural em contratos de integração React Native e Flutter, isolamento de falhas do app hospedeiro, proteção de dados sensíveis, controle remoto por feature flags e automação de publicação.",
          en: "Architectural guidance on React Native and Flutter integration contracts, host-app fault isolation, sensitive-data protection, remote feature-flag controls, and automated package publishing.",
        },
        deliverable: {
          pt: "Documento de arquitetura, revisão de fronteiras técnicas e acompanhamento por marcos.",
          en: "Architecture blueprint, boundary review, and milestone check-ins.",
        },
      },
      {
        id: "spec-driven-workflow",
        title: {
          pt: "Engenharia orientada a especificações e testes",
          en: "Spec-driven, test-verified engineering workflows",
        },
        audience: {
          pt: "Times que usam agentes de IA e precisam de previsibilidade",
          en: "Teams using coding agents seeking repeatable quality",
        },
        description: {
          pt: "Estruturação de guardrails mecânicos, especificação antes do código, verificação independente e automação de contexto (experiência prática com codemode-cli e arquitetura governada por testes).",
          en: "Establishing mechanical guardrails, spec-before-code workflows, independent verification, and context discipline backed by hands-on tooling (codemode-cli and test-governed architecture).",
        },
        deliverable: {
          pt: "Diagnóstico do fluxo atual, guia enxuto de operação e revisão inicial com o time.",
          en: "Workflow audit, lean operating playbook, and initial team review.",
        },
      },
      {
        id: "legacy-modernization",
        title: {
          pt: "Estratégia de modernização incremental",
          en: "Incremental modernization strategy",
        },
        audience: {
          pt: "Apps UIKit/MVC ou backends legados em operação",
          en: "Live legacy UIKit/MVC apps or enterprise backends",
        },
        description: {
          pt: "Definição de fronteiras strangler-fig para evoluir bases legadas sem interromper entregas de negócio — combinando experiência em Loterias Caixa (MVC + novas features MVVM/Combine) e Banco do Brasil (COBOL → Quarkus/Spring Batch).",
          en: "Strangler-fig boundary design to modernize live codebases without freezing delivery — drawing on Loterias Caixa (MVC core + MVVM/Combine features) and Banco do Brasil (COBOL → Quarkus/Spring Batch).",
        },
        deliverable: {
          pt: "Mapa de fronteiras, sequência de migração por risco e revisão de primeiros PRs.",
          en: "Boundary map, risk-ordered migration sequence, and early PR reviews.",
        },
      },
    ],
    workingPrinciples: [
      {
        title: { pt: "Escopo escrito antes do início", en: "Written scope upfront" },
        detail: {
          pt: "Entregáveis, fronteiras e o que fica fora do combinado ficam explícitos antes de começar.",
          en: "Deliverables, boundaries, and explicit exclusions agreed in writing before starting.",
        },
      },
      {
        title: { pt: "Evidência técnica verificável", en: "Verifiable technical evidence" },
        detail: {
          pt: "Recomendações baseadas em código, telemetria e testes reais — sem promessas genéricas.",
          en: "Recommendations grounded in real code, telemetry, and tests — never generic slides.",
        },
      },
      {
        title: { pt: "Transferência para o time interno", en: "Handover to your internal team" },
        detail: {
          pt: "O objetivo é aumentar a autonomia da sua equipe, nunca criar dependência externa.",
          en: "Every engagement aims to leave your internal team more autonomous, never dependent.",
        },
      },
      {
        title: { pt: "Agenda seletiva e transparente", en: "Selective, transparent scheduling" },
        detail: {
          pt: "Avaliação direta de disponibilidade e compatibilidade de conflito antes de qualquer proposta.",
          en: "Direct availability and conflict check before issuing any proposal.",
        },
      },
    ],
    proofPoints: [
      {
        metric: { pt: "10+ anos", en: "10+ years" },
        description: {
          pt: "Em engenharia de software para bancos, fintechs e apps de missão crítica: Caixa, Banco do Brasil, PagSeguro e Natura.",
          en: "In software engineering for banks, fintechs, and mission-critical apps: Caixa, Banco do Brasil, PagSeguro, and Natura.",
        },
        status: "COMMERCIAL_RECORD",
      },
      {
        metric: { pt: "RN & Flutter SDK", en: "RN & Flutter SDK" },
        description: {
          pt: "Entrega de SDK white-label B2B2C nas duas stacks com observabilidade Datadog, feature flags remotas e testes e2e.",
          en: "Delivered a B2B2C white-label SDK across both stacks with Datadog observability, remote feature flags, and e2e tests.",
        },
        status: "COMMERCIAL_RECORD",
      },
      {
        metric: { pt: "87 ★ · CI Verde", en: "87 ★ · Green CI" },
        description: {
          pt: "Referência pública open source em iOS (SwiftDataTCA), binário Rust/Rhai (codemode-cli) e produto próprio no ar (Kernos).",
          en: "Public iOS open-source reference (SwiftDataTCA), Rust/Rhai CLI (codemode-cli), and live own product (Kernos).",
        },
        status: "VERIFIED",
      },
    ],
  },
};

const TECH_TRANSLATIONS_EN: Readonly<Record<string, string>> = {
  "MVC (base legada)": "MVC (legacy base)",
  "MVVM (novas features)": "MVVM (new features)",
  "Sustentação de Sistemas Legados": "Legacy Systems Support",
  "Kotlin / Android (projetos pessoais)": "Kotlin / Android (personal projects)",
  "Engenharia Orientada a Especificações & Agentes (Claude Code, Codex, Grok Build, OpenCode)":
    "Spec-Driven Engineering & Agent Tooling (Claude Code, Codex, Grok Build, OpenCode)",
  "Slang Shaders, Apple Metal 4 & Compiladores de Domínio (.mat.pipe / DAG)":
    "Slang Shaders, Apple Metal 4 & Domain Compilers (.mat.pipe / DAG)",
  "Compressão de Contexto In-Process (fork rtk)":
    "In-Process Context Compression (rtk fork)",
  "Maestro e2e & Testes Unitários": "Maestro E2E & Unit Tests",
  "Maestro e2e": "Maestro E2E",
  "Cloudflare Workers, Coolify & VPS Autogerenciada":
    "Cloudflare Workers, Coolify & Self-Hosted VPS",
};

export function localizeTech(label: string, locale: Locale): string {
  if (locale === "pt") return label;
  return TECH_TRANSLATIONS_EN[label] ?? label;
}

export function getLocalized(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export function getCaseStudiesByGroup(
  group: CaseStudyGroup,
): readonly CaseStudy[] {
  return CANONICAL_PROFILE.caseStudies.filter((item) => item.group === group);
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CANONICAL_PROFILE.caseStudies.find((item) => item.slug === slug);
}

export function getAllCaseStudySlugs(): readonly string[] {
  return CANONICAL_PROFILE.caseStudies.map((item) => item.slug);
}

export function getCaseStudyPath(slug: string, locale: Locale): string {
  return locale === "en" ? `/en/projects/${slug}` : `/projects/${slug}`;
}

export function getContactMailto(
  locale: Locale,
  kind: "general" | "cv" | "advisory" = "general",
): string {
  const subject = encodeURIComponent(
    CANONICAL_PROFILE.contact.mailtoSubjects[kind][locale],
  );
  const body = encodeURIComponent(
    CANONICAL_PROFILE.contact.mailtoBodies[kind][locale],
  );
  return `mailto:${CANONICAL_PROFILE.contact.email}?subject=${subject}&body=${body}`;
}
