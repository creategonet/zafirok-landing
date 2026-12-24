"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { LogoMark } from "./Logo";
import {
  IconArrowRight,
  IconCalculator,
  IconFactory,
  IconHardHat,
  IconWrench,
} from "./icons";
import { useLanguage } from "./LanguageProvider";
import type { SiteText } from "@/lib/translations/site";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function OrbitChip({
  icon,
  label,
  accent,
  duration,
  reverse,
}: {
  icon: React.ReactNode;
  label: string;
  accent: string;
  duration: string;
  reverse?: boolean;
}) {
  return (
    <div
      className={reverse ? "animate-orbit" : "animate-orbit-reverse"}
      style={{ animationDuration: duration }}
    >
      <div className="flex items-center gap-2 rounded-xl border border-line bg-surface/90 px-3 py-2 shadow-lg shadow-black/40 backdrop-blur-sm">
        <span className={accent}>{icon}</span>
        <span className="text-xs font-semibold whitespace-nowrap text-white">
          {label}
        </span>
      </div>
    </div>
  );
}

const constructionAreas: { label: SiteText; position: string }[] = [
  { label: "Fațadă", position: "top-[28%] right-0 translate-x-1/2" },
  { label: "Electricitate", position: "bottom-0 right-[8%] translate-y-1/2" },
  { label: "Interior", position: "bottom-0 left-[8%] translate-y-1/2" },
  { label: "Lucrări din beton", position: "top-[28%] left-0 -translate-x-1/2" },
];

