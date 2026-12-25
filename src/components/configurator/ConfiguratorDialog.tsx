"use client";

import { useEffect, useId, useRef } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { IconArrowRight, IconCheck, IconX } from "@/components/icons";
import {
  MAX_COMPANIES,
  MAX_EMPLOYEES,
  MODULE_IDS,
  MODULES,
  moduleAvailable,
  monthlyPrice,
  selectedModules,
  startUrl,
  TYPE_IDS,
  TYPES,
  type TypeId,
} from "@/lib/configurator";
import { configurator, useConfigurator } from "@/lib/configurator-store";
import { homeCopy, type HomeCopy } from "@/lib/home-copy";
import { Mark } from "./Mark";
import { TypePhoto } from "./TypePhoto";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapphire-600";
const PANEL = "flex h-dvh flex-col md:h-auto md:max-h-[min(46rem,calc(100dvh-3rem))]";

/** Fereastra în care omul își termină configurarea și pleacă spre contul nou. Stă în layout, deci merge din orice pagină. */
export function ConfiguratorDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { open, choosingType, setup } = useConfigurator();
  const { language } = useLanguage();
  const c = homeCopy[language];
  const choosing = choosingType || setup.type === null;

  useEffect(() => configurator.restore(), []);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      id="configurator"
      className="configurator"
      aria-label={choosing ? c.dialog.chooseType : c.dialog.modules}
      onClose={configurator.close}
      onClick={(event) => {
        if (event.target === event.currentTarget) configurator.close();
      }}
    >
      {!open ? null : choosing ? <TypeStep c={c} /> : <SetupStep key={setup.type} type={setup.type!} c={c} />}
    </dialog>
  );
}

function CloseButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={configurator.close}
      aria-label={label}
      className={`flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-mist text-ink transition-colors hover:bg-line ${FOCUS}`}
    >
      <IconX className="size-5" />
    </button>
  );
}

