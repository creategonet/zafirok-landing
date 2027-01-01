import type { Language } from "./i18n";

type Text = Record<Language, string>;

/**
 * Două drumuri spre contul nou, fără nicio întrebare între ele:
 * - un domeniu apăsat pleacă direct, iar Factory îi pornește modulele obișnuite;
 *   o firmă de contabilitate pleacă spre accounting.zafirok.com/signup;
 * - lista „Alege ce-ți trebuie” nu ține cont de domeniu și pleacă numai cu ce e bifat.
 * Alegerile merg spre factory.zafirok.com în adresa `/setup?…`.
 *
 * Perechea acestui tabel stă în depozitul Factory (`lib/signup-setup.ts`), iar
 * prețurile în `lib/billing/plans.ts` de acolo. Un nume nou se adaugă ÎNTÂI în
 * Factory, apoi aici: numele necunoscute sunt ignorate acolo.
 */
const FACTORY = process.env.NEXT_PUBLIC_FACTORY_ORIGIN || "https://factory.zafirok.com";
const ACCOUNTING = process.env.NEXT_PUBLIC_ACCOUNTING_ORIGIN || "https://accounting.zafirok.com";

/**
 * Prețurile din listă, în dolari. Aceleași ca în programe. `program` e pachetul de
 * bază, pe lună; `siteYear` site-ul, pe an. Restul prețurilor sunt numai în `home-copy.ts`.
 */
export const PRICE = { program: 9, finance: 5, siteYear: 12 };
export const ACCOUNTING_PRICE = { user: 3, company: 1 };
/** Câte produse ține depozitul gratuit. */
export const FREE_PRODUCTS = 10;

/**
 * Modulele, cu cuvinte pe care omul le știe.
 *
 * `program`: face parte din pachetul de bază. `extra`: se plătește peste el.
 * `alone`: se poate cumpăra și singur, fără pachet.
 */
export const MODULES = {
  site: { kind: "alone", name: { ro: "Site web", ru: "Сайт", en: "Website" } },
  crm: { kind: "program", name: { ro: "CRM", ru: "CRM", en: "CRM" } },
  orders: { kind: "program", name: { ro: "Comenzi", ru: "Заказы", en: "Manage orders" } },
  finance: { kind: "alone", name: { ro: "Finanțe", ru: "Финансы", en: "Finances" } },
  warehouse: { kind: "alone", name: { ro: "Depozit", ru: "Склад", en: "Warehouse" } },
  schedule: { kind: "program", name: { ro: "Programări", ru: "Запись клиентов", en: "Appointments" } },
  bookings: { kind: "program", name: { ro: "Rezervări online", ru: "Онлайн-бронь", en: "Online bookings" } },
  production: { kind: "program", name: { ro: "Producție", ru: "Производство", en: "Production" } },
  routes: { kind: "extra", name: { ro: "Preluări și livrări", ru: "Забор и доставка", en: "Pickups and deliveries" } },
  products: { kind: "program", name: { ro: "Catalog de produse", ru: "Каталог товаров", en: "Product catalog" } },
  documents: { kind: "program", name: { ro: "Contracte și oferte", ru: "Договоры и сметы", en: "Contracts and offers" } },
  seo: { kind: "program", name: { ro: "Poziții în Google", ru: "Позиции в Google", en: "Google ranking" } },
} as const satisfies Record<string, { kind: "program" | "extra" | "alone"; name: Text }>;
export type ModuleId = keyof typeof MODULES;

/** Cele două alegeri mari din „Alege ce-ți trebuie”. CRM-ul vine cu clienți și comenzi. */
export const MAIN = ["site", "crm"] as const satisfies readonly ModuleId[];
/** Celelalte din listă, în ordinea din pagină. Restul modulelor țin de un domeniu și vin odată cu el. */
export const MORE = ["finance", "warehouse", "schedule", "seo"] as const satisfies readonly ModuleId[];
const LISTED: readonly ModuleId[] = [...MAIN, ...MORE];

/** Nume scoase din listă, care mai vin din „Schimbă” sau din browser → ce le ține locul. */
const REPLACED: Record<string, ModuleId> = { orders: "crm", clients: "crm", team: "crm", bookings: "schedule" };

/** `extras`: ce îi e propriu domeniului, arătat pe primul ecran lângă modulele de bază. */
const type = (ro: string, ru: string, en: string, ...extras: ModuleId[]) => ({ name: { ro, ru, en }, extras });