const factoryAreas: { label: SiteText; position: string }[] = [
  { label: "Case modulare", position: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" },
  { label: "Mobilă", position: "top-[22%] right-0 translate-x-1/2" },
  { label: "Ferestre", position: "bottom-[12%] right-0 translate-x-1/2" },
  { label: "Panouri sandwich", position: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" },
  { label: "Porți și garduri", position: "bottom-[12%] left-0 -translate-x-1/2" },
  { label: "Bucătării la comandă", position: "top-[22%] left-0 -translate-x-1/2" },
];

function ConstructionCluster() {
  const { t } = useLanguage();
  return (
    <div className="animate-orbit relative flex items-center justify-center" style={{ animationDuration: "30s" }}>
      <div className="flex items-center gap-2 rounded-xl border border-line bg-surface/95 px-3 py-2 shadow-lg shadow-black/40 backdrop-blur-sm">
        <IconHardHat className="h-4 w-4 text-amber-400" />
        <span className="text-xs font-semibold whitespace-nowrap text-white">{t("Construcții")}</span>
      </div>

      <div className="animate-orbit absolute hidden h-[150px] w-[210px] rounded-[50%] border border-amber-400/15 sm:block" style={{ animationDuration: "18s" }}>
        {constructionAreas.map((area) => (
          <div key={area.label} className={`absolute ${area.position}`}>
            <div className="animate-orbit-reverse" style={{ animationDuration: "18s" }}>
              <span className="block rounded-lg border border-amber-400/20 bg-ink/90 px-2 py-1 text-[0.58rem] font-semibold whitespace-nowrap text-amber-100 shadow-md shadow-black/30 backdrop-blur-sm">
                {t(area.label)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FactoryCluster() {
  const { t } = useLanguage();
  return (
    <div className="animate-orbit-reverse relative flex items-center justify-center" style={{ animationDuration: "38s" }}>
      <div className="flex items-center gap-2 rounded-xl border border-line bg-surface/95 px-3 py-2 shadow-lg shadow-black/40 backdrop-blur-sm">
        <IconFactory className="h-4 w-4 text-violet-400" />
        <span className="text-xs font-semibold whitespace-nowrap text-white">{t("Fabrică")}</span>
      </div>

      <div className="animate-orbit-reverse absolute hidden h-[150px] w-[210px] rounded-[50%] border border-violet-400/15 sm:block" style={{ animationDuration: "20s" }}>
        {factoryAreas.map((area) => (
          <div key={area.label} className={`absolute ${area.position}`}>
            <div className="animate-orbit" style={{ animationDuration: "20s" }}>
              <span className="block rounded-lg border border-violet-400/20 bg-ink/90 px-2 py-1 text-[0.58rem] font-semibold whitespace-nowrap text-violet-100 shadow-md shadow-black/30 backdrop-blur-sm">
                {t(area.label)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrbitSystem() {
  const { t } = useLanguage();
  return (
    <div className="relative aspect-square w-[320px] sm:w-[420px] lg:w-[480px]">
      {/* glow */}
      <div className="absolute inset-8 rounded-full bg-sapphire-600/25 blur-[90px]" />
      <div className="absolute inset-24 rounded-full bg-cyan-500/15 blur-[60px]" />

      {/* outer ring */}
      <div
        className="animate-orbit absolute inset-0 rounded-full border border-line"
        style={{ animationDuration: "38s" }}
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
          <OrbitChip
            icon={<IconCalculator className="h-4 w-4" />}
            label={t("Contabilitate")}
            accent="text-emerald-400"
            duration="38s"
          />
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <FactoryCluster />
        </div>
        <div className="absolute top-1/2 left-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sapphire-400" />
        <div className="absolute top-1/2 right-0 h-1.5 w-1.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-cyan-400/70" />
      </div>

      {/* inner ring */}
      <div
        className="animate-orbit-reverse absolute inset-[56px] rounded-full border border-line sm:inset-[76px]"
        style={{ animationDuration: "30s" }}
      >
        <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2">
          <OrbitChip
            icon={<IconWrench className="h-4 w-4" />}
            label={t("Service auto")}
            accent="text-cyan-400"
            duration="30s"
            reverse
          />
        </div>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2">
          <ConstructionCluster />
        </div>
        <div className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sapphire-300" />
      </div>

      {/* center mark */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="animate-float flex h-24 w-24 items-center justify-center rounded-3xl border border-sapphire-400/30 bg-surface/90 shadow-2xl shadow-sapphire-600/30 backdrop-blur-sm sm:h-28 sm:w-28">
          <LogoMark className="h-14 w-14 text-sapphire-300 sm:h-16 sm:w-16" />
        </div>
      </div>
    </div>
  );
}

const marqueeItems: SiteText[] = [
  "Service auto",
  "Contabilitate",
  "Construcții",
  "Fabrică",
  "Cloud",
  "Rapoarte în timp real",
  "Automatizări",
  "e-Factura",
  "Mobile",
  "API deschis",
];

export function Hero() {
  const { language, t, href } = useLanguage();
  return (
    <section className="relative overflow-hidden pt-28 pb-0 sm:pt-36 lg:pt-40">
      {/* background layers */}
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black_30%,transparent_100%)]" />
      <div
        className="animate-aurora absolute -top-40 -left-40 h-[560px] w-[560px] rounded-full bg-sapphire-600/25 blur-[140px]"
        style={{ animationDuration: "18s" }}
      />
      <div
        className="animate-aurora absolute top-20 -right-40 h-[480px] w-[480px] rounded-full bg-cyan-500/15 blur-[120px]"
        style={{ animationDuration: "24s", animationDelay: "-8s" }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 sm:gap-12 sm:px-6 lg:grid-cols-2 lg:gap-8">
        <motion.div variants={container} initial="hidden" animate="show" className="min-w-0">
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-4 py-2 backdrop-blur-sm"
          >
            <span className="animate-pulse-dot h-2 w-2 shrink-0 rounded-full bg-sapphire-400" />
            <span className="text-xs font-medium tracking-wide text-sapphire-200">
              {t("Suita software care crește odată cu afacerea ta")}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display mt-6 text-[2.5rem] leading-[1.08] font-bold tracking-tight text-balance text-white min-[380px]:text-[2.75rem] md:text-6xl lg:text-[3.3rem]"
          >
            {t("CRM și ERP pentru afaceri mici.")}{" "}
            <span className="text-gradient sm:block">{t("Totul într-un loc.")}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-lg text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {t("Zafirok este un program online făcut în Moldova: clienții, comenzile, stocul și facturile stau într-un singur loc. Alegi modulul pentru domeniul tău: service auto, producție, servicii, construcții sau firmă de contabilitate.")}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-col gap-3 min-[440px]:flex-row min-[440px]:flex-wrap sm:gap-4">
            <Link
              href={href("/alege-modul")}
              className="group flex items-center justify-center gap-2 rounded-2xl bg-sapphire-500 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-sapphire-600/40 transition-all duration-200 hover:bg-sapphire-400 hover:shadow-sapphire-500/50"
            >
              {t("Alege produsul")}
              <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href={href("/contact")}
              className="flex items-center justify-center rounded-2xl border border-line bg-surface/60 px-7 py-4 text-sm font-semibold text-slate-200 backdrop-blur-sm transition-colors duration-200 hover:border-sapphire-400/40 hover:text-white"
            >
              {t("Solicită demo")}
            </Link>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-slate-500"
          >
            <span>
              <strong className="font-semibold text-white">4</strong> {t("sisteme integrate")}
            </span>
            <span className="hidden h-4 w-px bg-line sm:block" />
            <span>
              <strong className="font-semibold text-white">{language === "en" ? "99.9%" : "99,9%"}</strong>{" "}
              {t("uptime")}
            </span>
            <span className="hidden h-4 w-px bg-line sm:block" />
            <span>
              {t("Suport")} <strong className="font-semibold text-white">{t("dedicat")}</strong>
            </span>
          </motion.div>
        </motion.div>

        {/*
          Scena diagramei. Etichetele se rotesc pe cercuri și ies în afara lor cu
          jumătate din lățime, deci diagrama are nevoie de loc în jur, nu doar de
          propriul pătrat. Pe telefon e micșorată proporțional (scale nu schimbă
          așezarea în pagină), iar scena are exact înălțimea ei vizibilă; pe
          tabletă, unde cercurile cu domenii apar, scena lasă loc deasupra și
          dedesubt, ca etichetele să nu cadă peste text. Diagrama repetă produsele
          din secțiunea următoare, deci e ascunsă cititoarelor de ecran.
        */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="relative h-[314px] min-w-0 min-[380px]:h-[366px] min-[440px]:h-[436px] sm:h-[600px] lg:h-[520px]"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[0.72] min-[380px]:scale-[0.84] min-[440px]:scale-100">
            <OrbitSystem />
          </div>
        </motion.div>
      </div>

      {/* marquee */}
      <div className="relative mt-10 border-y border-line py-5 sm:mt-16 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="animate-marquee flex w-max gap-12">
          {[...marqueeItems, ...marqueeItems].map((label, i) => (
            <span
              key={i}
              className="flex items-center gap-12 text-sm font-medium tracking-[0.2em] text-slate-500 uppercase"
            >
              {t(label)}
              <span className="h-1 w-1 rounded-full bg-sapphire-500/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
