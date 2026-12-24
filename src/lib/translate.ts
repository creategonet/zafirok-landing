import type { Language } from "./i18n";
import { legalEn, legalRu, type LegalText } from "./translations/legal";
import { siteEn, siteRu, type SiteStrings, type SiteText } from "./translations/site";

/** Textele componentelor din browser, numai pentru limba paginii. Româna e chiar cheia. */
export function siteStrings(language: Language): SiteStrings | null {
  return language === "ru" ? siteRu : language === "en" ? siteEn : null;
}

/** Traducerea pentru componentele de pe server, inclusiv paginile juridice. */
export function translator(language: Language): (text: SiteText | LegalText) => string {
  if (language === "ro") return (text) => text;
  const strings: Record<string, string> = language === "ru" ? { ...siteRu, ...legalRu } : { ...siteEn, ...legalEn };
  return (text) => strings[text];
}
