import Link from "next/link";
import {
  CANONICAL_PROFILE,
  getContactMailto,
  type Locale,
} from "@/data/canonical";

interface SiteFooterProps {
  locale: Locale;
  altLocaleHref?: string;
}

export function SiteFooter({ locale, altLocaleHref }: SiteFooterProps) {
  const isEn = locale === "en";
  const { identity, publicLinks, contact } = CANONICAL_PROFILE;
  const cvMailto = getContactMailto(locale, "cv");
  const advisoryHref = isEn ? "/en/consultoria" : "/consultoria";
  const switchHref = altLocaleHref ?? (isEn ? "/" : "/en");

  return (
    <footer className="border-t border-zinc-800/90 py-8 text-xs text-zinc-400">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-medium text-zinc-200">{identity.fullName}</span>
          <span aria-hidden="true" className="text-zinc-600">
            ·
          </span>
          <span>{identity.location.display[locale]}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <a href={cvMailto} className="hover:text-emerald-400">
            {contact.ctaLabels.requestCv[locale]}
          </a>
          <a
            href={publicLinks.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-100"
          >
            GitHub
          </a>
          <a
            href={publicLinks.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-100"
          >
            LinkedIn
          </a>
          <Link href={advisoryHref} className="hover:text-zinc-100">
            {contact.ctaLabels.advisory[locale]}
          </Link>
          <Link href={switchHref} className="hover:text-emerald-400">
            {isEn ? "Português (PT-BR)" : "English (EN)"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
