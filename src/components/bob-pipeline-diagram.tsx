import type { BobForkDetail, Locale } from "@/data/canonical";

interface BobPipelineDiagramProps {
  detail: BobForkDetail;
  locale: Locale;
}

export function BobPipelineDiagram({
  detail,
  locale,
}: BobPipelineDiagramProps) {
  const isEn = locale === "en";

  return (
    <div className="space-y-5 rounded-xl border border-zinc-800 bg-[#111114] p-5 sm:p-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-base font-semibold tracking-[-0.015em] text-zinc-50">
          {isEn
            ? "Plumb v0.1.0 Procedural GPU Pipeline"
            : "Diagrama do Pipeline GPU Procedural do Plumb v0.1.0"}
        </h3>
        <span className="font-mono text-xs text-zinc-400">
          slangc {detail.captureEnvironment.slangcVersion} · Metal 4 (M4 Pro) ·{" "}
          {isEn ? "CPU CI Green" : "CI CPU Verde"}
        </span>
      </div>

      {/* Responsive Flow Diagram: 4-Stage Pipeline */}
      <div className="grid gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-stretch">
        {/* Stage 1: Authoring */}
        <div className="flex flex-col justify-start gap-3 rounded-lg border border-zinc-800 bg-[#09090b] p-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-emerald-400">
              {isEn ? "Inputs (Zero PNGs)" : "Entradas (Zero PNGs)"}
            </div>
            <div className="text-sm font-semibold text-zinc-50">
              Blender / MaterialX &amp; .mat.pipe
            </div>
          </div>
          <ul className="space-y-1.5 font-mono text-xs text-zinc-300">
            <li className="rounded bg-zinc-900 px-2 py-1">
              {isEn ? ".mat.pipe (57 recipes)" : ".mat.pipe (57 receitas)"}
            </li>
            <li className="rounded bg-zinc-900 px-2 py-1">
              {isEn ? "31 Slang archetypes" : "31 arquétipos Slang"}
            </li>
            <li className="rounded bg-zinc-900 px-2 py-1">
              Blender / .mtlx 1.38
            </li>
            <li className="rounded bg-zinc-900 px-2 py-1">
              BiomeRecipe (304B)
            </li>
          </ul>
        </div>

        {/* Connector 1 */}
        <div
          aria-hidden="true"
          className="flex items-center justify-center text-zinc-400"
        >
          <svg
            className="h-5 w-5 rotate-90 lg:rotate-0"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M4 10H16M16 10L11.5 5.5M16 10L11.5 14.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Stage 2: Compilers */}
        <div className="flex flex-col justify-start gap-3 rounded-lg border border-zinc-800 bg-[#09090b] p-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-emerald-400">
              {isEn ? "Compilers" : "Compiladores"}
            </div>
            <div className="text-sm font-semibold text-zinc-50">
              Slang Transpiler &amp; .mat.pipe
            </div>
          </div>
          <ul className="space-y-1.5 font-mono text-xs text-zinc-300">
            <li className="rounded bg-zinc-900 px-2 py-1">
              ./plumb CLI + mat_pipe.py
            </li>
            <li className="rounded bg-zinc-900 px-2 py-1">
              blend_to_slang.py
            </li>
            <li className="rounded bg-zinc-900 px-2 py-1">
              deform_stamp (48B ABI)
            </li>
          </ul>
        </div>

        {/* Connector 2 */}
        <div
          aria-hidden="true"
          className="flex items-center justify-center text-zinc-400"
        >
          <svg
            className="h-5 w-5 rotate-90 lg:rotate-0"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M4 10H16M16 10L11.5 5.5M16 10L11.5 14.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Stage 3: F_v4 GPU Pipeline */}
        <div className="flex flex-col justify-start gap-3 rounded-lg border border-emerald-500/30 bg-[#09090b] p-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-emerald-400">
              {isEn ? "Procedural GPU" : "GPU Procedural"}
            </div>
            <div className="text-sm font-semibold text-zinc-50">
              F_v4 Pipeline (Metal + BC7)
            </div>
          </div>
          <ul className="space-y-1.5 font-mono text-xs text-zinc-300">
            <li className="rounded bg-zinc-900 px-2 py-1">
              BRDF LUT 64×64 (8 KB)
            </li>
            <li className="rounded bg-zinc-900 px-2 py-1">
              GPU BC7 Mode 6 (10.67 MB)
            </li>
            <li className="rounded bg-zinc-900 px-2 py-1">
              64-bit VisBuffer + 8×8 Tile
            </li>
            <li className="rounded bg-zinc-900 px-2 py-1">
              GeologyField + Skirt Blend
            </li>
          </ul>
        </div>

        {/* Connector 3 */}
        <div
          aria-hidden="true"
          className="flex items-center justify-center text-zinc-400"
        >
          <svg
            className="h-5 w-5 rotate-90 lg:rotate-0"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M4 10H16M16 10L11.5 5.5M16 10L11.5 14.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Stage 4: Cross-Target Compilation */}
        <div className="flex flex-col justify-start gap-3 rounded-lg border border-zinc-800 bg-[#09090b] p-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-emerald-400">
              {isEn ? "Cross-Target Slang" : "Alvos Multi-API Slang"}
            </div>
            <div className="text-sm font-semibold text-zinc-50">
              {isEn ? "Shader Targets" : "Compilação de Shaders"}
            </div>
          </div>
          <div className="space-y-2 text-xs">
            <div className="rounded border border-emerald-500/30 bg-emerald-950/25 px-2.5 py-1.5">
              <div className="font-mono font-semibold text-emerald-300">
                Metal MSL / .metallib
              </div>
              <div className="text-[11px] text-zinc-300">
                {isEn
                  ? "Runtime validated on M4 Pro"
                  : "Validado em runtime no M4 Pro"}
              </div>
            </div>
            <div className="rounded border border-zinc-800 bg-zinc-900/90 px-2.5 py-1.5">
              <div className="font-mono font-medium text-zinc-200">
                Vulkan SPIR-V &amp; D3D12 HLSL
              </div>
              <div className="text-[11px] text-zinc-400">
                {isEn
                  ? "Compile-verified in CPU CI only"
                  : "Apenas compilação verificada no CI CPU"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Explicit Scope Footnote */}
      <p className="border-t border-zinc-800/80 pt-3 text-xs leading-relaxed text-zinc-400">
        {detail.captureEnvironment.executionScopeNote[locale]}
      </p>
    </div>
  );
}
