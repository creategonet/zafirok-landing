import type { MetadataRoute } from "next";
import { publishedArticles } from "@/lib/blog/articles";
import { articleAlternates, articleUrl } from "@/lib/blog/seo";
import { languages } from "@/lib/i18n";
import { pageAlternates, pages, pageUrl, type PageId } from "@/lib/seo";

// Articolele programate intră aici la ora lor; Google citește harta rar, deci nu i se dă o copie veche.
export const dynamic = "force-dynamic";

/** Fiecare pagină, în fiecare limbă, cu legătura către celelalte două. */
export default function sitemap(): MetadataRoute.Sitemap {
  const articles = publishedArticles().flatMap((entry) =>
    languages.map((language) => ({
      url: articleUrl(entry, language),
      lastModified: entry.updatedAt ?? entry.publishAt,
      alternates: { languages: articleAlternates(entry) },
    })),
  );
  const fixed = (Object.keys(pages) as PageId[]).flatMap((page) =>
    languages.map((language) => ({
      url: pageUrl(page, language),
      alternates: { languages: pageAlternates(page) },
    })),
  );
  return [...fixed, ...articles];
}
