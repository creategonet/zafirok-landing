import type { Language } from "./i18n";

type Text = Record<Language, string>;

/**
 * Programele Zafirok. Site-ul promovează numai `business` (factory.zafirok.com)
 * și `accounting`; `auto` și `construction` sunt site-uri aparte, cu link numai
 * în subsol. Prețurile de aici intră în datele pentru motoarele de căutare.
 */
export const programs: Record<"business" | "accounting" | "auto" | "construction", { name: string; url: Text }> = {
  business: {
    name: "Zafirok CRM + ERP",
    url: { ro: "https://factory.zafirok.com/ro", ru: "https://factory.zafirok.com/ru", en: "https://factory.zafirok.com/" },
  },
  accounting: {
    name: "Zafirok Accounting",
    url: { ro: "https://accounting.zafirok.com/", ru: "https://accounting.zafirok.com/ru", en: "https://accounting.zafirok.com/en" },
  },
  auto: {
    name: "Zafirok Auto Service",
    url: { ro: "https://auto.zafirok.com/ro", ru: "https://auto.zafirok.com/ru", en: "https://auto.zafirok.com/en" },
  },
  construction: {
    name: "Zafirok Construction",
    url: { ro: "https://construction.zafirok.com/", ru: "https://construction.zafirok.com/", en: "https://construction.zafirok.com/" },
  },
};
