import type { Language } from "./i18n";

/**
 * Adresele și prețurile produselor Zafirok, într-un singur loc. Prețurile sunt
 * cele de pe paginile produselor, verificate la data de mai jos; când se schimbă
 * acolo, se schimbă și aici.
 */
export const PRICES_CHECKED = "2026-12-24";

type Text = Record<Language, string>;

const everyLanguage = (url: string): Text => ({ ro: url, ru: url, en: url });
const auto = (path = ""): Text => ({
  ro: `https://auto.zafirok.com/ro${path}`,
  ru: `https://auto.zafirok.com/ru${path}`,
  en: `https://auto.zafirok.com/en${path}`,
});
const business = (path = ""): Text => ({
  ro: `https://factory.zafirok.com/ro${path}`,
  ru: `https://factory.zafirok.com/ru${path}`,
  en: `https://factory.zafirok.com${path || "/"}`,
});

export type ModuleId = "business" | "construction" | "auto" | "accounting";

export const modules: Record<ModuleId, { name: string; url: Text; price: Text; monthlyUsd: { amount: number; per: "month" | "user" | "company" }[] }> = {
  business: {
    name: "Zafirok CRM + ERP",
    url: business(),
    price: { ro: "de la 9 $ pe lună", ru: "от $9 в месяц", en: "from $9 a month" },
    monthlyUsd: [{ amount: 9, per: "month" }],
  },
  construction: {
    name: "Zafirok Construction",
    url: everyLanguage("https://construction.zafirok.com/"),
    price: { ro: "de la 19 $ pe lună", ru: "от $19 в месяц", en: "from $19 a month" },
    monthlyUsd: [{ amount: 19, per: "month" }],
  },
  auto: {
    name: "Zafirok Auto Service",
    url: auto(),
    price: { ro: "de la 19 $ pe lună", ru: "от $19 в месяц", en: "from $19 a month" },
    monthlyUsd: [{ amount: 19, per: "month" }],
  },
  accounting: {
    name: "Zafirok Accounting",
    url: { ro: "https://accounting.zafirok.com/", ru: "https://accounting.zafirok.com/ru", en: "https://accounting.zafirok.com/en" },
    price: {
      ro: "3 $ pe utilizator + 1 $ pe companie, pe lună",
      ru: "$3 за пользователя + $1 за компанию в месяц",
      en: "$3 per user + $1 per company a month",
    },
    monthlyUsd: [{ amount: 3, per: "user" }, { amount: 1, per: "company" }],
  },
};

export type Field = { label: Text; url: Text };

const autoField = (slug: string, ro: string, ru: string, en: string): Field => ({
  label: { ro, ru, en },
  url: auto(`/industries/${slug}`),
});
const businessField = (slug: string, ro: string, ru: string, en: string): Field => ({
  label: { ro, ru, en },
  url: business(`/industries/${slug}`),
});

/** Domeniile cu pagină proprie pe site-urile produselor. */
export const autoFields: Field[] = [
  autoField("auto-service", "Service auto", "Автосервис", "Auto repair shop"),
  autoField("tire-service", "Vulcanizare", "Шиномонтаж", "Tyre service"),
  autoField("bodywork-painting", "Tinichigerie și vopsitorie", "Кузовной ремонт и покраска", "Bodywork and painting"),
  autoField("detailing", "Detailing", "Детейлинг", "Detailing"),
  autoField("trucks", "Service camioane", "Сервис грузовиков", "Truck service"),
  autoField("buses", "Service autobuze", "Сервис автобусов", "Bus service"),
  autoField("motorcycles", "Service motociclete", "Мотосервис", "Motorcycle service"),
  autoField("tuning", "Tuning", "Тюнинг", "Tuning"),
  autoField("agricultural-equipment", "Utilaje agricole", "Сельхозтехника", "Farm machinery"),
  autoField("special-equipment", "Tehnică specială", "Спецтехника", "Special machinery"),
  autoField("cranes", "Macarale", "Краны", "Cranes"),
  autoField("bobcat", "Bobcat și utilaje compacte", "Bobcat и мини-техника", "Bobcat and compact machinery"),
];

export const productionFields: Field[] = [
  businessField("furniture", "Mobilă la comandă", "Мебель на заказ", "Custom furniture"),
  businessField("custom-kitchens", "Bucătării la comandă", "Кухни на заказ", "Custom kitchens"),
  businessField("windows", "Ferestre", "Окна", "Windows"),
  businessField("gates-fences", "Porți și garduri", "Ворота и заборы", "Gates and fences"),
  businessField("sandwich-panels", "Panouri sandwich", "Сэндвич-панели", "Sandwich panels"),
  businessField("modular-houses", "Case modulare", "Модульные дома", "Modular houses"),
  businessField("equipment", "Echipamente", "Оборудование", "Equipment"),
  businessField("factory", "Fabrici și producție", "Производство", "Factories and production"),
];

export const serviceFields: Field[] = [
  businessField("dental-clinic", "Clinici dentare", "Стоматологии", "Dental clinics"),
  businessField("dental-laboratory", "Laboratoare dentare", "Зуботехнические лаборатории", "Dental laboratories"),
  businessField("clinic", "Clinici", "Клиники", "Clinics"),
  businessField("beauty", "Saloane beauty", "Салоны красоты", "Beauty salons"),
  businessField("cleaning", "Curățătorii și cleaning", "Химчистки и клининг", "Dry cleaning and cleaning"),
  businessField("auto-glass", "Geamuri auto", "Автостёкла", "Auto glass"),
  businessField("real-estate", "Imobiliare", "Недвижимость", "Real estate"),
  businessField("marketing", "Marketing", "Маркетинг", "Marketing"),
];

/** Pentru cine nu își găsește domeniul: varianta de bază a programului. */
export const standardField = businessField("standard", "Alt domeniu", "Другая сфера", "Another field");
