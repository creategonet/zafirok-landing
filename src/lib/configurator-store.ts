import { useSyncExternalStore } from "react";
import { EMPTY_SETUP, readSetup, setupQuery, toggleModule, type ModuleId, type Setup, type TypeId, withType } from "./configurator";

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
  chooseType: (type: TypeId) => set({ setup: withType(state.setup, type), open: true, choosingType: false }),
  changeType: () => set({ choosingType: true }),
  toggleModule: (id: ModuleId) => change({ modules: toggleModule(state.setup, id) }),
  setEmployees: (employees: number) => change({ employees }),
  setCompanies: (companies: number) => change({ companies }),
  /** La deschiderea paginii: întâi adresa („Schimbă” din program), apoi ce a rămas de data trecută. */
  restore() {
    const { search, pathname, hash } = window.location;
    const fromAddress = readSetup(search);
    if (fromAddress) {
      set({ setup: fromAddress, open: hash === "#configurator", choosingType: fromAddress.type === null });
      const rest = new URLSearchParams(search);
      for (const name of ["type", "modules", "employees", "companies"]) rest.delete(name);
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
