import type { Language } from "./i18n";

type Text = Record<Language, string>;

/**
 * Configuratorul: tipul afacerii, modulele și numărul de angajați. Alegerile
 * pleacă spre factory.zafirok.com în adresa `/setup?type=…&modules=…&employees=…`,
 * iar o firmă de contabilitate pleacă spre accounting.zafirok.com/signup.
 *
 * Perechea acestui tabel stă în depozitul Factory (`lib/signup-setup.ts`), iar
 * prețurile în `lib/billing/plans.ts` și `lib/module-subscriptions/model.ts` de
 * acolo. Un tip sau un modul nou se adaugă ÎNTÂI în Factory, apoi aici: numele
 * necunoscute sunt ignorate acolo.
 */
const FACTORY = process.env.NEXT_PUBLIC_FACTORY_ORIGIN || "https://factory.zafirok.com";
const ACCOUNTING = process.env.NEXT_PUBLIC_ACCOUNTING_ORIGIN || "https://accounting.zafirok.com";

export const MAX_EMPLOYEES = 500;
export const MAX_COMPANIES = 5000;

/** Modulele, în ordinea din Factory. `needs` = nu merge fără celălalt. */
export const MODULES = {
  site: {
    name: { ro: "Site web", ru: "Сайт", en: "Website" },
    text: { ro: "Site-ul firmei tale. Cererile de pe el ajung direct în program.", ru: "Сайт вашей компании. Заявки с него приходят прямо в программу.", en: "Your company website. Requests from it arrive straight in the program." },
  },
  finance: {
    name: { ro: "Finanțe", ru: "Финансы", en: "Finance" },
    text: { ro: "Încasări, cheltuieli și datorii, la zi.", ru: "Поступления, расходы и долги на сегодня.", en: "Payments, expenses and debts, up to date." },
  },
  payroll: {
    name: { ro: "Salarii și comisioane", ru: "Зарплаты и комиссии", en: "Payroll and commissions" },
    text: { ro: "Cât are de primit fiecare om și ce s-a plătit.", ru: "Сколько положено каждому и что уже выплачено.", en: "What each person is owed and what was paid." },
    needs: "finance",
  },
  bank: {
    name: { ro: "Bancă", ru: "Банк", en: "Bank" },
    text: { ro: "Conturile și extrasele băncii, în program.", ru: "Счета и выписки банка внутри программы.", en: "Bank accounts and statements inside the program." },
    needs: "finance",
  },
  efactura: {
    name: { ro: "e-Factura", ru: "e-Factura", en: "e-Factura" },
    text: { ro: "Facturile primite și emise din e-Factura Moldova.", ru: "Входящие и исходящие накладные из e-Factura Молдова.", en: "Received and issued invoices from e-Factura Moldova." },
  },
  schedule: {
    name: { ro: "Programări", ru: "Онлайн-запись", en: "Bookings" },
    text: { ro: "Calendar în care clienții se programează singuri, online.", ru: "Календарь, где клиенты записываются сами, онлайн.", en: "A calendar where clients book online by themselves." },
  },
  production: {
    name: { ro: "Producție", ru: "Производство", en: "Production" },
    text: { ro: "Fiecare lucrare pe etape, cu omul care răspunde de ea.", ru: "Каждая работа по этапам, с ответственным человеком.", en: "Every job by stage, with the person in charge." },
  },
  materials: {
    name: { ro: "Materiale", ru: "Материалы", en: "Materials" },
    text: { ro: "Ce materiale a consumat fiecare comandă și cât au costat.", ru: "Какие материалы ушли на каждый заказ и сколько стоили.", en: "Which materials each order used and what they cost." },
  },
  warehouse: {
    name: { ro: "Depozit", ru: "Склад", en: "Warehouse" },
    text: { ro: "Stocul: ce a intrat, ce a ieșit și ce a rămas.", ru: "Остатки: что пришло, что ушло и что осталось.", en: "Stock: what came in, what went out and what is left." },
  },
  routes: {
    name: { ro: "Preluări și livrări", ru: "Забор и доставка", en: "Pickups and deliveries" },
    text: { ro: "Ridicările și livrările zilei, pe trasee.", ru: "Забор и доставка на день, по маршрутам.", en: "The day's pickups and deliveries, by route." },
  },
  products: {
    name: { ro: "Produse", ru: "Товары", en: "Products" },
    text: { ro: "Catalogul tău, cu prețuri și cantități.", ru: "Ваш каталог с ценами и количеством.", en: "Your catalog, with prices and quantities." },
  },
  documents: {
    name: { ro: "Contracte și oferte", ru: "Договоры и предложения", en: "Contracts and offers" },
    text: { ro: "Documente PDF, Word și Excel completate singure din comandă.", ru: "PDF, Word и Excel, которые сами заполняются из заказа.", en: "PDF, Word and Excel files filled in from the order." },
  },
  email: {
    name: { ro: "Email", ru: "Почта", en: "Email" },
    text: { ro: "Scrii clienților și le citești răspunsurile în program.", ru: "Пишите клиентам и читайте ответы прямо в программе.", en: "Write to clients and read their replies in the program." },
  },
  seo: {
    name: { ro: "Poziții în Google", ru: "Позиции в Google", en: "Google rankings" },
    text: { ro: "Pe ce loc apare site-ul tău când te caută clienții.", ru: "На каком месте ваш сайт, когда вас ищут клиенты.", en: "Where your site appears when clients search for you." },
  },
} as const satisfies Record<string, { name: Text; text: Text; needs?: string }>;
export type ModuleId = keyof typeof MODULES;
export const MODULE_IDS = Object.keys(MODULES) as ModuleId[];

