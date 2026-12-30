"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { Locale } from "@/data/canonical";

interface SiteHeaderProps {
  locale: Locale;
  displayName: string;
  cvMailto: string;
  isHome?: boolean;
  altLocaleHref?: string;
}

export function SiteHeader({
  locale,
  displayName,
  cvMailto,
  isHome = true,
  altLocaleHref,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isEn = locale === "en";
  const homeHref = isEn ? "/en" : "/";
  const prefix = isHome ? "" : homeHref;
  const ptHref = isEn ? (altLocaleHref ?? "/") : (isHome ? "/" : undefined);
  const enHref = isEn ? (isHome ? "/en" : undefined) : (altLocaleHref ?? "/en");

  const navItems = isEn
    ? [
        { href: `${prefix}#experience`, label: "Experience" },
        { href: `${prefix}#projects`, label: "Projects" },
        { href: `${prefix}#open-source`, label: "Open Source" },
        { href: `${prefix}#skills`, label: "Skills" },
        { href: `${prefix}#contact`, label: "Contact" },
      ]
    : [
        { href: `${prefix}#experiencia`, label: "Experiência" },
        { href: `${prefix}#projetos`, label: "Projetos" },
        { href: `${prefix}#open-source`, label: "Open Source" },
        { href: `${prefix}#competencias`, label: "Competências" },
        { href: `${prefix}#contato`, label: "Contato" },
      ];

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-zinc-50 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-zinc-950"
      >
        {isEn ? "Skip to main content" : "Pular para o conteúdo principal"}
      </a>

      <header className="sticky top-0 z-40 border-b border-zinc-800/90 bg-[#09090b]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href={homeHref}
            className="shrink-0 text-sm font-semibold tracking-[-0.02em] text-zinc-50 transition-colors hover:text-emerald-400"
          >
            {displayName}
          </Link>

          <nav
            aria-label={isEn ? "Primary navigation" : "Navegação principal"}
            className="hidden items-center gap-6 md:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-zinc-400 transition-colors hover:text-zinc-50"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <div
              role="group"
              aria-label={isEn ? "Language switcher" : "Seletor de idioma"}
              className="inline-flex items-center rounded-md border border-zinc-800 bg-[#111114] p-0.5 text-xs font-medium"
            >
              {isEn ? (
                <>
                  <Link
                    href={ptHref ?? "/"}
                    hrefLang="pt-BR"
                    className="rounded px-2 py-1 text-zinc-400 transition-colors hover:text-zinc-100"
                  >
                    PT
                  </Link>
                  <span
                    aria-current="page"
                    className="rounded bg-zinc-800 px-2 py-1 text-zinc-50"
                  >
                    EN
                  </span>
                </>
              ) : (
                <>
                  <span
                    aria-current="page"
                    className="rounded bg-zinc-800 px-2 py-1 text-zinc-50"
                  >
                    PT
                  </span>
                  <Link
                    href={enHref ?? "/en"}
                    hrefLang="en"
                    className="rounded px-2 py-1 text-zinc-400 transition-colors hover:text-zinc-100"
                  >
                    EN
                  </Link>
                </>
              )}
            </div>

            <a
              href={cvMailto}
              className="hidden items-center rounded-md border border-zinc-700 bg-[#111114] px-3.5 py-1.5 text-xs font-medium text-zinc-100 transition-colors hover:border-emerald-400/50 hover:text-emerald-300 sm:inline-flex"
            >
              {isEn ? "Request CV" : "Solicitar CV"}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                menuOpen
                  ? isEn
                    ? "Close navigation menu"
                    : "Fechar menu de navegação"
                  : isEn
                    ? "Open navigation menu"
                    : "Abrir menu de navegação"
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-800 bg-[#111114] text-zinc-200 transition-colors hover:border-zinc-700 hover:text-zinc-50 md:hidden"
            >
              {menuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div
            id="mobile-nav-drawer"
            className="border-t border-zinc-800 bg-[#09090b] px-4 py-4 md:hidden"
          >
            <nav
              aria-label={isEn ? "Mobile navigation" : "Navegação mobile"}
              className="flex flex-col gap-1"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-[#111114] hover:text-zinc-50"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={cvMailto}
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-md bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                {isEn ? "Request CV via email" : "Solicitar CV por e-mail"}
              </a>
            </nav>
          </div>
        ) : null}
      </header>
    </>
  );
}
