import { homeCopy } from "@/lib/home-copy";
import type { Language } from "@/lib/i18n";
import { METRICS, type PlatformStats as Stats } from "@/lib/platform-stats";

const LOCALE: Record<Language, string> = { ro: "ro-RO", ru: "ru-RU", en: "en-US" };

/** Totalurile adunate, cu ce s-a adăugat în ultimele 30 de zile sub fiecare. */
export function PlatformStats({ stats, language }: { stats: Stats; language: Language }) {
  const c = homeCopy[language].stats;
  const number = new Intl.NumberFormat(LOCALE[language], { maximumFractionDigits: 0, useGrouping: "always" });
  const show = (key: (typeof METRICS)[number], period: keyof Stats) => {
    const value = stats[period][key];
    if (value === null) return "—";
    return key === "orderValueUsd" ? c.money(number.format(value)) : number.format(value);
  };
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3 xl:grid-cols-6">
      {METRICS.map((key) => (
        <div key={key} className="flex min-w-0 flex-col bg-raised px-4 py-4 md:px-5 md:py-5">
          <dt className="flex-1 text-[0.9375rem] leading-snug">{c.labels[key]}</dt>
          <dd className="mt-2 text-[clamp(1.25rem,5.6vw,1.625rem)] leading-tight font-extrabold tracking-[-0.03em] whitespace-nowrap text-ink tabular-nums">{show(key, "totals")}</dd>
          <dd className="mt-2 text-[0.8125rem] leading-snug">
            <strong className="block text-[0.9375rem] font-extrabold whitespace-nowrap text-accent tabular-nums">+{show(key, "last30Days")}</strong>
            {/* Site-urile create se cunosc numai pe 7 zile. */}
            {key === "websites" ? c.last7Days : c.last30Days}
          </dd>
        </div>
      ))}
    </dl>
  );
}
