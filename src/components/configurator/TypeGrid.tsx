"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { IconCheck } from "@/components/icons";
import { EMPTY_SETUP, startUrl, TYPE_IDS, TYPES } from "@/lib/configurator";
import { configurator, useConfigurator } from "@/lib/configurator-store";
import { homeCopy } from "@/lib/home-copy";
import { TypePhoto } from "./TypePhoto";

/** Câte domenii se văd înainte de „Toate domeniile”: pe telefon 9, pe ecrane mari 11, plus butonul. */
const ON_PHONE = 9;
const ON_DESKTOP = 11;
const TILE = "relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl text-left focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-sapphire-600 md:rounded-3xl";

/**
 * Domeniile, ca fotografii. Un domeniu apăsat deschide fereastra cu alegerile
 * lui; linkul de dedesubt duce direct la contul nou, dacă pagina încă nu și-a
 * pornit scripturile.
 */
export function TypeGrid() {
  const { language } = useLanguage();
  const { setup } = useConfigurator();
  const [all, setAll] = useState(false);
  const c = homeCopy[language];
  return (
    <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
      {TYPE_IDS.map((id, index) => (
        <li key={id} className={all || index < ON_PHONE ? "" : index < ON_DESKTOP ? "hidden lg:block" : "hidden"}>
          <a
            href={startUrl({ ...EMPTY_SETUP, type: id }, language)}
            rel="nofollow"
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey) return;
              event.preventDefault();
              configurator.chooseType(id);
            }}
            className={`group ${TILE} ${setup.type === id ? "ring-4 ring-sapphire-600" : ""}`}
          >
            <TypePhoto id={id} eager={index < 6} className="size-full transition-transform duration-300 group-hover:scale-[1.03]" />
            {id === "other" ? null : <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#070b16]/85 via-[#070b16]/20 via-45% to-transparent" />}
            <span className={`absolute inset-x-3 bottom-2.5 text-[0.9375rem] leading-tight font-extrabold break-words hyphens-auto [hyphenate-limit-chars:12] min-[375px]:text-base md:inset-x-5 md:bottom-4 md:text-xl ${id === "other" ? "text-ink" : "text-white"}`}>
              {TYPES[id].name[language]}
            </span>
            {setup.type === id ? (
              <span aria-hidden className="absolute top-2.5 right-2.5 flex size-8 items-center justify-center rounded-full bg-sapphire-600 text-white">
                <IconCheck className="size-4.5" strokeWidth={3.5} />
              </span>
            ) : null}
          </a>
        </li>
      ))}
      {all ? null : (
        <li>
          <button type="button" onClick={() => setAll(true)} className={`${TILE} bg-ink text-white transition-colors hover:bg-sapphire-700`}>
            <span aria-hidden className="absolute top-2.5 left-3 text-3xl leading-none font-extrabold md:top-4 md:left-5 md:text-5xl">{TYPE_IDS.length}</span>
            <span className="absolute inset-x-3 bottom-2.5 text-base leading-tight font-extrabold md:inset-x-5 md:bottom-4 md:text-xl">{c.hero.all}</span>
          </button>
        </li>
      )}
    </ul>
  );
}
