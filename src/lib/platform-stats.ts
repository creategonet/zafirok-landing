/**
 * Cifrele de pe prima pagină, adunate NUMAI din ce arată deja public fiecare platformă.
 * Regula proprietarului: în celelalte platforme nu se schimbă nimic pentru secțiunea
 * aceasta, iar pe pagină nu scrie de pe ce platforme vin cifrele.
 */
export interface Values {
  companies: number;
  employees: number;
  clients: number;
  orders: number;
  /** `null` când lipsește cursul valutar: nu arătăm o sumă fără o parte din ea. */
  orderValueUsd: number | null;
  websites: number;
}
export interface PlatformStats {
  totals: Values;
  last30Days: Values;
}

export const METRICS = ["companies", "employees", "clients", "orders", "orderValueUsd", "websites"] as const satisfies readonly (keyof Values)[];

const FACTORY = "https://factory.zafirok.com/api/public/stats";
const AUTO = "https://auto.zafirok.com/api/public/statistics";
const ACCOUNTING = "https://accounting.zafirok.com/api/public/statistics";
/** Crelto își arată cifrele numai pe prima pagină; le citim din varianta în engleză. */
const CRELTO = "https://crelto.com/en";
const REFRESH_SECONDS = 1800;

const NONE: Values = { companies: 0, employees: 0, clients: 0, orders: 0, orderValueUsd: 0, websites: 0 };

type Json = Record<string, unknown>;
const record = (value: unknown): Json => {
  if (typeof value !== "object" || value === null) throw new Error("răspuns neașteptat");
  return value as Json;
};
const count = (value: unknown): number => {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) throw new Error("cifră lipsă");
  return value;
};

const money = (value: unknown) => (value === null ? null : count(value));

function factory(answer: Json): PlatformStats {
  const of = (period: string): Values => {
    const values = record(answer[period]);
    return { ...NONE, companies: count(values.companies), employees: count(values.employees), clients: count(values.clients), orders: count(values.orders), orderValueUsd: money(values.orderValueUsd) };
  };
  return { totals: of("totals"), last30Days: of("last30Days") };
}

/** Birourile, contabilii lor și companiile pe care le țin în evidență. */
function accounting(answer: Json): PlatformStats {
  const of = (period: string): Values => {
    const value = (key: string) => count(record(answer[key])[period]);
    return { ...NONE, companies: value("firms"), employees: value("accountants"), clients: value("clients") };
  };
  return { totals: of("total"), last30Days: of("recent") };
}

/** Auto și Crelto arată numai ultimele 7 zile, deci suma pe 30 de zile e mai mică decât cea reală, niciodată mai mare. */
function auto(answer: Json): PlatformStats {
  const of = (period: string): Values => {
    const values = record(answer[period]);
    return { ...NONE, companies: count(values.workshops), orders: count(values.completedJobs), orderValueUsd: money(values.jobValueUsd) };
  };
  return { totals: of("allTime"), last30Days: of("lastWeek") };
}

function crelto(page: string): PlatformStats {
  const of = (label: string) => {
    const found = new RegExp(`<strong>([\\d,]+)</strong><span>${label}</span>(?:<small>Last 7 days: \\+([\\d,]+)</small>)?`).exec(page);
    if (!found) throw new Error(`crelto: lipsește „${label}”`);
    const number = (text = "0") => count(Number(text.replaceAll(",", "")));
    return { total: number(found[1]), recent: number(found[2]) };
  };
  const [companies, orders, websites] = [of("Specialists"), of("Total service requests"), of("Websites created")];
  return {
    totals: { ...NONE, companies: companies.total, orders: orders.total, websites: websites.total },
    last30Days: { ...NONE, companies: companies.recent, orders: orders.recent, websites: websites.recent },
  };
}

const add = (rows: Values[]): Values =>
  Object.fromEntries(METRICS.map((key) => [key, rows.reduce<number | null>((sum, row) => (sum === null || row[key] === null ? null : sum + row[key]), 0)])) as unknown as Values;

async function read(url: string): Promise<Response> {
  const response = await fetch(url, { next: { revalidate: REFRESH_SECONDS }, signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return response;
}
const json = async (url: string) => record(await (await read(url)).json());

/**
 * Suma tuturor platformelor. Dacă una nu răspunde, pagina nu se reface și rămân
 * cifrele de dinainte: niciodată zerouri sau un total fără o platformă. Numai la
 * build, unde nu există o pagină de dinainte, secțiunea lipsește până la următoarea încercare.
 */
export async function getPlatformStats(): Promise<PlatformStats | null> {
  try {
    const answers = await Promise.all([json(FACTORY).then(factory), json(ACCOUNTING).then(accounting), json(AUTO).then(auto), read(CRELTO).then((page) => page.text()).then(crelto)]);
    return { totals: add(answers.map((answer) => answer.totals)), last30Days: add(answers.map((answer) => answer.last30Days)) };
  } catch (error) {
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.warn("Cifrele platformelor lipsesc la build:", error instanceof Error ? error.message : error);
    return null;
  }
}
