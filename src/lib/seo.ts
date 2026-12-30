import type { Metadata } from "next";
import {
  CANONICAL_PROFILE,
  SITE_URL,
  getCaseStudyPath,
  localizeTech,
  type CaseStudy,
  type Locale,
} from "@/data/canonical";

const KEYWORDS_BY_LOCALE: Record<Locale, string[]> = {
  pt: [
    "Rodrigo Souza",
    "Rodrigo Santos de Souza",
    "Engenheiro de Software Sênior",
    "Senior Software Engineer",
    "Desenvolvedor Full-Stack Sênior",
    "Desenvolvedor Backend Sênior",
    "Desenvolvedor Mobile Sênior",
    "iOS Developer",
    "Swift",
    "UIKit",
    "Combine",
    "Flutter",
    "React Native",
    "SDKs B2B2C",
    "Java Quarkus",
    "Spring Batch",
    "Node.js",
    "TypeScript",
    "Next.js",
    "Rust",
    "PostgreSQL",
    "Datadog",
    "Fintech",
    "Engenharia Orientada a Especificações",
    "Brasília",
  ],
  en: [
    "Rodrigo Souza",
    "Rodrigo Santos de Souza",
    "Senior Software Engineer",
    "Full-Stack Engineer",
    "Backend Engineer",
    "Mobile Systems Engineer",
    "iOS Engineer",
    "Swift",
    "UIKit",
    "Combine",
    "Flutter",
    "React Native",
    "White-Label B2B2C SDK",
    "Java Quarkus",
    "Spring Batch",
    "Node.js",
    "TypeScript",
    "Next.js",
    "Rust",
    "PostgreSQL",
    "Datadog",
    "Fintech",
    "Spec-Driven Engineering",
    "Slang Shaders",
    "Apple Metal",
  ],
};

const OG_IMAGE_URL = `${SITE_URL}/opengraph-image`;

function buildOgImages(alt: string) {
  return [
    {
      url: OG_IMAGE_URL,
      width: 1200,
      height: 630,
      alt,
    },
  ];
}

