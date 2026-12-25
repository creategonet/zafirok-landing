import type { Language } from "./i18n";

type Text = Record<Language, string>;

/**
 * Configuratorul: tipul afacerii, modulele, felul site-ului și numărul de
 * angajați. Alegerile pleacă spre factory.zafirok.com în adresa `/setup?…`, iar
 * o firmă de contabilitate pleacă spre accounting.zafirok.com/signup.
 *
 * Perechea acestui tabel stă în depozitul Factory (`lib/signup-setup.ts`), iar
 * prețurile în `lib/billing/plans.ts` de acolo. Un nume nou se adaugă ÎNTÂI în
 * Factory, apoi aici: numele necunoscute sunt ignorate acolo.
 */
const FACTORY = process.env.NEXT_PUBLIC_FACTORY_ORIGIN || "https://factory.zafirok.com";
const ACCOUNTING = process.env.NEXT_PUBLIC_ACCOUNTING_ORIGIN || "https://accounting.zafirok.com";

export const MAX_EMPLOYEES = 500;
export const MAX_COMPANIES = 5000;

/**
 * Prețurile, în dolari. Aceleași ca în programe. `program` e pachetul de bază, pe
 * lună; `field` modulul domeniului, unde există; `siteYear` site-ul, pe an;
 * `siteOption` fiecare opțiune a site-ului, pe lună.
 */
export const PRICE = { program: 9, field: 10, employee: 3, finance: 5, routes: 5, warehouse: 5, siteYear: 12, siteOption: 1 };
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

/** Modulele arătate la orice domeniu. */
export const BASICS: readonly ModuleId[] = ["site", "crm", "orders", "clients", "finance", "team", "warehouse"];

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

/** `field`: domeniul are în Factory modulul lui, plătit peste pachetul de bază. `extras`: ce mai are nevoie, peste cele de bază. */
const type = (field: boolean, ro: string, ru: string, en: string, ...extras: ModuleId[]) => ({ field, name: { ro, ru, en }, extras });

/** Domeniile, în ordinea din pagină. */
export const TYPES = {
  furniture: type(true, "Mobilă la comandă", "Мебель на заказ", "Custom furniture", "production"),
  construction: type(false, "Construcții și renovări", "Строительство и ремонт", "Construction and renovation", "documents"),
  auto: type(false, "Service auto", "Автосервис", "Auto repair", "schedule", "bookings"),
  beauty: type(true, "Salon de frumusețe", "Салон красоты", "Beauty salon", "schedule", "bookings"),
  windows: type(true, "Ferestre și uși", "Окна и двери", "Windows and doors", "production"),
  cleaning: type(false, "Curățenie", "Клининг", "Cleaning", "schedule", "bookings"),
  dental: type(true, "Clinică dentară", "Стоматология", "Dental clinic", "schedule", "bookings"),
  accounting: type(false, "Firmă de contabilitate", "Бухгалтерская фирма", "Accounting firm"),
  factory: type(true, "Fabrică, producție", "Фабрика, производство", "Factory, manufacturing", "production"),
  courses: type(false, "Cursuri și lecții", "Курсы и уроки", "Courses and lessons", "schedule", "bookings"),
  "real-estate": type(true, "Imobiliare", "Недвижимость", "Real estate", "products", "schedule"),
  kitchens: type(true, "Bucătării la comandă", "Кухни на заказ", "Custom kitchens", "production"),
  roofing: type(false, "Acoperișuri și fațade", "Кровля и фасады", "Roofing and facades", "documents"),
  concrete: type(false, "Betonare și pavaj", "Бетонные работы и брусчатка", "Concrete and paving", "documents"),
  gates: type(true, "Porți și garduri", "Ворота и заборы", "Gates and fences", "production"),
  modular: type(true, "Case modulare", "Модульные дома", "Modular houses", "production"),
  panels: type(true, "Panouri sandwich", "Сэндвич-панели", "Sandwich panels", "production"),
  equipment: type(true, "Echipamente și montaj", "Оборудование и монтаж", "Equipment and installation", "products"),
  "auto-glass": type(true, "Geamuri auto", "Автостёкла", "Auto glass", "schedule"),
  carpets: type(true, "Curățătorie de covoare", "Чистка ковров", "Carpet cleaning", "routes"),
  clinic: type(true, "Clinică, masaj, recuperare", "Клиника, массаж, реабилитация", "Clinic, massage, recovery", "schedule", "bookings"),
  "dental-lab": type(true, "Laborator dentar", "Зуботехническая лаборатория", "Dental laboratory", "production"),
  photo: type(false, "Foto și video", "Фото и видео", "Photo and video", "schedule", "bookings"),
  web: type(false, "Web și marketing", "Веб и маркетинг", "Web and marketing", "documents"),
  consulting: type(false, "Consultanță", "Консалтинг", "Consulting", "schedule", "documents"),
  custom: type(false, "Produse personalizate", "Персонализированные товары", "Personalised products", "products"),
  kids: type(false, "After-school și ateliere", "Продлёнка и кружки", "After-school and workshops", "schedule", "bookings"),
  other: type(false, "Alt domeniu", "Другая сфера", "Another field", "schedule", "bookings"),
} as const satisfies Record<string, ReturnType<typeof type>>;
export type TypeId = keyof typeof TYPES;
export const TYPE_IDS = Object.keys(TYPES) as TypeId[];

