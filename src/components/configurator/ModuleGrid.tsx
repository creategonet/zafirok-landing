"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { IconArrowRight } from "@/components/icons";
import { price, selectedModules, withProgram } from "@/lib/configurator";
import { configurator, useConfigurator } from "@/lib/configurator-store";
import { homeCopy } from "@/lib/home-copy";
import { ModulePicker } from "./ModulePicker";

/** Modulele, de apăsat direct în pagină. Cât timp e ceva ales, jos rămâne suma și butonul care duce mai departe. */
export function ModuleGrid() {
  const { language } = useLanguage();
  const { setup } = useConfigurator();
  const c = homeCopy[language];
  // O firmă de contabilitate are programul ei: aici se văd modulele fără domeniu.
  const shown = setup.type === "accounting" ? { ...setup, type: null } : setup;
  return (
    <>
      <ModulePicker />
      {selectedModules(shown).length ? (
        <div className="pointer-events-none sticky bottom-0 z-20 flex justify-center pt-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={configurator.open}
            className="pointer-events-auto flex min-h-13 w-full cursor-pointer items-center justify-between gap-4 rounded-2xl bg-sapphire-600 px-5 text-left font-extrabold text-white shadow-[0_12px_32px_-8px_rgb(40_64_180/0.6)] transition-colors hover:bg-sapphire-700 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-accent sm:w-auto sm:gap-8"
          >
            <span aria-live="polite" className="leading-tight tabular-nums">
              {c.dialog.price(price(shown), shown.type === null && withProgram(shown)).map((amount, index) => (
                <span key={amount} className="block sm:inline">{index ? ` + ${amount}` : amount}</span>
              ))}
            </span>
            <span className="inline-flex shrink-0 items-center gap-2">
              {c.modules.next}
              <IconArrowRight className="size-5" />
            </span>
          </button>
        </div>
      ) : null}
    </>
  );
}
