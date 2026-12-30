"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { Locale } from "@/data/canonical";

interface CopyEmailButtonProps {
  email: string;
  locale: Locale;
}

export function CopyEmailButton({ email, locale }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const isEn = locale === "en";

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={
        copied
          ? isEn
            ? `Copied: ${email}`
            : `Copiado: ${email}`
          : isEn
            ? `Copy email: ${email}`
            : `Copiar e-mail: ${email}`
      }
      className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-[#09090b] px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-zinc-50"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-emerald-300">
            {isEn ? "Copied" : "Copiado"}
          </span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>{isEn ? "Copy email" : "Copiar e-mail"}</span>
        </>
      )}
    </button>
  );
}