/** Domeniile, în ordinea din pagină. */
export const TYPES = {
  furniture: type("Mobilă la comandă", "Мебель на заказ", "Custom furniture", "production"),
  construction: type("Construcții și renovări", "Строительство и ремонт", "Construction and renovation", "documents"),
  auto: type("Service auto", "Автосервис", "Auto repair", "schedule", "bookings"),
  beauty: type("Salon de frumusețe", "Салон красоты", "Beauty salon", "schedule", "bookings"),
  windows: type("Ferestre și uși", "Окна и двери", "Windows and doors", "production"),
  cleaning: type("Curățenie", "Клининг", "Cleaning", "schedule", "bookings"),
  dental: type("Clinică dentară", "Стоматология", "Dental clinic", "schedule", "bookings"),
  accounting: type("Firmă de contabilitate", "Бухгалтерская фирма", "Accounting firm"),
  factory: type("Fabrică, producție", "Фабрика, производство", "Factory, manufacturing", "production"),
  courses: type("Cursuri și lecții", "Курсы и уроки", "Courses and lessons", "schedule", "bookings"),
  "real-estate": type("Imobiliare", "Недвижимость", "Real estate", "products", "schedule"),
  kitchens: type("Bucătării la comandă", "Кухни на заказ", "Custom kitchens", "production"),
  roofing: type("Acoperișuri și fațade", "Кровля и фасады", "Roofing and facades", "documents"),
  concrete: type("Betonare și pavaj", "Бетонные работы и брусчатка", "Concrete and paving", "documents"),
  gates: type("Porți și garduri", "Ворота и заборы", "Gates and fences", "production"),
  modular: type("Case modulare", "Модульные дома", "Modular houses", "production"),
  panels: type("Panouri sandwich", "Сэндвич-панели", "Sandwich panels", "production"),
  equipment: type("Echipamente și montaj", "Оборудование и монтаж", "Equipment and installation", "products"),
  "auto-glass": type("Geamuri auto", "Автостёкла", "Auto glass", "schedule"),
  carpets: type("Curățătorie de covoare", "Чистка ковров", "Carpet cleaning", "routes"),
  clinic: type("Clinică, masaj, recuperare", "Клиника, массаж, реабилитация", "Clinic, massage, recovery", "schedule", "bookings"),
  "dental-lab": type("Laborator dentar", "Зуботехническая лаборатория", "Dental laboratory", "production"),
  photo: type("Foto și video", "Фото и видео", "Photo and video", "schedule", "bookings"),
  web: type("Web și marketing", "Веб и маркетинг", "Web and marketing", "documents"),
  consulting: type("Consultanță", "Консалтинг", "Consulting", "schedule", "documents"),
  custom: type("Produse personalizate", "Персонализированные товары", "Personalised products", "products"),
  kids: type("After-school și ateliere", "Продлёнка и кружки", "After-school and workshops", "schedule", "bookings"),
  other: type("Alt domeniu", "Другая сфера", "Another field", "schedule", "bookings"),
} as const satisfies Record<string, ReturnType<typeof type>>;
export type TypeId = keyof typeof TYPES;
export const TYPE_IDS = Object.keys(TYPES) as TypeId[];

/** Ce e bifat în listă. */
export type Setup = readonly ModuleId[];
export const EMPTY_SETUP: Setup = [];

const inOrder = (ids: Iterable<string>): Setup => {
  const chosen = new Set([...ids].map((id) => (Object.hasOwn(REPLACED, id) ? REPLACED[id] : id)));
  return LISTED.filter((id) => chosen.has(id));
};

/** Fără niciun modul din pachetul de bază omul cumpără numai modulele alese. */
const withProgram = (setup: Setup): boolean => setup.some((id) => MODULES[id].kind !== "alone");

/** Pornește sau oprește un modul. */
export const toggleModule = (setup: Setup, id: ModuleId): Setup => (setup.includes(id) ? setup.filter((other) => other !== id) : inOrder([...setup, id]));

/** Cât costă, în dolari, după perioada gratuită: programul pe lună, site-ul pe an. Aceleași sume ca în programe. */
export function price(setup: Setup): { month: number; year: number } {
  return {
    month: (withProgram(setup) ? PRICE.program : 0) + (setup.includes("finance") ? PRICE.finance : 0),
    year: setup.includes("site") ? PRICE.siteYear : 0,
  };
}

/** Alegerile, ca parametri de adresă. Site-ul începe cu o pagină, iar restul îl adaugă omul din cont. */
export const setupQuery = (setup: Setup): string => `modules=${setup.join(",")}${setup.includes("site") ? "&site=landing" : ""}`;

/** Contul nou al unui domeniu: fără `modules`, Factory pornește modulele lui obișnuite, iar omul le schimbă de acolo. */
export function fieldUrl(typeId: TypeId, language: Language): string {
  return typeId === "accounting" ? `${ACCOUNTING}/signup?lang=${language}` : `${FACTORY}/setup?type=${typeId}&lang=${language}`;
}

/** Contul nou cu exact ce e bifat în listă. Domeniul nu e ales, deci firma pornește pe pachetul de bază, fără modulul plătit al vreunui domeniu. */
export function listUrl(setup: Setup, language: Language): string {
  // `plan=modules`: numai modulele alese, fără pachetul de bază.
  return `${FACTORY}/setup?type=other&${setupQuery(setup)}${withProgram(setup) ? "" : "&plan=modules"}&lang=${language}`;
}

/**
 * Contul nou al unei firme care închiriază. Închirierile nu stau în lista de pe prima pagină,
 * dar Factory le știe (`modules=rentals`) și deschide direct „Ce închiriezi?”.
 */
export function rentalsUrl(language: Language): string {
  return `${FACTORY}/setup?type=other&modules=rentals&lang=${language}`;
}

/** Parametrii cu care se întorc „Schimbă” din Factory și Accounting; se scot din adresă după ce au fost citiți. */
export const SETUP_PARAMS = ["type", "modules", "site", "extras", "employees", "companies", "plan"];

/** Ce era bifat, dintr-o adresă („Schimbă”) sau din browser; `null` când nu e nimic din listă. Domeniul nu se citește. */
export function readSetup(source: string): Setup | null {
  const setup = inOrder((new URLSearchParams(source).get("modules") ?? "").split(","));
  return setup.length ? setup : null;
}
