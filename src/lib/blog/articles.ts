import "server-only";
import entries from "@/content/blog/index.json";
import pictures from "@/content/blog/pictures.json";
import { languages, localizedPath, type Language } from "@/lib/i18n";
import type { ArticleEntry, ArticleText } from "./types";

export const BLOG_PATH = "/blog";

const all = entries as ArticleEntry[];

/** Ora de acum; `BLOG_NOW` o mută numai la încercările de pe calculator, niciodată pe site-ul adevărat. */
function now(): number {
  const tried = process.env.VERCEL ? NaN : Date.parse(process.env.BLOG_NOW ?? "");
  return Number.isNaN(tried) ? Date.now() : tried;
}

export const isOut = (entry: ArticleEntry) => Date.parse(entry.publishAt) <= now();

/** Articolele apărute, cele noi întâi. */
export function publishedArticles(): ArticleEntry[] {
  return all.filter(isOut).sort((a, b) => b.publishAt.localeCompare(a.publishAt));
}

/** Articolul de la o adresă, numai dacă a apărut. */
export function findArticle(language: Language, slug: string): ArticleEntry | null {
  const entry = all.find((item) => item.texts[language].slug === slug);
  return entry && isOut(entry) ? entry : null;
}

export async function articleText(id: string, language: Language): Promise<ArticleText> {
  return (await import(`@/content/blog/${id}/${language}.json`)).default as ArticleText;
}

export function articlePath(entry: ArticleEntry, language: Language): string {
  return localizedPath(`${BLOG_PATH}/${entry.texts[language].slug}`, language);
}

/** Aceeași pagină în celelalte limbi, pentru „RO / RU / EN” din meniu. */
export function articlePaths(entry: ArticleEntry): Record<Language, string> {
  return Object.fromEntries(languages.map((language) => [language, articlePath(entry, language)])) as Record<Language, string>;
}

/** Adresa unui articol pomenit în alt text. Unul care încă nu a apărut nu primește link. */
export function articlePathById(id: string, language: Language): string | null {
  const entry = all.find((item) => item.id === id);
  return entry && isOut(entry) ? articlePath(entry, language) : null;
}

/** Ce mai e de citit: aceeași temă întâi, apoi cele noi. */
export function relatedArticles(entry: ArticleEntry, count = 3): ArticleEntry[] {
  const others = publishedArticles().filter((item) => item.id !== entry.id);
  return [...others.filter((item) => item.topic === entry.topic), ...others.filter((item) => item.topic !== entry.topic)].slice(0, count);
}

export type Size = { width: number; height: number };

export function pictureSize(language: Language, name: string): Size {
  const size = (pictures as Record<string, number[]>)[`${language}/${name}`];
  if (!size) throw new Error(`Lipsește captura ${language}/${name}`);
  return { width: size[0], height: size[1] };
}
