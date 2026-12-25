"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { IconArrowRight } from "@/components/icons";
import { MODULES, TYPES, type ModuleId, type TypeId } from "@/lib/configurator";
import { homeCopy } from "@/lib/home-copy";
import { TypeLink } from "./TypeLink";

/** Domeniile de pe cele două elipse; `phone` = câte încap pe ecranele mici. */
const RINGS: { ring: "outer" | "inner"; phone: number; types: TypeId[] }[] = [
  { ring: "outer", phone: 10, types: ["construction", "real-estate", "accounting", "photo", "kitchens", "courses", "factory", "gates", "carpets", "roofing", "modular", "web"] },
  { ring: "inner", phone: 5, types: ["furniture", "auto", "beauty", "dental", "cleaning", "windows"] },
];
/** Ce apare în mijloc la un domeniu, înaintea modulelor care îi sunt proprii. */
const FIRST: ModuleId[] = ["site", "crm", "orders", "finance"];
/** La câte milisecunde pleacă altă rază. */
const EVERY = 3600;

/**
 * Primul ecran: „Zafirok AI” în mijloc, iar numele domeniilor se rotesc în jur.
 * Pe rând, câte un domeniu primește o rază, iar în mijloc apare ce are în
 * program. Rotirea e numai CSS (`.orbit` din globals.css) și stă pe loc sub
 * deget sau mouse, la tastatură și cât e deschisă fereastra. Cine a oprit
 * animațiile pe dispozitiv vede desenul fără mișcare.
 */
export function Orbit() {
  const { language } = useLanguage();
  const c = homeCopy[language];
  const stage = useRef<HTMLDivElement>(null);
  /** Domeniul luminat; `by` spune dacă l-a ales raza sau mouse-ul. */
  const [lit, setLit] = useState<{ id: TypeId; by: "ray" | "hand" } | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const recent: string[] = [];
    const next = () => {
      const box = stage.current;
      if (!box || document.hidden || document.querySelector("dialog[open]") || box.querySelector("a:hover, a:focus-visible")) return;
      if (box.getBoundingClientRect().bottom < 120) return;
      // Numai nume care se văd întregi, altele decât ultimele luminate.
      const seen = [...box.querySelectorAll<HTMLElement>("li[data-type]")].filter((item) => {
        const name = item.querySelector("a")!.getBoundingClientRect();
        return name.width > 0 && name.left > 24 && name.right < window.innerWidth - 24 && !recent.includes(item.dataset.type!);
      });
      const chosen = seen[Math.floor(Math.random() * seen.length)]?.dataset.type as TypeId | undefined;
      if (!chosen) return;
      recent.push(chosen);
      if (recent.length > 4) recent.shift();
      setLit({ id: chosen, by: "ray" });
    };
    const first = window.setTimeout(next, 1200);
    const timer = window.setInterval(next, EVERY);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);

  const gets = lit
    ? lit.id === "accounting"
      ? c.dialog.accountingList.slice(0, 2)
      : [...FIRST, ...TYPES[lit.id].extras].map((id) => MODULES[id].name[language])
    : null;

  return (
    <section className="orbit" aria-label="Zafirok AI">
      <div ref={stage} className="orbit-stage" onPointerLeave={() => setLit((now) => (now?.by === "hand" ? null : now))}>
        {RINGS.map(({ ring, phone, types }) => (
          <ul key={ring} className="orbit-ring" data-ring={ring}>
            {types.map((id, index) => (
              <li
                key={id}
                data-type={id}
                data-phone={index < phone ? undefined : "no"}
                data-on={lit?.id === id ? lit.by : undefined}
                style={{ "--i": index } as CSSProperties}
                onPointerEnter={(event) => event.pointerType === "mouse" && setLit({ id, by: "hand" })}
              >
                {index === 0 ? <span aria-hidden className="orbit-line" /> : null}
                {lit?.id === id ? <span aria-hidden className="orbit-ray" /> : null}
                <TypeLink id={id} className="orbit-name">
                  {TYPES[id].name[language]}
                </TypeLink>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="orbit-middle">
        <h1 className="flex flex-col items-center font-extrabold text-ink">
          <span className="orbit-mark size-12 md:size-18">
            {lit ? <span key={lit.id} aria-hidden className="orbit-wave" /> : null}
            <svg viewBox="0 0 48 48" fill="none" className="relative size-full" aria-hidden="true">
              <rect width="48" height="48" rx="11" className="fill-sapphire-500" />
              <path d="M15.5 16.5h17l-17 15h17" stroke="#fff" strokeWidth="4.4" strokeLinecap="square" strokeLinejoin="miter" />
            </svg>
          </span>
          <span className="mt-3 text-[2rem] leading-none tracking-[-0.045em] [word-spacing:0.05em] whitespace-nowrap md:mt-4 md:text-6xl xl:text-7xl">Zafirok AI</span>
          <span className="mt-2 text-lg leading-tight font-bold tracking-[-0.02em] text-balance md:mt-3 md:text-3xl">{c.hero.title}</span>
        </h1>
        <p key={lit?.id ?? "start"} className="orbit-gets mt-2 max-[359px]:hidden min-h-[3.75em] text-[0.8125rem] leading-tight md:mt-3 md:text-balance md:min-h-[2.8em] md:text-[0.9375rem] md:leading-snug xl:text-[1.0625rem]">
          {gets ? gets.join("\u00a0· ") : c.hero.text}
        </p>
      </div>
      <a href="#domenii" className="absolute bottom-3 left-1/2 inline-flex min-h-11 -translate-x-1/2 items-center gap-2 rounded-xl px-4 font-bold whitespace-nowrap text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent md:bottom-4">
        {c.hero.all}
        <IconArrowRight className="size-4.5 rotate-90" />
      </a>
    </section>
  );
}
