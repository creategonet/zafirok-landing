"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { IconArrowRight, IconCheck, IconX } from "@/components/icons";
import { MAX_COMPANIES, MAX_EMPLOYEES, price, startUrl, TYPE_IDS, TYPES, type TypeId } from "@/lib/configurator";
import { configurator, useConfigurator } from "@/lib/configurator-store";
import { homeCopy, type HomeCopy } from "@/lib/home-copy";
import { ModulePicker } from "./ModulePicker";
import { Stepper } from "./Stepper";
import { TypePhoto } from "./TypePhoto";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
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
      aria-label={choosing ? c.dialog.chooseType : c.modules.title}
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
              className={`flex h-full min-h-15 w-full cursor-pointer items-center gap-2 rounded-2xl border border-line p-1.5 text-left text-[0.8125rem] min-[375px]:text-[0.875rem] leading-tight md:gap-3 md:p-2 md:text-[0.9375rem] font-bold text-ink transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-sapphire-50 ${FOCUS}`}
            >
              <TypePhoto id={id} small className="size-9 shrink-0 rounded-xl min-[375px]:size-10 md:size-11" />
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
  const total = c.dialog.price(price(setup)).join(" + ");
  return (
    <div className={PANEL}>
      <header className="flex items-center gap-3 border-b border-line px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 md:px-6 md:pt-4">
        <TypePhoto id={type} small eager className="size-12 shrink-0 rounded-xl" />
        <div className="min-w-0 flex-1 sm:flex sm:items-baseline sm:gap-3">
          <h2 className="text-lg leading-tight font-extrabold tracking-tight text-ink md:text-xl">{TYPES[type].name[language]}</h2>
          <button type="button" onClick={configurator.changeType} className={`-ml-1 inline-flex min-h-8 cursor-pointer items-center rounded px-1 text-[0.9375rem] font-bold text-accent hover:underline ${FOCUS}`}>
            {c.dialog.change}
          </button>
        </div>
        <CloseButton label={c.dialog.close} />
      </header>

      <div className="flex-1 overflow-y-auto overscroll-contain bg-mist p-3 md:p-5">
        {accounting ? (
          <div className="space-y-5 rounded-2xl border border-line bg-raised p-4 md:p-5">
            <Stepper label={c.dialog.employees} value={setup.employees} min={0} max={MAX_EMPLOYEES} onChange={configurator.setEmployees} c={c} />
            <Stepper label={c.dialog.companies} value={setup.companies} min={1} max={MAX_COMPANIES} onChange={configurator.setCompanies} c={c} />
            <div>
              <h3 className="font-extrabold text-ink">{c.dialog.accountingIncluded}</h3>
              <ul className="mt-2 grid gap-1.5 text-[0.9375rem] sm:grid-cols-2">
                {c.dialog.accountingList.map((name) => (
                  <li key={name} className="flex gap-2.5">
                    <IconCheck className="mt-1 size-4 shrink-0 text-accent" strokeWidth={3} />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <ModulePicker />
        )}
      </div>

      <footer className="flex flex-col gap-2.5 border-t border-line bg-page px-4 pt-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between md:px-6 md:py-4">
        <p aria-live="polite" className="text-[0.9375rem] leading-snug">
          {total ? (
            <>
              <strong className="text-lg font-extrabold tracking-tight text-ink md:text-xl">{total}</strong> {c.dialog.after}
            </>
          ) : (
            <strong className="text-lg font-extrabold tracking-tight text-ink md:text-xl">{c.dialog.nothing}</strong>
          )}
        </p>
        <a
          href={startUrl(setup, language)}
          onClick={configurator.start}
          className={`inline-flex min-h-13 shrink-0 items-center justify-center gap-2 rounded-xl bg-sapphire-600 px-7 text-base font-bold text-white transition-colors hover:bg-sapphire-700 ${FOCUS}`}
        >
          {c.dialog.start}
          <IconArrowRight className="size-5" />
        </a>
      </footer>
    </div>
  );
}
