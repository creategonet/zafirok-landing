"use client";

import { useEffect } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { IconArrowRight } from "@/components/icons";
import { FREE_PRODUCTS, listUrl, price } from "@/lib/configurator";
import { configurator, useConfigurator } from "@/lib/configurator-store";
import { homeCopy } from "@/lib/home-copy";
import { ModulePicker } from "./ModulePicker";

/** Modulele, de apăsat direct în pagină. Cât timp e ceva ales, jos rămâne suma și butonul care duce la contul nou. */
export function ModuleGrid() {
  const { language } = useLanguage();
  const setup = useConfigurator();
  const c = homeCopy[language];
  useEffect(() => configurator.restore(), []);
  const total = c.modules.total(price(setup));
  return (
    <>
      <ModulePicker />
      {setup.modules.length ? (
        <div className="pointer-events-none sticky bottom-0 z-20 flex justify-center pt-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <a
            href={listUrl(setup, language)}
            rel="nofollow"
            onClick={configurator.start}
            className="pointer-events-auto flex min-h-13 w-full items-center justify-between gap-4 rounded-2xl bg-sapphire-600 px-5 text-left font-extrabold text-white shadow-[0_12px_32px_-8px_rgb(40_64_180/0.6)] transition-colors hover:bg-sapphire-700 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-accent sm:w-auto sm:gap-8"
          >
            <span aria-live="polite" className="leading-tight tabular-nums">
              {/* Fără nicio sumă rămâne numai depozitul ales singur. */}
              {(total.length ? total : [c.modules.free(FREE_PRODUCTS)]).map((amount, index) => (
                <span key={amount} className="block sm:inline">{index ? ` + ${amount}` : amount}</span>
              ))}
            </span>
            <span className="inline-flex shrink-0 items-center gap-2">
              {c.modules.next}
              <IconArrowRight className="size-5" />
            </span>
          </a>
        </div>
      ) : null}
    </>
  );
}