function TypeStep({ c }: { c: HomeCopy }) {
  const { setup } = useConfigurator();
  const { language } = useLanguage();
  return (
    <div className={PANEL}>
      <header className="flex items-center justify-between gap-4 px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-3 md:px-8 md:pt-7">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink md:text-3xl">{c.dialog.chooseType}</h2>
        <CloseButton label={c.dialog.close} />
      </header>
      <ul className="grid flex-1 auto-rows-min grid-cols-1 gap-2 overflow-y-auto overscroll-contain px-5 pt-1 pb-[max(1.25rem,env(safe-area-inset-bottom))] min-[360px]:grid-cols-2 md:grid-cols-3 md:px-8 md:pb-8">
        {TYPE_IDS.map((id) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => configurator.chooseType(id)}
              aria-pressed={setup.type === id}
              className={`flex h-full min-h-15 w-full cursor-pointer items-center gap-2 rounded-2xl border border-line p-1.5 text-left text-[0.8125rem] min-[375px]:text-[0.875rem] leading-tight md:gap-3 md:p-2 md:text-[0.9375rem] font-bold text-ink transition-colors hover:border-sapphire-600 aria-pressed:border-sapphire-600 aria-pressed:bg-sapphire-50 ${FOCUS}`}
            >
              <TypePhoto id={id} className="size-9 shrink-0 rounded-xl min-[375px]:size-10 md:size-11" />
              <span className="min-w-0 break-words hyphens-auto [hyphenate-limit-chars:12]">{TYPES[id].name[language]}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SetupStep({ type, c }: { type: TypeId; c: HomeCopy }) {
  const { setup } = useConfigurator();
  const { language } = useLanguage();
  const accounting = type === "accounting";
  const selected = new Set(selectedModules(setup));
  const missing = (setup.modules ?? []).filter((id) => !moduleAvailable(id, type)).map((id) => MODULES[id].name[language]);

  const included = (
    <div>
      <h3 className="font-extrabold text-ink">{accounting ? c.dialog.accountingIncluded : c.modules.included}</h3>
      <ul className="mt-2 space-y-1.5 text-[0.9375rem]">
        {(accounting ? c.dialog.accountingList : c.modules.includedList).map((name) => (
          <li key={name} className="flex gap-2.5">
            <IconCheck className="mt-1 size-4 shrink-0 text-sapphire-600" strokeWidth={3} />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className={`relative ${PANEL}`}>
      <div className="absolute top-6 right-6 z-10 hidden md:block">
        <CloseButton label={c.dialog.close} />
      </div>
      <div className="flex-1 overflow-y-auto overscroll-contain md:grid md:grid-cols-[17rem_1fr]">
        <div className="md:border-r md:border-line md:p-8">
          <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-line bg-white px-5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 md:static md:block md:border-0 md:p-0">
            <TypePhoto id={type} eager className="size-14 shrink-0 rounded-xl md:aspect-[4/3] md:h-auto md:w-full md:rounded-2xl" />
            <div className="min-w-0 flex-1 md:mt-4">
              <h2 className="text-lg leading-tight font-extrabold tracking-tight text-ink md:text-2xl">{TYPES[type].name[language]}</h2>
              <button type="button" onClick={configurator.changeType} className={`-ml-1 inline-flex min-h-9 cursor-pointer items-center rounded px-1 text-[0.9375rem] font-bold text-sapphire-600 hover:underline ${FOCUS}`}>
                {c.dialog.change}
              </button>
            </div>
            <span className="md:hidden">
              <CloseButton label={c.dialog.close} />
            </span>
          </div>
          <div className="mt-6 hidden md:block">{included}</div>
        </div>

        <div className="space-y-7 px-5 py-6 md:p-8">
          <Stepper label={c.dialog.employees} value={setup.employees} min={0} max={MAX_EMPLOYEES} onChange={configurator.setEmployees} c={c} />
          {accounting ? (
            <Stepper label={c.dialog.companies} value={setup.companies} min={1} max={MAX_COMPANIES} onChange={configurator.setCompanies} c={c} />
          ) : (
            <fieldset>
              <legend className="text-lg font-extrabold tracking-tight text-ink">{c.dialog.modules}</legend>
              <div className="mt-3 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2">
                {MODULE_IDS.filter((id) => moduleAvailable(id, type)).map((id) => (
                  <label
                    key={id}
                    className="flex min-h-13 cursor-pointer items-center gap-2 rounded-xl border border-line px-2.5 py-2 text-[0.875rem] min-[375px]:text-[0.9375rem] md:gap-2.5 md:px-3 leading-tight font-bold text-ink transition-colors hover:border-sapphire-600 has-checked:border-sapphire-600 has-checked:bg-sapphire-50 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sapphire-600"
                  >
                    <input type="checkbox" checked={selected.has(id)} onChange={() => configurator.toggleModule(id)} className="sr-only" />
                    <Mark on={selected.has(id)} />
                    <span className="min-w-0 break-words hyphens-auto [hyphenate-limit-chars:12]">{MODULES[id].name[language]}</span>
                  </label>
                ))}
              </div>
              <div className="mt-3 space-y-1 text-[0.9375rem]">
                {missing.length ? <p>{c.dialog.missing(missing.join(", "))}</p> : null}
                {selected.has("warehouse") ? <p>{c.dialog.warehouse}</p> : null}
                {selected.has("seo") ? <p>{c.dialog.seo}</p> : null}
              </div>
            </fieldset>
          )}
          <div className="md:hidden">{included}</div>
        </div>
      </div>

      <footer className="flex flex-col gap-3 border-t border-line bg-white px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between md:px-8 md:py-5">
        <p aria-live="polite" className="text-[0.9375rem]">
          <strong className="text-xl font-extrabold tracking-tight text-ink">{c.dialog.price(monthlyPrice(setup))}</strong> {c.dialog.after}
        </p>
        <a
          href={startUrl(setup, language)}
          className={`inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-sapphire-600 px-7 text-base font-bold text-white transition-colors hover:bg-sapphire-700 ${FOCUS}`}
        >
          {c.dialog.start}
          <IconArrowRight className="size-5" />
        </a>
      </footer>
    </div>
  );
}

function Stepper({ label, value, min, max, onChange, c }: { label: string; value: number; min: number; max: number; onChange: (value: number) => void; c: HomeCopy }) {
  const id = useId();
  const button = `flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-line text-2xl font-bold text-ink transition-colors hover:border-sapphire-600 disabled:cursor-default disabled:text-line disabled:hover:border-line ${FOCUS}`;
  return (
    <div className="md:pr-14">
      <label htmlFor={id} className="text-lg font-extrabold tracking-tight text-ink">{label}</label>
      <div className="mt-3 flex items-center gap-2">
        <button type="button" className={button} aria-label={c.dialog.less} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={value}
          onFocus={(event) => event.target.select()}
          onChange={(event) => onChange(Math.max(min, Math.min(max, Number(event.target.value.replace(/\D/g, "")))))}
          className="h-12 w-20 rounded-xl border border-line text-center text-xl font-extrabold text-ink tabular-nums focus:border-sapphire-600 focus:outline-2 focus:outline-sapphire-600"
        />
        <button type="button" className={button} aria-label={c.dialog.more} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
      </div>
    </div>
  );
}
