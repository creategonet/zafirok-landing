import type { MetadataRoute } from "next";
import { languages } from "@/lib/i18n";
import { pageAlternates, pages, pageUrl, type PageId } from "@/lib/seo";

/** Fiecare pagină, în fiecare limbă, cu legătura către celelalte două. */
export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(pages) as PageId[]).flatMap((page) =>
    languages.map((language) => ({
      url: pageUrl(page, language),
      alternates: { languages: pageAlternates(page) },
    })),
  );
}
