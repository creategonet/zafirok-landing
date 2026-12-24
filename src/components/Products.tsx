"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  IconArrowRight,
  IconCalculator,
  IconCheck,
  IconFactory,
  IconHardHat,
  IconWrench,
} from "./icons";
import { useLanguage } from "./LanguageProvider";
import { modules, productionFields, serviceFields, type Field, type ModuleId } from "@/lib/modules";
import type { SiteText } from "@/lib/translations/site";

const products: {
  id: ModuleId;
  system: string;
  tagline: SiteText;
  description: SiteText;
  features: SiteText[];
  cta: SiteText;
  fields?: Field[];
  icon: typeof IconFactory;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  accentGlow: string;
}[] = [
  {
    id: "business",
    system: "CRM + ERP",
    tagline: "CRM și ERP pentru producție, clinici și servicii",
    description:
      "Ții clienții, comenzile și etapele de lucru într-un singur loc. Adaugi modulul pentru domeniul tău: mobilă, ferestre, clinică dentară, curățătorie și altele.",
    features: ["Comenzi și clienți într-un singur loc", "Acces pentru echipă, pe roluri", "Depozit, livrări și finanțe, când ai nevoie"],
    cta: "Vezi programul CRM + ERP",
    fields: [...productionFields, ...serviceFields],
    icon: IconFactory,
    accentText: "text-violet-400",
    accentBg: "bg-violet-400/10",
    accentBorder: "hover:border-violet-400/40",
    accentGlow: "bg-violet-500/20",
  },
  {
    id: "construction",
    system: "Construction System",
    tagline: "Program pentru firme de construcții",
    description:
      "Proiectele, echipele, pontajul, materialele, utilajele și bugetul fiecărui șantier stau în același loc, la zi, de oriunde.",
    features: ["Buget și costuri reale pe proiect", "Pontaj și salarii pentru echipă", "Materiale și utilaje pe fiecare șantier"],
    cta: "Vezi programul pentru construcții",
    icon: IconHardHat,
    accentText: "text-amber-400",
    accentBg: "bg-amber-400/10",
    accentBorder: "hover:border-amber-400/40",
    accentGlow: "bg-amber-500/20",
  },
  {
    id: "auto",
    system: "Auto Service System",
    tagline: "Program CRM pentru service auto",
    description:
      "Comenzile de lucru, clienții, istoricul mașinilor, mecanicii, facturile și stocul de piese, de la programare până la predarea mașinii.",
    features: ["Programări & recepție rapidă", "Devize și comenzi de piese", "Istoric complet pe vehicul"],
    cta: "Vezi programul pentru service auto",
    icon: IconWrench,
    accentText: "text-cyan-400",
    accentBg: "bg-cyan-400/10",
    accentBorder: "hover:border-cyan-400/40",
    accentGlow: "bg-cyan-500/20",
  },
  {
    id: "accounting",
    system: "Accounting System",
    tagline: "Program pentru firme de contabilitate",
    description:
      "Clienții, termenele dărilor de seamă și sarcinile echipei, într-un singur loc. Evidența contabilă rămâne în 1C sau în programul pe care îl folosești.",
    features: ["Planul dărilor de seamă pe fiecare firmă", "e-Factura și banca pe fiecare companie", "Portal pentru clienții tăi"],
    cta: "Vezi programul pentru contabili",
    icon: IconCalculator,
    accentText: "text-emerald-400",
    accentBg: "bg-emerald-400/10",
    accentBorder: "hover:border-emerald-400/40",
    accentGlow: "bg-emerald-500/20",
  },
];

/** `asPage` e pentru `/produse`, unde secțiunea e chiar pagina și poartă titlul ei. */
export function Products({ asPage = false }: { asPage?: boolean }) {
  const { language, t, href } = useLanguage();
  const Heading = asPage ? "h1" : "h2";
  return (
    <section id="produse" className="relative scroll-mt-28 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold tracking-[0.3em] text-sapphire-300 uppercase">
            {t("Produse")}
          </span>
          <Heading className="font-display mt-4 text-[2rem] leading-tight font-bold tracking-tight text-balance text-white min-[380px]:text-4xl md:text-5xl">
            {asPage ? t("Programe CRM și ERP pentru") : t("Alege programul pentru")}{" "}
            <span className="text-gradient">{t("domeniul tău.")}</span>
          </Heading>
          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
            {t("Fiecare produs e puternic singur. Împreună, elimină munca dublă, Excel-urile paralele și datele pierdute între departamente.")}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:mt-16 sm:gap-6 md:grid-cols-2">
          {products.map((product, i) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: (i % 2) * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative flex overflow-hidden rounded-3xl border border-line bg-surface/60 p-6 backdrop-blur-sm transition-colors duration-300 sm:p-8 ${product.accentBorder}`}
            >
              <div
                className={`absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-0 blur-[80px] transition-opacity duration-500 group-hover:opacity-100 ${product.accentGlow}`}
              />

              <div className="relative flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${product.accentBg} ${product.accentText}`}
                  >
                    <product.icon className="h-7 w-7" />
                  </div>
                  <span className="rounded-full border border-line px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                    {product.system}
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-[1.375rem] font-bold text-white sm:text-2xl">
                    {modules[product.id].name}
                  </h3>
                </div>
                <p className={`mt-1 text-sm font-semibold ${product.accentText}`}>
                  {t(product.tagline)}
                </p>
                <p className="mt-4 leading-relaxed text-slate-400">
                  {t(product.description)}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-slate-300"
                    >
                      <IconCheck className={`mt-0.5 h-4 w-4 shrink-0 ${product.accentText}`} />
                      {t(feature)}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 border-t border-line pt-5 text-sm text-slate-400">
                  {t("Preț:")} <strong className="font-semibold text-white">{modules[product.id].price[language]}</strong>
                </p>

                <div className="mt-auto flex flex-wrap items-start justify-between gap-x-4 pt-3">
                  <a
                    href={modules[product.id].url[language]}
                    target="_blank"
                    rel="noopener"
                    className={`inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold ${product.accentText} transition-opacity duration-200 hover:opacity-80`}
                  >
                    {t(product.cta)}
                    <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                  {product.fields && (
                    <details className="group/domains min-w-0 flex-1">
                      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-end gap-2 text-xs font-medium text-violet-300 transition-colors hover:text-violet-200 focus-visible:rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 [&::-webkit-details-marker]:hidden">
                        <span>{t("Domenii disponibile")}</span>
                        <span className="text-violet-400/70">({product.fields.length})</span>
                        <IconArrowRight className="h-3.5 w-3.5 shrink-0 rotate-90 transition-transform group-open/domains:-rotate-90" />
                      </summary>
                      <ul className="mt-2 flex flex-wrap justify-end gap-1.5">
                        {product.fields.map((field) => (
                          <li key={field.url.ro}>
                            <a
                              href={field.url[language]}
                              target="_blank"
                              rel="noopener"
                              className="inline-flex min-h-8 items-center rounded-lg border border-violet-400/15 bg-violet-400/5 px-2.5 text-xs text-slate-300 transition-colors hover:border-violet-400/40 hover:text-white"
                            >
                              {field.label[language]}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-slate-400">
          {t("Nu știi de unde să începi?")}{" "}
          <Link
            href={href("/alege-modul")}
            className="font-semibold text-sapphire-300 underline decoration-sapphire-300/40 underline-offset-4 transition-colors hover:text-white"
          >
            {t("Vezi ce modul ți se potrivește și cât costă")}
          </Link>
        </p>
      </div>
    </section>
  );
}