/**
 * Configurația din Factory pe care pornește domeniul: ea spune ce module există
 * și dacă are modul de domeniu plătit.
 */
type Base = "standard" | "marketing" | "service" | "production" | "delivery";
const MISSING: Record<Base, readonly ModuleId[]> = {
  standard: ["efactura", "warehouse", "routes"],
  marketing: ["efactura", "warehouse", "routes"],
  service: ["efactura", "warehouse", "routes"],
  production: ["routes"],
  delivery: [],
};

const type = (base: Base, ro: string, ru: string, en: string, ...modules: ModuleId[]) => ({ base, name: { ro, ru, en }, modules });

/** Domeniile, în ordinea din pagină. Lista de module e propunerea noastră, pe care omul o schimbă. */
export const TYPES = {
  furniture: type("production", "Mobilă la comandă", "Мебель на заказ", "Custom furniture", "site", "finance", "payroll", "production", "materials"),
  construction: type("standard", "Construcții și renovări", "Строительство и ремонт", "Construction and renovation", "site", "finance", "payroll", "materials"),
  auto: type("standard", "Service auto", "Автосервис", "Auto repair", "site", "finance", "schedule", "materials"),
  beauty: type("service", "Salon de frumusețe", "Салон красоты", "Beauty salon", "site", "finance", "schedule"),
  windows: type("production", "Ferestre și uși", "Окна и двери", "Windows and doors", "site", "finance", "payroll", "production", "materials"),
  cleaning: type("standard", "Curățenie", "Клининг", "Cleaning", "site", "finance", "schedule"),
  dental: type("production", "Clinică dentară", "Стоматология", "Dental clinic", "site", "finance", "materials"),
  accounting: type("standard", "Firmă de contabilitate", "Бухгалтерская фирма", "Accounting firm"),
  factory: type("production", "Fabrică, producție", "Фабрика, производство", "Factory, manufacturing", "site", "finance", "payroll", "production", "materials"),
  courses: type("standard", "Cursuri și lecții", "Курсы и уроки", "Courses and lessons", "site", "finance", "schedule"),
  "real-estate": type("service", "Imobiliare", "Недвижимость", "Real estate", "site", "finance", "products"),
  kitchens: type("production", "Bucătării la comandă", "Кухни на заказ", "Custom kitchens", "site", "finance", "payroll", "production", "materials"),
  roofing: type("standard", "Acoperișuri și fațade", "Кровля и фасады", "Roofing and facades", "site", "finance", "payroll", "materials"),
  concrete: type("standard", "Betonare și pavaj", "Бетонные работы и брусчатка", "Concrete and paving", "site", "finance", "payroll", "materials"),
  gates: type("production", "Porți și garduri", "Ворота и заборы", "Gates and fences", "site", "finance", "payroll", "production", "materials"),
  modular: type("production", "Case modulare", "Модульные дома", "Modular houses", "site", "finance", "payroll", "production", "materials"),
  panels: type("production", "Panouri sandwich", "Сэндвич-панели", "Sandwich panels", "site", "finance", "payroll", "production", "materials"),
  equipment: type("production", "Echipamente și montaj", "Оборудование и монтаж", "Equipment and installation", "site", "finance", "materials"),
  "auto-glass": type("production", "Geamuri auto", "Автостёкла", "Auto glass", "site", "finance", "materials"),
  carpets: type("delivery", "Curățătorie de covoare", "Чистка ковров", "Carpet cleaning", "site", "finance", "materials", "routes"),
  clinic: type("service", "Clinică, masaj, recuperare", "Клиника, массаж, реабилитация", "Clinic, massage, recovery", "site", "finance", "schedule"),
  "dental-lab": type("production", "Laborator dentar", "Зуботехническая лаборатория", "Dental laboratory", "site", "finance", "materials"),
  photo: type("standard", "Foto și video", "Фото и видео", "Photo and video", "site", "finance", "schedule"),
  web: type("marketing", "Web și marketing", "Веб и маркетинг", "Web and marketing", "site", "finance"),
  consulting: type("standard", "Consultanță", "Консалтинг", "Consulting", "site", "finance", "documents"),
  custom: type("standard", "Produse personalizate", "Персонализированные товары", "Personalised products", "site", "finance", "products"),
  kids: type("standard", "After-school și ateliere", "Продлёнка и кружки", "After-school and workshops", "site", "finance", "schedule"),
  other: type("standard", "Alt domeniu", "Другая сфера", "Another field", "site", "finance"),
} as const satisfies Record<string, ReturnType<typeof type>>;
export type TypeId = keyof typeof TYPES;
export const TYPE_IDS = Object.keys(TYPES) as TypeId[];

