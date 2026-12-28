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

export const MAX_EMPLOYEES = 500;

/**
 * Prețurile din listă, în dolari. Aceleași ca în programe. `program` e pachetul de
 * bază, pe lună; `siteYear` site-ul, pe an; `siteOption` fiecare opțiune a
 * site-ului, pe lună. Modulul plătit al unui domeniu e numai în `home-copy.ts`.
 */
export const PRICE = { program: 9, employee: 3, finance: 5, siteYear: 12, siteOption: 1 };
export const ACCOUNTING_PRICE = { user: 3, company: 1 };
/** Câte produse ține depozitul gratuit. */
export const FREE_PRODUCTS = 10;

/**
 * Ce poate alege omul, cu cuvinte pe care le știe, chiar dacă se repetă: CRM
 * înseamnă și clienți, și comenzi. Vedem ce apasă și lăsăm apoi numai acelea.
 *
 * `program`: face parte din pachetul de bază. `extra`: se plătește peste el, deci
 * îl aduce cu sine. `alone`: se poate cumpăra și singur, fără pachet.
 */
export const MODULES = {
  site: { kind: "alone", name: { ro: "Site web", ru: "Сайт", en: "Website" } },
  crm: { kind: "program", name: { ro: "CRM", ru: "CRM", en: "CRM" } },
  orders: { kind: "program", name: { ro: "Comenzi", ru: "Заказы", en: "Manage orders" } },
  clients: { kind: "program", name: { ro: "Clienți", ru: "Клиенты", en: "Clients" } },
  finance: { kind: "alone", name: { ro: "Finanțe", ru: "Финансы", en: "Finances" } },
  team: { kind: "extra", name: { ro: "Echipă", ru: "Команда", en: "Team" } },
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
export const MODULE_IDS = Object.keys(MODULES) as ModuleId[];

/** Lista „Alege ce-ți trebuie”, în ordinea din pagină. Celelalte module țin de un domeniu și vin odată cu el. */
export const LISTED: readonly ModuleId[] = ["site", "crm", "orders", "clients", "finance", "team", "warehouse", "schedule", "bookings", "seo"];

/** Felurile de site. `options` = câte opțiuni plătite lunar are din prima zi; `from` = crește cu numărul de produse. */
export const SITE_KINDS = {
  landing: { name: { ro: "Landing page", ru: "Лендинг", en: "Landing page" }, options: 0, from: false },
  website: { name: { ro: "Website", ru: "Сайт", en: "Website" }, options: 1, from: false },
  ecommerce: { name: { ro: "Magazin online", ru: "Интернет-магазин", en: "E-commerce" }, options: 1, from: true },
  rental: { name: { ro: "Închirieri", ru: "Аренда", en: "Rental" }, options: 1, from: true },
} as const satisfies Record<string, { name: Text; options: number; from: boolean }>;
export type SiteKind = keyof typeof SITE_KINDS;
export const SITE_KIND_IDS = Object.keys(SITE_KINDS) as SiteKind[];

/** Ce se poate adăuga la site. `cards` numai unde se vinde; domeniul se cumpără pe crelto.com. */
export const SITE_EXTRAS = {
  languages: { ro: "Altă limbă", ru: "Ещё язык", en: "Another language" },
  blog: { ro: "Blog", ru: "Блог", en: "Blog" },
  cards: { ro: "Plată cu cardul", ru: "Оплата картой", en: "Card payments" },
  domain: { ro: "Domeniu propriu", ru: "Свой домен", en: "Own domain" },
} as const satisfies Record<string, Text>;
export type SiteExtra = keyof typeof SITE_EXTRAS;
const SITE_EXTRA_IDS = Object.keys(SITE_EXTRAS) as SiteExtra[];
export const siteExtras = (kind: SiteKind): SiteExtra[] => SITE_EXTRA_IDS.filter((id) => id !== "cards" || kind === "ecommerce" || kind === "rental");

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
export interface Setup {
  modules: ModuleId[];
  siteKind: SiteKind;
  siteExtras: SiteExtra[];
  /** Pe lângă proprietar. */
  employees: number;
}
export const EMPTY_SETUP: Setup = { modules: [], siteKind: "landing", siteExtras: [], employees: 0 };

const known = <T extends string>(table: Record<T, unknown>, value: string | null): value is T => value !== null && Object.hasOwn(table, value);
const inOrder = (ids: Iterable<string>): ModuleId[] => {
  const chosen = new Set(ids);
  return LISTED.filter((id) => chosen.has(id));
};

const inProgram = (id: ModuleId) => MODULES[id].kind === "program";
/** Fără niciun modul din pachetul de bază omul cumpără numai modulele alese. */
const withProgram = ({ modules }: Setup): boolean => modules.some((id) => MODULES[id].kind !== "alone");

/** Pornește sau oprește un modul. Echipa se plătește peste program, deci îl aduce cu ea și pleacă odată cu el. */
export function toggleModule({ modules }: Setup, id: ModuleId): ModuleId[] {
  const chosen = new Set(modules);
  if (chosen.delete(id)) {
    if (![...chosen].some(inProgram)) for (const other of [...chosen]) if (MODULES[other].kind === "extra") chosen.delete(other);
  } else {
    chosen.add(id);
    if (MODULES[id].kind === "extra" && ![...chosen].some(inProgram)) chosen.add("crm");
  }
  return inOrder(chosen);
}

/** Cât costă site-ul pe lună, socotit cu tot cu anul lui: ce se arată lângă fiecare fel de site. */
export const siteKindPrice = (kind: SiteKind): number => PRICE.siteYear / 12 + SITE_KINDS[kind].options * PRICE.siteOption;

const chosenExtras = (setup: Setup) => siteExtras(setup.siteKind).filter((id) => setup.siteExtras.includes(id));

/** Cât costă, în dolari, după perioada gratuită: programul și opțiunile pe lună, site-ul pe an. Aceleași sume ca în programe. */
export function price(setup: Setup): { month: number; year: number } {
  const modules = new Set(setup.modules);
  const options = chosenExtras(setup).filter((id) => id !== "domain").length + SITE_KINDS[setup.siteKind].options;
  return {
    month:
      (withProgram(setup) ? PRICE.program : 0) +
      (modules.has("team") ? setup.employees * PRICE.employee : 0) +
      (modules.has("finance") ? PRICE.finance : 0) +
      (modules.has("site") ? options * PRICE.siteOption : 0),
    year: modules.has("site") ? PRICE.siteYear : 0,
  };
}

/** Alegerile, ca parametri de adresă. Angajații se spun numai când e aleasă Echipa. */
export function setupQuery(setup: Setup): string {
  const { modules } = setup;
  const extras = chosenExtras(setup);
  return [
    `modules=${modules.join(",")}`,
    ...(modules.includes("site") ? [`site=${setup.siteKind}`, ...(extras.length ? [`extras=${extras.join(",")}`] : [])] : []),
    ...(modules.includes("team") ? [`employees=${setup.employees}`] : []),
  ].join("&");
}

/** Contul nou al unui domeniu: fără `modules`, Factory pornește modulele lui obișnuite, iar omul le schimbă de acolo. */
export function fieldUrl(typeId: TypeId, language: Language): string {
  return typeId === "accounting" ? `${ACCOUNTING}/signup?lang=${language}` : `${FACTORY}/setup?type=${typeId}&lang=${language}`;
}

/** Contul nou cu exact ce e bifat în listă. Domeniul nu e ales, deci firma pornește pe pachetul de bază, fără modulul plătit al vreunui domeniu. */
export function listUrl(setup: Setup, language: Language): string {
  // `plan=modules`: numai modulele alese, fără pachetul de bază.
  const query = ["type=other", setupQuery(setup), ...(withProgram(setup) ? [] : ["plan=modules"]), `lang=${language}`].join("&");
  // În Factory programările și rezervările online sunt același modul.
  return `${FACTORY}/setup?${query.replace("schedule,bookings", "schedule").replace("bookings", "schedule")}`;
}

const list = (value: string | null) => (value ?? "").split(",");

/** Parametrii cu care se întorc „Schimbă” din Factory și Accounting; se scot din adresă după ce au fost citiți. */
export const SETUP_PARAMS = ["type", "modules", "site", "extras", "employees", "companies", "plan"];

/** Ce era bifat, dintr-o adresă („Schimbă”) sau din browser; `null` când nu e nimic din listă. Domeniul nu se citește. */
export function readSetup(source: string): Setup | null {
  const params = new URLSearchParams(source);
  const kind = params.get("site");
  const employees = params.get("employees") ?? "";
  const modules = inOrder(list(params.get("modules")));
  if (!modules.length) return null;
  return {
    modules,
    siteKind: known(SITE_KINDS, kind) ? kind : EMPTY_SETUP.siteKind,
    siteExtras: list(params.get("extras")).filter((id) => known(SITE_EXTRAS, id)),
    // Echipa înseamnă cel puțin un om pe lângă proprietar.
    employees: Math.max(modules.includes("team") ? 1 : 0, /^\d{1,5}$/.test(employees) ? Math.min(Number(employees), MAX_EMPLOYEES) : 0),
  };
}
