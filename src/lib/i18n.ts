/**
 * Limbile site-ului. Fiecare limbă are adresele ei, ca Google și ceilalți să o
 * poată citi separat: româna fără prefix (`/produse`), rusa și engleza sub
 * `/ru` și `/en`. Toate paginile stau în `app/[lang]`; adresele românești ajung
 * acolo prin rescrierile din `next.config.ts`.
 */
export const languages = ["ro", "ru", "en"] as const;
export type Language = (typeof languages)[number];

/** Limba aleasă de vizitator. O citește și `next.config.ts`, pentru prima pagină. */
export const LANGUAGE_COOKIE = "zafirok_language";

export const languageNames: Record<Language, string> = {
  ro: "Română",
  ru: "Русский",
  en: "English",
};

export function isLanguage(value: string): value is Language {
  return (languages as readonly string[]).includes(value);
}

/** Adresa unei pagini, dată fără prefix (`/contact`, `/#ecosistem`), într-o limbă. */
export function localizedPath(path: string, language: Language): string {
  if (language === "ro") return path;
  return `/${language}${path === "/" || path.startsWith("/#") ? path.slice(1) : path}`;
}

/**
 * Adresa fără limbă. Pe server o pagină românească se vede ca `/ro/produse`,
 * în browser ca `/produse`; aici ies la fel, deci HTML-ul nu diferă.
 */
export function pathWithoutLanguage(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  return first && isLanguage(first) ? `/${rest.join("/")}` : pathname;
}
