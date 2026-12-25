"use client";

import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import { IconArrowRight, IconCheck } from "@/components/icons";
import { MODULE_IDS, MODULES, selectedModules, type ModuleId } from "@/lib/configurator";
import { configurator, useConfigurator } from "@/lib/configurator-store";
import { homeCopy } from "@/lib/home-copy";
import { Mark } from "./Mark";

/** Modulele, de apăsat direct în pagină. Butonul de jos duce la domeniu și la numărul de angajați. */
export function ModuleGrid() {
  const { language } = useLanguage();
  const { setup } = useConfigurator();
  const c = homeCopy[language];
  // O firmă de contabilitate are programul ei, cu totul inclus: aici rămân alegerile făcute înainte.
  const selected = new Set(setup.type === "accounting" ? setup.modules : selectedModules(setup));
  const card = (id: ModuleId) =>
    `flex h-full w-full cursor-pointer rounded-2xl border bg-white text-left transition-colors hover:border-sapphire-600 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sapphire-600 md:rounded-3xl ${selected.has(id) ? "border-sapphire-600 ring-1 ring-sapphire-600" : "border-line"}`;
  const site = MODULES.site;
  return (
    <>
      <ul className="grid gap-2.5 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
        <li className="md:col-span-2 lg:row-span-2">
          <button type="button" aria-pressed={selected.has("site")} onClick={() => configurator.toggleModule("site")} className={`${card("site")} flex-col overflow-hidden`}>
            <Image src="/site-web.webp" alt="" width={1120} height={760} unoptimized className="aspect-[16/9] w-full object-cover object-[50%_40%] lg:aspect-auto lg:h-72 lg:grow" />
            <span className="flex w-full items-start justify-between gap-4 p-4 md:p-6">
              <span>
                <span className="block text-xl font-extrabold tracking-tight text-ink md:text-2xl">{site.name[language]}</span>
                <span className="mt-1 block leading-snug">{site.text[language]}</span>
              </span>
              <Mark on={selected.has("site")} />
            </span>
          </button>
        </li>
        {MODULE_IDS.filter((id) => id !== "site").map((id) => (
          <li key={id}>
            <button type="button" aria-pressed={selected.has(id)} onClick={() => configurator.toggleModule(id)} className={`${card(id)} items-start justify-between gap-4 p-4 md:min-h-36 md:p-6`}>
              <span>
                <span className="block text-lg leading-tight font-extrabold tracking-tight text-ink">{MODULES[id].name[language]}</span>
                <span className="mt-1.5 block text-[0.9375rem] leading-snug">{MODULES[id].text[language]}</span>
              </span>
              <Mark on={selected.has(id)} />
            </button>
          </li>
        ))}
        <li className="rounded-2xl bg-ink p-4 text-white md:rounded-3xl md:p-6">
          <h3 className="text-lg leading-tight font-extrabold tracking-tight">{c.modules.included}</h3>
          <ul className="mt-2 space-y-1 text-[0.9375rem]">
            {c.modules.includedList.map((name) => (
              <li key={name} className="flex gap-2.5">
                <IconCheck className="mt-1 size-4 shrink-0 text-sapphire-300" strokeWidth={3} />
                {name}
              </li>
            ))}
          </ul>
        </li>
      </ul>
      {selected.size ? (
        <div className="pointer-events-none sticky bottom-0 z-20 flex justify-center pt-6 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={configurator.open}
            className="pointer-events-auto inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-2xl bg-sapphire-600 px-8 text-lg font-extrabold text-white shadow-[0_12px_32px_-8px_rgb(40_64_180/0.6)] transition-colors hover:bg-sapphire-700 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-sapphire-600 sm:w-auto"
          >
            {c.modules.next}
            <span className="flex size-7 items-center justify-center rounded-full bg-white text-base text-sapphire-700 tabular-nums">{selected.size}</span>
            <IconArrowRight className="size-5" />
          </button>
        </div>
      ) : null}
    </>
  );
}
