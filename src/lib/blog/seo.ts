import type { Metadata } from "next";
import { languages, localizedPath, type Language } from "@/lib/i18n";
import { ORGANIZATION, organization } from "@/lib/schema";
import { locales, pageUrl, SITE_URL } from "@/lib/seo";
import { articlePath, BLOG_PATH } from "./articles";
import { blogCopy } from "./copy";
import type { ArticleEntry, ArticleText } from "./types";

export const articleUrl = (entry: ArticleEntry, language: Language) => SITE_URL + articlePath(entry, language);

export function articleAlternates(entry: ArticleEntry): Record<string, string> {
  return { ...Object.fromEntries(languages.map((language) => [language, articleUrl(entry, language)])), "x-default": articleUrl(entry, "ro") };
}

const shareImage = (entry: ArticleEntry, language: Language) => ({ url: `${SITE_URL}/blog/${language}/share/${entry.id}.jpg`, width: 1200, height: 630 });

export function articleMetadata(entry: ArticleEntry, text: ArticleText, language: Language): Metadata {
  const url = articleUrl(entry, language);
  const image = { ...shareImage(entry, language), alt: text.title };
  return {
    title: text.seoTitle,
    description: text.description,
    alternates: { canonical: url, languages: articleAlternates(entry) },
    openGraph: {
      type: "article", siteName: "Zafirok", title: text.title, description: text.description, url, locale: locales[language],
      alternateLocale: languages.filter((other) => other !== language).map((other) => locales[other]),
      publishedTime: entry.publishAt, modifiedTime: entry.updatedAt ?? entry.publishAt, images: [image],
    },
    twitter: { card: "summary_large_image", title: text.title, description: text.description, images: [image] },
  };
}

/** Datele structurate ale articolului: numai ce se vede în pagină. */
export function articleSchema(entry: ArticleEntry, text: ArticleText, language: Language): object {
  const url = articleUrl(entry, language);
  const image = shareImage(entry, language);
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        headline: text.title,
        description: text.description,
        image: image.url,
        inLanguage: language,
        datePublished: entry.publishAt,
        dateModified: entry.updatedAt ?? entry.publishAt,
        articleSection: blogCopy[language].topics[entry.topic],
        author: { "@type": "Organization", name: blogCopy[language].article.author, url: SITE_URL + localizedPath("/despre", language) },
        publisher: { "@id": ORGANIZATION },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Zafirok", item: pageUrl("home", language) },
          { "@type": "ListItem", position: 2, name: blogCopy[language].nav, item: SITE_URL + localizedPath(BLOG_PATH, language) },
          { "@type": "ListItem", position: 3, name: text.title, item: url },
        ],
      },
    ],
  };
}
