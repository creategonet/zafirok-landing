"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import {
  FREE_PRODUCTS,
  MAX_EMPLOYEES,
  MODULES,
  offeredModules,
  PRICE,
  programPrice,
  selectedModules,
  SITE_EXTRAS,
  SITE_KIND_IDS,
  SITE_KINDS,
  siteExtras,
  siteKindPrice,
  type ModuleId,
} from "@/lib/configurator";
import { configurator, useConfigurator } from "@/lib/configurator-store";
import { homeCopy } from "@/lib/home-copy";
import { Mark } from "./Mark";
import { Stepper } from "./Stepper";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function Tile({ name, price, on, onClick }: { name: string; price: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`flex min-h-14 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-colors hover:border-accent ${FOCUS} ${on ? "border-accent bg-sapphire-50" : "border-line bg-page"}`}
    >
      <span className="min-w-0">
        <span className="block text-[0.9375rem] leading-tight font-bold break-words text-ink">{name}</span>
        <span className="mt-0.5 block text-[0.8125rem] leading-tight">{price}</span>
      </span>
      <Mark on={on} />
    </button>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-raised p-3 md:p-4">
      <h3 className="mb-2.5 px-0.5 text-lg font-extrabold tracking-tight text-ink">{title}</h3>
      {children}
    </section>
  );
}

/** Tot ce se poate alege, cu prețul lângă fiecare. Aceeași listă în pagină și în fereastră. */
export function ModulePicker() {
  const { language } = useLanguage();
  const { setup } = useConfigurator();
  const c = homeCopy[language];
  const chosen = selectedModules(setup);
  const selected = new Set(chosen);
  const site = selected.has("site");
  /** Pachetul de bază se plătește o dată: prețul stă pe primul modul ales din el, iar restul sunt incluse. */
  const carrier = chosen.find((id) => MODULES[id].kind === "program");

  const label = (id: ModuleId): string => {
    if (id === "finance") return c.modules.month(PRICE.finance);
    if (id === "routes") return c.modules.month(PRICE.routes);
    if (id === "team") return c.modules.employee(PRICE.employee);
    if (id === "warehouse") return c.modules.free(FREE_PRODUCTS);
    if (carrier && carrier !== id) return c.modules.included;
    return (setup.type ? c.modules.month : c.modules.from)(programPrice(setup.type));
  };

  return (
    <div className="grid items-start gap-3 md:grid-cols-[2fr_3fr] md:gap-4">
      <Group title={c.modules.site}>
        <div className="grid grid-cols-2 gap-2">
          {SITE_KIND_IDS.map((kind) => (
            <Tile
              key={kind}
              name={SITE_KINDS[kind].name[language]}
              price={(SITE_KINDS[kind].from ? c.modules.from : c.modules.month)(siteKindPrice(kind))}
              on={site && setup.siteKind === kind}
              onClick={() => configurator.chooseSite(kind)}
            />
          ))}
        </div>
        {site ? (
          <>
            <h4 className="mt-3.5 mb-2 px-0.5 font-bold text-ink">{c.modules.extras}</h4>
            <div className="grid grid-cols-2 gap-2">
              {siteExtras(setup.siteKind).map((id) => (
                <Tile
                  key={id}
                  name={SITE_EXTRAS[id][language]}
                  price={id === "domain" ? c.modules.crelto : c.modules.month(PRICE.siteOption)}
                  on={setup.siteExtras.includes(id)}
                  onClick={() => configurator.toggleSiteExtra(id)}
                />
              ))}
            </div>
          </>
        ) : null}
        <p className="mt-2.5 px-0.5 text-[0.875rem] leading-snug">{c.modules.siteNote}</p>
        {site && setup.siteExtras.includes("domain") ? <p className="mt-1.5 px-0.5 text-[0.875rem] leading-snug">{c.modules.domain}</p> : null}
      </Group>

      <Group title={c.modules.program}>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-3">
          {offeredModules(setup.type).filter((id) => id !== "site").map((id) => (
            <Tile key={id} name={MODULES[id].name[language]} price={label(id)} on={selected.has(id)} onClick={() => configurator.toggleModule(id)} />
          ))}
        </div>
        {selected.has("team") ? (
          <div className="mt-3 px-0.5">
            <Stepper label={c.modules.employees} value={setup.employees} min={1} max={MAX_EMPLOYEES} onChange={configurator.setEmployees} c={c} />
          </div>
        ) : null}
      </Group>
    </div>
  );
}