export function buildHomeMetadata(locale: Locale): Metadata {
  const { identity, positioning } = CANONICAL_PROFILE;
  const isEn = locale === "en";
  const canonicalPath = isEn ? "/en" : "/";
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;

  const title = isEn
    ? `${identity.displayName} — ${positioning.primaryHeadline.en}`
    : `${identity.displayName} — ${positioning.primaryHeadline.pt}`;

  const description = positioning.summary[locale];

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: KEYWORDS_BY_LOCALE[locale],
    authors: [{ name: identity.fullName, url: SITE_URL }],
    creator: identity.fullName,
    alternates: {
      canonical: canonicalPath,
      languages: {
        "pt-BR": "/",
        en: "/en",
        "x-default": "/",
      },
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "profile",
      url: canonicalUrl,
      siteName: isEn
        ? `${identity.displayName} — Engineering Portfolio`
        : `${identity.displayName} — Portfólio de Engenharia`,
      title,
      description,
      locale: isEn ? "en_US" : "pt_BR",
      alternateLocale: isEn ? ["pt_BR"] : ["en_US"],
      images: buildOgImages(title),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}

export function buildCaseStudyMetadata(
  study: CaseStudy,
  locale: Locale,
): Metadata {
  const { identity } = CANONICAL_PROFILE;
  const isEn = locale === "en";
  const ptPath = getCaseStudyPath(study.slug, "pt");
  const enPath = getCaseStudyPath(study.slug, "en");
  const canonicalPath = isEn ? enPath : ptPath;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;

  const title = `${study.title[locale]} | ${identity.displayName}`;
  const description = study.summary[locale];
  const localizedKeywords = [
    identity.displayName,
    study.organization[locale],
    ...study.technologies.map((tech) => localizeTech(tech, locale)),
  ];

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: localizedKeywords,
    alternates: {
      canonical: canonicalPath,
      languages: {
        "pt-BR": ptPath,
        en: enPath,
        "x-default": ptPath,
      },
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      siteName: isEn
        ? `${identity.displayName} — Engineering Portfolio`
        : `${identity.displayName} — Portfólio de Engenharia`,
      title,
      description,
      locale: isEn ? "en_US" : "pt_BR",
      alternateLocale: isEn ? ["pt_BR"] : ["en_US"],
      images: buildOgImages(title),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}

export function buildAdvisoryMetadata(locale: Locale = "pt"): Metadata {
  const { identity, advisory } = CANONICAL_PROFILE;
  const isEn = locale === "en";
  const canonicalPath = isEn ? "/en/consultoria" : "/consultoria";
  const url = `${SITE_URL}${canonicalPath}`;
  const title = isEn
    ? `Selective Technical Advisory: Mobile, Fintech & AI | ${identity.displayName}`
    : `Consultoria técnica pontual: mobile, fintech e IA | ${identity.displayName}`;
  const description = advisory.intro[locale];

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: KEYWORDS_BY_LOCALE[locale],
    alternates: {
      canonical: canonicalPath,
      languages: {
        "pt-BR": "/consultoria",
        en: "/en/consultoria",
        "x-default": "/consultoria",
      },
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "website",
      url,
      siteName: isEn
        ? `${identity.displayName} — Engineering Portfolio`
        : `${identity.displayName} — Portfólio de Engenharia`,
      title,
      description,
      locale: isEn ? "en_US" : "pt_BR",
      alternateLocale: isEn ? ["pt_BR"] : ["en_US"],
      images: buildOgImages(title),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}

export function buildRootJsonLd() {
  const {
    identity,
    publicLinks,
    positioning,
    education,
    caseStudies,
    auditedAt,
  } = CANONICAL_PROFILE;

  const personId = `${SITE_URL}/#person`;
  const profilePageId = `${SITE_URL}/#profilepage`;

  const ossCases = caseStudies.filter(
    (study) =>
      study.nature === "open_source_original" ||
      study.nature === "open_source_standalone" ||
      study.nature === "open_source_fork",
  );

  const softwareNodes = ossCases.map((study) => {
    const isLightFork = study.slug === "rtk-fork";
    return {
      "@type": "SoftwareSourceCode",
      "@id": `${SITE_URL}/projects/${study.slug}#software`,
      name: study.title.en,
      description: study.summary.en,
      url: `${SITE_URL}/projects/${study.slug}`,
      codeRepository: study.repositoryUrl,
      programmingLanguage: study.technologies.map((tech) =>
        localizeTech(tech, "en"),
      ),
      ...(isLightFork
        ? { contributor: { "@id": personId } }
        : { author: { "@id": personId } }),
      ...(study.forkAttribution
        ? { isBasedOn: study.forkAttribution.upstreamUrl }
        : {}),
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: identity.fullName,
        alternateName: identity.displayName,
        url: SITE_URL,
        email: `mailto:${identity.email}`,
        jobTitle: positioning.primaryHeadline.en,
        description: positioning.summary.en,
        address: {
          "@type": "PostalAddress",
          addressLocality: identity.location.city,
          addressRegion: identity.location.region,
          addressCountry: "BR",
        },
        sameAs: [publicLinks.github.url, publicLinks.linkedin.url],
        knowsLanguage: ["pt-BR", "en"],
        knowsAbout: [
          "iOS Development",
          "Swift",
          "UIKit",
          "Combine",
          "Flutter",
          "React Native",
          "White-Label Mobile SDKs",
          "Java Quarkus",
          "Spring Batch",
          "Node.js",
          "TypeScript",
          "React",
          "Next.js",
          "Rust",
          "PostgreSQL Multi-Tenant Architecture",
          "Datadog Observability",
          "Fintech Systems",
          "Slang Shaders",
          "Apple Metal",
          "Spec-Driven Software Engineering",
        ],
        alumniOf: education
          .filter((item) => item.completed)
          .map((item) => ({
            "@type": "EducationalOrganization",
            name: item.institution,
          })),
      },
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: SITE_URL,
        name: `${identity.displayName} — ${positioning.primaryHeadline.en}`,
        inLanguage: ["pt-BR", "en"],
        dateModified: auditedAt,
        mainEntity: { "@id": personId },
        hasPart: softwareNodes.map((node) => ({ "@id": node["@id"] })),
      },
      ...softwareNodes,
    ],
  };
}

export function buildCaseStudyJsonLd(study: CaseStudy, locale: Locale) {
  const path = getCaseStudyPath(study.slug, locale);
  const url = `${SITE_URL}${path}`;
  const personId = `${SITE_URL}/#person`;

  const isCodeProject = Boolean(study.repositoryUrl);
  const isLightFork = study.slug === "rtk-fork";
  const personRef = {
    "@id": personId,
    "@type": "Person",
    name: CANONICAL_PROFILE.identity.fullName,
  };

  return {
    "@context": "https://schema.org",
    "@type": isCodeProject ? "SoftwareSourceCode" : "TechArticle",
    name: study.title[locale],
    headline: study.title[locale],
    description: study.summary[locale],
    url,
    inLanguage: locale === "en" ? "en" : "pt-BR",
    ...(isLightFork ? { contributor: personRef } : { author: personRef }),
    keywords: study.technologies
      .map((tech) => localizeTech(tech, locale))
      .join(", "),
    ...(study.repositoryUrl ? { codeRepository: study.repositoryUrl } : {}),
    ...(study.forkAttribution
      ? { isBasedOn: study.forkAttribution.upstreamUrl }
      : {}),
  };
}