export interface Setup {
  type: TypeId | null;
  modules: ModuleId[];
  siteKind: SiteKind;
  siteExtras: SiteExtra[];
  /** Pe lângă proprietar. */
  employees: number;
  /** Numai pentru firmele de contabilitate: câte companii țin în evidență. */
  companies: number;
}
export const EMPTY_SETUP: Setup = { type: null, modules: [], siteKind: "landing", siteExtras: [], employees: 0, companies: 1 };

const known = <T extends string>(table: Record<T, unknown>, value: string | null): value is T => value !== null && Object.hasOwn(table, value);
const inOrder = (ids: Iterable<ModuleId>): ModuleId[] => {
  const chosen = new Set(ids);
  return MODULE_IDS.filter((id) => chosen.has(id));
};

/** Modulele arătate pentru un domeniu; până îl alege, cele de bază și ce cer cele mai multe domenii. */
export function offeredModules(typeId: TypeId | null): ModuleId[] {
  return inOrder([...BASICS, "seo", ...(typeId ? TYPES[typeId].extras : (["schedule", "bookings"] as const))]);
}

/** Ce a ales omul, dintre cele care există pentru domeniul lui. */
export function selectedModules({ type: typeId, modules }: Setup): ModuleId[] {
  const offered = new Set(offeredModules(typeId));
  return modules.filter((id) => offered.has(id));
}

const inProgram = (id: ModuleId) => MODULES[id].kind === "program";
/** Fără niciun modul din pachetul de bază omul cumpără numai modulele alese. */
export const withProgram = (setup: Setup): boolean => selectedModules(setup).some((id) => MODULES[id].kind !== "alone");
/** Pachetul de bază, împreună cu modulul domeniului. */
export const programPrice = (typeId: TypeId | null): number => PRICE.program + (typeId && TYPES[typeId].field ? PRICE.field : 0);

/** Pornește sau oprește un modul. Echipa și livrările se plătesc peste program, deci îl aduc cu ele și pleacă odată cu el. */
export function toggleModule(setup: Setup, id: ModuleId): ModuleId[] {
  const chosen = new Set(selectedModules(setup));
  if (chosen.delete(id)) {
    if (![...chosen].some(inProgram)) for (const other of [...chosen]) if (MODULES[other].kind === "extra") chosen.delete(other);
  } else {
    chosen.add(id);
    if (MODULES[id].kind === "extra" && ![...chosen].some(inProgram)) chosen.add("crm");
  }
  return inOrder(chosen);
}

/** Alege domeniul; rămâne tot ce a ales omul înainte și există și la domeniul nou. */
export function withType(setup: Setup, typeId: TypeId): Setup {
  return { ...setup, type: typeId };
}

/** Cât costă site-ul pe lună, socotit cu tot cu anul lui: ce se arată lângă fiecare fel de site. */
export const siteKindPrice = (kind: SiteKind): number => PRICE.siteYear / 12 + SITE_KINDS[kind].options * PRICE.siteOption;

