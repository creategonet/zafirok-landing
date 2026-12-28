"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { IconCheck } from "@/components/icons";
import { FREE_PRODUCTS, MAIN, MODULES, MORE, PRICE, type ModuleId } from "@/lib/configurator";
import { configurator, useConfigurator } from "@/lib/configurator-store";
import { homeCopy } from "@/lib/home-copy";
import { Mark } from "./Mark";

const TILE = "flex w-full cursor-pointer justify-between border text-left transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const look = (on: boolean) => (on ? "border-accent bg-sapphire-50" : "border-line bg-raised");

/** Site-ul și CRM-ul mari, iar sub ele restul, cu prețul lângă fiecare. Nu ține cont de domeniu: programul are aici prețul pachetului de bază. */
export function ModulePicker() {
  const { language } = useLanguage();
  const setup = useConfigurator();
  const c = homeCopy[language].modules;
  /** Pachetul de bază se plătește o dată: prețul stă pe primul modul ales din el, iar restul sunt incluse. */
  const carrier = setup.find((id) => MODULES[id].kind === "program");

  const label = (id: ModuleId): string => {
    if (id === "site") return c.year(PRICE.siteYear);
    if (id === "finance") return c.month(PRICE.finance);
    if (id === "warehouse") return c.free(FREE_PRODUCTS);
    if (carrier && carrier !== id) return c.included;
    return c.month(PRICE.program);
  };

  return (
    <div className="grid gap-3">
      <div className="grid gap-3 md:grid-cols-2">
        {MAIN.map((id) => {
          const on = setup.includes(id);
          return (
            <button key={id} type="button" aria-pressed={on} onClick={() => configurator.toggleModule(id)} className={`${TILE} items-start gap-4 rounded-2xl p-5 md:p-6 ${look(on)}`}>
              <span className="min-w-0">
                <span className="block text-2xl leading-tight font-extrabold tracking-tight text-ink md:text-3xl">{MODULES[id].name[language]}</span>
                <span className="mt-1 block font-bold text-ink">{label(id)}</span>
                <span className="mt-3 flex items-start gap-2 leading-snug">
                  <IconCheck className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={3} />
                  {id === "site" ? c.siteText : c.crmText}
                </span>
              </span>
              <Mark on={on} />
            </button>
          );
        })}
      </div>
      <div className="grid grid-cols-2 gap-2 md:gap-3 lg:grid-cols-4">
        {MORE.map((id) => {
          const on = setup.includes(id);
          return (
            <button key={id} type="button" aria-pressed={on} onClick={() => configurator.toggleModule(id)} className={`${TILE} min-h-14 items-center gap-2 rounded-xl px-3 py-2.5 md:px-4 ${look(on)}`}>
              <span className="min-w-0">
                <span className="block text-[0.9375rem] leading-tight font-bold break-words text-ink">{MODULES[id].name[language]}</span>
                <span className="mt-0.5 block text-[0.8125rem] leading-tight">{label(id)}</span>
              </span>
              <Mark on={on} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