export interface Setup {
  type: TypeId | null;
  /** `null` = omul n-a atins modulele, deci merg cele propuse pentru domeniul lui. */
  modules: ModuleId[] | null;
  /** Pe lângă proprietar. */
  employees: number;
  /** Numai pentru firmele de contabilitate: câte companii țin în evidență. */
  companies: number;
}
export const EMPTY_SETUP: Setup = { type: null, modules: null, employees: 0, companies: 1 };

const isType = (value: string | null): value is TypeId => value !== null && Object.hasOwn(TYPES, value);
const isModule = (value: string): value is ModuleId => Object.hasOwn(MODULES, value);
const needs = (id: ModuleId): ModuleId | undefined => (MODULES[id] as { needs?: ModuleId }).needs;
const inOrder = (ids: Iterable<ModuleId>): ModuleId[] => {
  const known = new Set(ids);
  return MODULE_IDS.filter((id) => known.has(id));
};

export const moduleAvailable = (id: ModuleId, typeId: TypeId | null): boolean => typeId === null || !MISSING[TYPES[typeId].base].includes(id);

/** Modulele cu care pornește firma: cele alese sau cele propuse, dintre cele care există pentru domeniu. */
export function selectedModules({ type: typeId, modules }: Setup): ModuleId[] {
  return (modules ?? (typeId ? [...TYPES[typeId].modules] : [])).filter((id) => moduleAvailable(id, typeId));
}

