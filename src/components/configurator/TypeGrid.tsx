"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { IconArrowRight, IconCheck } from "@/components/icons";
import { TYPE_IDS, TYPES } from "@/lib/configurator";
import { useConfigurator } from "@/lib/configurator-store";
import { TypeLink } from "./TypeLink";

/** Toate domeniile, ca listă scurtă de nume. */
export function TypeGrid() {
  const { language } = useLanguage();
  const { setup } = useConfigurator();
  return (
    <ul className="grid grid-cols-2 gap-x-5 md:grid-cols-3 md:gap-x-8 lg:grid-cols-4">
      {TYPE_IDS.map((id) => {
        const chosen = setup.type === id;
        const Icon = chosen ? IconCheck : IconArrowRight;
        return (
          <li key={id} className="border-t border-line">
            <TypeLink
              id={id}
              className={`group flex h-full min-h-12 items-center justify-between gap-2 py-2 text-[0.9375rem] leading-tight font-bold transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent md:min-h-13 md:text-[1.0625rem] ${chosen ? "text-accent" : "text-ink"}`}
            >
              <span className="min-w-0 break-words hyphens-auto [hyphenate-limit-chars:12]">{TYPES[id].name[language]}</span>
              <Icon className={`size-4 shrink-0 text-accent ${chosen ? "" : "hidden opacity-0 transition-opacity group-hover:opacity-100 md:block"}`} strokeWidth={chosen ? 3.5 : 2.5} />
            </TypeLink>
          </li>
        );
      })}
    </ul>
  );
}
