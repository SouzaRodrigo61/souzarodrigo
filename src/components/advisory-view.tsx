import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { CopyEmailButton } from "@/components/copy-email-button";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  CANONICAL_PROFILE,
  getContactMailto,
  type Locale,
} from "@/data/canonical";

export function AdvisoryView({ locale }: { locale: Locale }) {
  const isEn = locale === "en";
  const { identity, publicLinks, advisory, contact } = CANONICAL_PROFILE;
  const advisoryMailto = getContactMailto(locale, "advisory");
  const cvMailto = getContactMailto(locale, "cv");
  const homeHref = isEn ? "/en" : "/";
  const altLocaleHref = isEn ? "/consultoria" : "/en/consultoria";

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <SiteHeader
        locale={locale}
        displayName={identity.displayName}
        cvMailto={cvMailto}
        isHome={false}
        altLocaleHref={altLocaleHref}
      />

      <main
        id="main-content"
        className="mx-auto max-w-5xl space-y-16 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <header className="space-y-6 border-b border-zinc-800 pb-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={homeHref}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 hover:text-emerald-300 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>
                {isEn ? "Back to portfolio" : "Voltar ao portfólio"}
              </span>
            </Link>
            <Link
              href={altLocaleHref}
              className="text-xs font-medium text-zinc-400 hover:text-zinc-100"
            >
              {isEn ? "Ver em Português" : "Read in English"}
            </Link>
          </div>

          <p className="text-sm font-medium text-zinc-400">
            {advisory.eyebrow[locale]}
          </p>

          <h1 className="text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-zinc-50 sm:text-5xl">
            {advisory.headline[locale]}{" "}
            <span className="text-zinc-400">
              {advisory.headlineMuted[locale]}
            </span>
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-zinc-300">
            {advisory.intro[locale]}
          </p>

          <p className="text-sm text-zinc-400">
            {advisory.availabilityNotice[locale]}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={advisoryMailto}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-zinc-50 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 sm:w-auto"
            >
              <Mail className="h-4 w-4" />
              <span>
                {isEn
                  ? "Discuss scope via email"
                  : "Conversar sobre escopo por e-mail"}
              </span>
            </a>
            <a
              href={cvMailto}
              className="inline-flex w-full items-center justify-center rounded-md border border-zinc-700 bg-[#111114] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 sm:w-auto"
            >
              {contact.ctaLabels.requestCv[locale]}
            </a>
            <CopyEmailButton email={identity.email} locale={locale} />
          </div>
        </header>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-50">
            {isEn ? "Where I can help" : "Onde posso ajudar"}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {advisory.offers.map((offer) => (
              <article
                key={offer.id}
                className="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-[#111114] p-6 transition-colors hover:border-zinc-700"
              >
                <h3 className="text-lg font-semibold text-zinc-50">
                  {offer.title[locale]}
                </h3>
                <p className="text-xs font-medium text-emerald-400">
                  {offer.audience[locale]}
                </p>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {offer.description[locale]}
                </p>
                <p className="mt-auto border-t border-zinc-800/80 pt-3 text-xs leading-relaxed text-zinc-400">
                  <span className="font-medium text-zinc-200">
                    {isEn ? "Deliverable: " : "Entrega: "}
                  </span>
                  {offer.deliverable[locale]}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-50">
            {isEn ? "How I work" : "Como trabalho"}
          </h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {advisory.workingPrinciples.map((item) => (
              <li
                key={item.title.en}
                className="rounded-xl border border-zinc-800 bg-[#111114] p-5"
              >
                <div className="text-sm font-semibold text-zinc-100">
                  {item.title[locale]}
                </div>
                <div className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                  {item.detail[locale]}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-50">
            {isEn ? "Track record" : "Histórico verificável"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {advisory.proofPoints.map((proof) => (
              <div
                key={proof.metric.en}
                className="space-y-2 rounded-xl border border-zinc-800 bg-[#111114] p-5"
              >
                <div className="text-lg font-semibold text-emerald-400 tabular-nums">
                  {proof.metric[locale]}
                </div>
                <div className="text-sm leading-relaxed text-zinc-300">
                  {proof.description[locale]}
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-zinc-400">
            {isEn ? "Also built " : "Também construí o "}
            <a
              className="text-emerald-400 underline underline-offset-4 hover:text-emerald-300"
              href={publicLinks.kernos.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Kernos
            </a>{" "}
            {isEn
              ? "(mobile-first inventory & WMS)."
              : "(controle de estoque e WMS no celular)."}
          </p>
        </section>
      </main>

      <SiteFooter locale={locale} altLocaleHref={altLocaleHref} />
    </div>
  );
}
