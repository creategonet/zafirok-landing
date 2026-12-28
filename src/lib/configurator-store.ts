import { useSyncExternalStore } from "react";
import { EMPTY_SETUP, readSetup, SETUP_PARAMS, setupQuery, toggleModule, type ModuleId, type Setup, type SiteExtra, type SiteKind, type TypeId } from "./configurator";
import { countChoice } from "./count";

/**
 * Ce e bifat în lista „Alege ce-ți trebuie”. Rămâne în browser 30 de zile, ca
 * omul care se întoarce să nu aleagă din nou. Domeniul nu se ține minte: apăsat,
 * duce direct la contul nou, iar prețurile din listă nu depind de el.
 */
const STORAGE_KEY = "zafirok_configurator";
const KEEP_MS = 30 * 24 * 60 * 60 * 1000;

let state = EMPTY_SETUP;
const listeners = new Set<() => void>();

function change(next: Partial<Setup>) {
  state = { ...state, ...next };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ setup: setupQuery(state), savedAt: Date.now() }));
  } catch {
    // Stocare blocată: alegerile rămân până se închide pagina.
  }
  listeners.forEach((listener) => listener());
}

export function useConfigurator(): Setup {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
    () => EMPTY_SETUP,
  );
}

export const configurator = {
  toggleModule(id: ModuleId) {
    const modules = toggleModule(state, id);
    if (modules.includes(id)) countChoice(`modul:${id}`);
    // Echipa înseamnă cel puțin un om pe lângă proprietar.
    change({ modules, employees: id === "team" && modules.includes("team") ? Math.max(1, state.employees) : state.employees });
  },
  /** Felul site-ului pornește site-ul; apăsat a doua oară, îl scoate. */
  chooseSite(siteKind: SiteKind) {
    const on = state.modules.includes("site");
    if (on && state.siteKind === siteKind) return change({ modules: toggleModule(state, "site") });
    countChoice(...(on ? [] : (["modul:site"] as const)), `site:${siteKind}`);
    change({ siteKind, modules: on ? state.modules : toggleModule(state, "site") });
  },
  toggleSiteExtra(id: SiteExtra) {
    const { siteExtras } = state;
    const on = !siteExtras.includes(id);
    if (on) countChoice(`optiune:${id}`);
    change({ siteExtras: on ? [...siteExtras, id] : siteExtras.filter((other) => other !== id) });
  },
  setEmployees: (employees: number) => change({ employees }),
  /** Pleacă spre contul nou cu ce e bifat. */
  start: () => countChoice(...state.modules.map((id) => `cont:${id}` as const)),
  /** Pleacă spre contul nou al unui domeniu, cu modulele lui obișnuite. */
  startField: (type: TypeId) => countChoice(`domeniu:${type}`, type === "accounting" ? "cont:accounting" : "cont:nimic"),
  /** La deschiderea paginii: întâi adresa („Schimbă” din program), apoi ce a rămas de data trecută. */
  restore() {
    const { search, pathname } = window.location;
    const rest = new URLSearchParams(search);
    const fromAddress = readSetup(search);
    if (fromAddress || rest.has("type")) {
      for (const name of SETUP_PARAMS) rest.delete(name);
      // Cine a venit cu module se întoarce la listă, cine a apăsat un domeniu se întoarce la domenii.
      const section = fromAddress ? "module" : "domenii";
      window.history.replaceState(window.history.state, "", `${pathname}${rest.size ? `?${rest}` : ""}#${section}`);
      // Pe loc: o derulare lină pornită la deschiderea paginii se oprește la jumătate.
      document.getElementById(section)?.scrollIntoView({ behavior: "instant" });
      if (fromAddress) return change(fromAddress);
    }
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null") as { setup?: unknown; savedAt?: unknown } | null;
      if (typeof saved?.setup !== "string" || typeof saved.savedAt !== "number") return;
      if (Date.now() - saved.savedAt > KEEP_MS) return window.localStorage.removeItem(STORAGE_KEY);
      const setup = readSetup(saved.setup);
      if (setup) change(setup);
    } catch {
      // Nimic păstrat sau stocare blocată.
    }
  },
};
