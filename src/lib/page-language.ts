import { notFound } from "next/navigation";
import { isLanguage, type Language } from "./i18n";

export type LanguageParams = { params: Promise<{ lang: string }> };

/** Limba din adresa paginii (`app/[lang]`). */
export async function pageLanguage(params: LanguageParams["params"]): Promise<Language> {
  const { lang } = await params;
  return isLanguage(lang) ? lang : notFound();
}