/** Cât costă, în dolari, după perioada gratuită: programul și opțiunile pe lună, site-ul pe an. Aceleași sume ca în programe. */
export function price(setup: Setup): { month: number; year: number } {
  if (setup.type === "accounting") return { month: (setup.employees + 1) * ACCOUNTING_PRICE.user + setup.companies * ACCOUNTING_PRICE.company, year: 0 };
  const modules = new Set(selectedModules(setup));
  const options = siteExtras(setup.siteKind).filter((id) => id !== "domain" && setup.siteExtras.includes(id)).length + SITE_KINDS[setup.siteKind].options;
  return {
    month:
      (withProgram(setup) ? programPrice(setup.type) : 0) +
      (modules.has("team") ? setup.employees * PRICE.employee : 0) +
      (modules.has("finance") ? PRICE.finance : 0) +
      (modules.has("routes") ? PRICE.routes : 0) +
      (modules.has("site") ? options * PRICE.siteOption : 0),
    year: modules.has("site") ? PRICE.siteYear : 0,
  };
}

/** Alegerile, ca parametri de adresă. */
function choices(setup: Setup): string[] {
  const modules = selectedModules(setup);
  const extras = siteExtras(setup.siteKind).filter((id) => setup.siteExtras.includes(id));
  return [
    ...(modules.length ? [`modules=${modules.join(",")}`] : []),
    ...(modules.includes("site") ? [`site=${setup.siteKind}`, ...(extras.length ? [`extras=${extras.join(",")}`] : [])] : []),
    `employees=${setup.type === "accounting" || modules.includes("team") ? setup.employees : 0}`,
  ];
}

/** Adresa cu care se deschide contul nou, cu toate alegerile în ea. */
export function startUrl(setup: Setup, language: Language): string {
  if (setup.type === "accounting") {
    return `${ACCOUNTING}/signup?employees=${setup.employees}&companies=${setup.companies}&lang=${language}`;
  }
  // `plan=modules`: numai modulele alese, fără pachetul de bază. Fără alegeri, Factory pornește modulele obișnuite ale domeniului.
  const plan = selectedModules(setup).length && !withProgram(setup) ? ["plan=modules"] : [];
  // În Factory programările și rezervările online sunt același modul.
  const query = [`type=${setup.type ?? "other"}`, ...choices(setup), ...plan, `lang=${language}`].join("&");
  return `${FACTORY}/setup?${query.replace("schedule,bookings", "schedule").replace("bookings", "schedule")}`;
}

const count = (value: string | null, max: number, fallback: number) => (value !== null && /^\d{1,5}$/.test(value) ? Math.min(Number(value), max) : fallback);
const list = (value: string | null) => (value ?? "").split(",");

/** Parametrii pe care îi citim; `plan` și `lang` vin înapoi din Factory și se ies din adresă. */
export const SETUP_PARAMS = ["type", "modules", "site", "extras", "employees", "companies", "plan"];

/** Alegerile dintr-o adresă („Schimbă” din Factory și Accounting) sau din browser; `null` când nu spune nimic. */
export function readSetup(source: string): Setup | null {
  const params = new URLSearchParams(source);
  const typeId = params.get("type");
  const kind = params.get("site");
  const modules = inOrder(list(params.get("modules")).filter((id) => known(MODULES, id)));
  if (!known(TYPES, typeId) && !modules.length) return null;
  return {
    type: known(TYPES, typeId) ? typeId : null,
    modules,
    siteKind: known(SITE_KINDS, kind) ? kind : EMPTY_SETUP.siteKind,
    siteExtras: list(params.get("extras")).filter((id) => known(SITE_EXTRAS, id)),
    employees: count(params.get("employees"), MAX_EMPLOYEES, 0),
    companies: Math.max(1, count(params.get("companies"), MAX_COMPANIES, 1)),
  };
}

export function setupQuery(setup: Setup): string {
  return [...(setup.type ? [`type=${setup.type}`] : []), ...choices(setup), `companies=${setup.companies}`].join("&");
}