/** Pornește sau oprește un modul, împreună cu cele legate de el. */
export function toggleModule(setup: Setup, id: ModuleId): ModuleId[] {
  // Pornim de la ce se vede ales, dar păstrăm și ce nu există pentru domeniul de acum: poate se schimbă domeniul.
  const chosen = new Set<ModuleId>(setup.modules ?? selectedModules(setup));
  if (chosen.delete(id)) {
    for (const other of [...chosen]) if (needs(other) === id) chosen.delete(other);
  } else {
    chosen.add(id);
    const base = needs(id);
    if (base) chosen.add(base);
  }
  return inOrder(chosen);
}

/**
 * Alege domeniul. Fiecare domeniu vine cu modulele lui, iar ce a bifat sau a
 * scos omul înainte rămâne: „Site web” ales întâi, apoi „Mobilă” înseamnă
 * modulele de mobilă și site-ul, nu doar site-ul.
 */
export function withType(setup: Setup, type: TypeId): Setup {
  if (setup.modules === null || setup.type === type) return { ...setup, type };
  const before = new Set<ModuleId>(setup.type ? TYPES[setup.type].modules : []);
  const chosen = new Set(setup.modules);
  return {
    ...setup,
    type,
    modules: inOrder([
      ...TYPES[type].modules.filter((id) => chosen.has(id) || !before.has(id)),
      ...setup.modules.filter((id) => !before.has(id)),
    ]),
  };
}

const PRICE = { program: 9, domain: 10, employee: 3, finance: 5, option: 5 };
export const ACCOUNTING_PRICE = { user: 3, company: 1 };

/** Cât costă pe lună, în dolari, după perioada gratuită. Aceleași sume ca în programe. */
export function monthlyPrice(setup: Setup): number {
  if (setup.type === "accounting") return (setup.employees + 1) * ACCOUNTING_PRICE.user + setup.companies * ACCOUNTING_PRICE.company;
  const modules = new Set(selectedModules(setup));
  const base: Base = setup.type ? TYPES[setup.type].base : "standard";
  return (
    PRICE.program +
    (base === "standard" || base === "marketing" ? 0 : PRICE.domain) +
    setup.employees * PRICE.employee +
    (modules.has("finance") || modules.has("payroll") ? PRICE.finance : 0) +
    (["bank", "efactura", "routes"] as const).filter((id) => modules.has(id)).length * PRICE.option
  );
}

/** Adresa cu care se deschide contul nou, cu toate alegerile în ea. */
export function startUrl(setup: Setup, language: Language): string {
  if (setup.type === "accounting") {
    return `${ACCOUNTING}/signup?employees=${setup.employees}&companies=${setup.companies}&lang=${language}`;
  }
  return `${FACTORY}/setup?type=${setup.type ?? "other"}&modules=${selectedModules(setup).join(",")}&employees=${setup.employees}&lang=${language}`;
}

const count = (value: string | null, max: number, fallback: number) => (value !== null && /^\d{1,5}$/.test(value) ? Math.min(Number(value), max) : fallback);

/** Alegerile dintr-o adresă („Schimbă” din Factory și Accounting) sau din browser; `null` când nu spune nimic. */
export function readSetup(source: string): Setup | null {
  const params = new URLSearchParams(source);
  const typeId = params.get("type");
  const listed = params.get("modules");
  const modules = listed === null ? null : inOrder(listed.split(",").filter(isModule));
  if (!isType(typeId) && !modules?.length) return null;
  return {
    type: isType(typeId) ? typeId : null,
    modules,
    employees: count(params.get("employees"), MAX_EMPLOYEES, 0),
    companies: Math.max(1, count(params.get("companies"), MAX_COMPANIES, 1)),
  };
}

export function setupQuery({ type: typeId, modules, employees, companies }: Setup): string {
  return [typeId && `type=${typeId}`, modules && `modules=${modules.join(",")}`, `employees=${employees}`, `companies=${companies}`].filter(Boolean).join("&");
}
