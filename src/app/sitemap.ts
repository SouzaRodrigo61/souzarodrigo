import type { MetadataRoute } from "next";
import {
  CANONICAL_PROFILE,
  SITE_URL,
  getCaseStudyPath,
} from "@/data/canonical";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${CANONICAL_PROFILE.auditedAt}T00:00:00.000Z`);

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1.0,
      alternates: {
        languages: {
          "pt-BR": SITE_URL,
          en: `${SITE_URL}/en`,
        },
      },
    },
    {
      url: `${SITE_URL}/en`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.95,
      alternates: {
        languages: {
          "pt-BR": SITE_URL,
          en: `${SITE_URL}/en`,
        },
      },
    },
    {
      url: `${SITE_URL}/consultoria`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: {
          "pt-BR": `${SITE_URL}/consultoria`,
          en: `${SITE_URL}/en/consultoria`,
        },
      },
    },
    {
      url: `${SITE_URL}/en/consultoria`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.65,
      alternates: {
        languages: {
          "pt-BR": `${SITE_URL}/consultoria`,
          en: `${SITE_URL}/en/consultoria`,
        },
      },
    },
  ];

  const caseStudyRoutes: MetadataRoute.Sitemap =
    CANONICAL_PROFILE.caseStudies.flatMap((study) => {
      const ptUrl = `${SITE_URL}${getCaseStudyPath(study.slug, "pt")}`;
      const enUrl = `${SITE_URL}${getCaseStudyPath(study.slug, "en")}`;

      return [
        {
          url: ptUrl,
          lastModified,
          changeFrequency: "monthly" as const,
          priority: 0.85,
          alternates: {
            languages: {
              "pt-BR": ptUrl,
              en: enUrl,
            },
          },
        },
        {
          url: enUrl,
          lastModified,
          changeFrequency: "monthly" as const,
          priority: 0.8,
          alternates: {
            languages: {
              "pt-BR": ptUrl,
              en: enUrl,
            },
          },
        },
      ];
    });

  return [...coreRoutes, ...caseStudyRoutes];
}
