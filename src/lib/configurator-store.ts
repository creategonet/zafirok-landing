import { useSyncExternalStore } from "react";
import { EMPTY_SETUP, readSetup, selectedModules, SETUP_PARAMS, setupQuery, toggleModule, type ModuleId, type Setup, type SiteExtra, type SiteKind, type TypeId, withType } from "./configurator";
import { countChoice } from "./count";

/**
 * O singură configurare pentru toată pagina: domeniile, modulele, butonul din
 * antet și fereastra arată aceleași alegeri. Rămân în browser 30 de zile, ca
 * omul care se întoarce să nu aleagă din nou.
 */
const STORAGE_KEY = "zafirok_configurator";
const KEEP_MS = 30 * 24 * 60 * 60 * 1000;

interface State {
  setup: Setup;
  open: boolean;
  /** Fereastra arată lista domeniilor, nu alegerile. */
  choosingType: boolean;
}
const INITIAL: State = { setup: EMPTY_SETUP, open: false, choosingType: false };

let state = INITIAL;
const listeners = new Set<() => void>();

function set(next: Partial<State>) {
  state = { ...state, ...next };
  if (next.setup) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ setup: setupQuery(next.setup), savedAt: Date.now() }));
    } catch {
      // Stocare blocată: alegerile rămân până se închide pagina.
    }
  }
  listeners.forEach((listener) => listener());
}
const change = (setup: Partial<Setup>) => set({ setup: { ...state.setup, ...setup } });

export function useConfigurator(): State {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
    () => INITIAL,
  );
}

export const configurator = {
  open: () => set({ open: true, choosingType: state.setup.type === null }),
  close: () => set({ open: false }),
  chooseType(type: TypeId) {
    countChoice(`domeniu:${type}`);
    set({ setup: withType(state.setup, type), open: true, choosingType: false });
  },
  changeType: () => set({ choosingType: true }),
  toggleModule(id: ModuleId) {
    const { setup } = state;
    const modules = toggleModule(setup, id);
    if (modules.includes(id)) countChoice(`modul:${id}`);
    // Echipa înseamnă cel puțin un om pe lângă proprietar.
    change({ modules, employees: id === "team" && modules.includes("team") ? Math.max(1, setup.employees) : setup.employees });
  },
  /** Felul site-ului pornește site-ul; apăsat a doua oară, îl scoate. */
  chooseSite(siteKind: SiteKind) {
    const { setup } = state;
    const on = selectedModules(setup).includes("site");
    if (on && setup.siteKind === siteKind) return change({ modules: toggleModule(setup, "site") });
    countChoice(...(on ? [] : (["modul:site"] as const)), `site:${siteKind}`);
    change({ siteKind, modules: on ? setup.modules : toggleModule(setup, "site") });
  },
  toggleSiteExtra(id: SiteExtra) {
    const { siteExtras } = state.setup;
    const on = !siteExtras.includes(id);
    if (on) countChoice(`optiune:${id}`);
    change({ siteExtras: on ? [...siteExtras, id] : siteExtras.filter((other) => other !== id) });
  },
  /** Pleacă spre contul nou: ce a rămas ales la sfârșit. */
  start() {
    const { setup } = state;
    if (setup.type === "accounting") return countChoice("cont:accounting");
    const modules = selectedModules(setup);
    countChoice(...(modules.length ? modules.map((id) => `cont:${id}` as const) : (["cont:nimic"] as const)));
  },
  setEmployees: (employees: number) => change({ employees }),
  setCompanies: (companies: number) => change({ companies }),
  /** La deschiderea paginii: întâi adresa („Schimbă” din program), apoi ce a rămas de data trecută. */
  restore() {
    const { search, pathname, hash } = window.location;
    const fromAddress = readSetup(search);
    if (fromAddress) {
      set({ setup: fromAddress, open: hash === "#configurator", choosingType: fromAddress.type === null });
      const rest = new URLSearchParams(search);
      for (const name of SETUP_PARAMS) rest.delete(name);
      window.history.replaceState(window.history.state, "", `${pathname}${rest.size ? `?${rest}` : ""}`);
      return;
    }
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null") as { setup?: unknown; savedAt?: unknown } | null;
      if (typeof saved?.setup !== "string" || typeof saved.savedAt !== "number") return;
      if (Date.now() - saved.savedAt > KEEP_MS) return window.localStorage.removeItem(STORAGE_KEY);
      const setup = readSetup(saved.setup);
      if (setup) set({ setup });
    } catch {
      // Nimic păstrat sau stocare blocată.
    }
  },
};
