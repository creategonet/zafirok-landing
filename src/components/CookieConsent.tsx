"use client";

/**
 * Poarta de consimțământ pentru scripturile care nu sunt strict necesare.
 *
 * Nimic din ce ține de analiză sau publicitate nu se încarcă înainte ca
 * vizitatorul să aleagă. Alegerea se păstrează cu versiune și marcă de timp,
 * fiindcă art. 7 alin. (1) din Legea nr. 195/2024 cere ca operatorul să poată
 * demonstra consimțământul, nu doar să îl obțină.
 *
 * „Refuz" are exact aceeași greutate vizuală ca „Accept". Un refuz ascuns sub
 * un submeniu ar fi tipar întunecat și ar anula validitatea consimțământului.
 */

import { useCallback, useEffect, useState } from "react";
import { useLanguage } from "./LanguageProvider";

/** Se incrementează când se schimbă textul sau categoriile, ca să recerem alegerea. */
// 2: la marketing s-a adăugat Google Ads, deci acordul dat doar pentru Meta nu mai ajunge.
// 3: statisticile înseamnă înregistrarea vizitei. CRM-ul CreateGO cere aceeași versiune
// (`src/lib/analytics/sites.ts` din depozitul lui).
export const CONSENT_VERSION = 3;
const STORAGE_KEY = "zafirok_consent";

export interface ConsentChoice {
  analytics: boolean;
  marketing: boolean;
  version: number;
  decidedAt: string;
}

/** Evenimentul prin care scripturile află că pot porni, fără reîncărcarea paginii. */
export const CONSENT_EVENT = "zafirok:consent";

export function readConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentChoice;
    if (parsed.version !== CONSENT_VERSION) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeConsent(analytics: boolean, marketing: boolean): ConsentChoice {
  const choice: ConsentChoice = {
    analytics,
    marketing,
    version: CONSENT_VERSION,
    decidedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(choice));
  } catch {
    // Modul privat cu stocare blocată: tratăm ca refuz pe sesiunea curentă.
  }
  window.dispatchEvent(new CustomEvent<ConsentChoice>(CONSENT_EVENT, { detail: choice }));
  return choice;
}

export default function CookieConsent() {
  const { t, href } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    if (!readConsent()) setVisible(true);
  }, []);

  // Permite redeschiderea din piciorul paginii, ca retragerea să fie la fel de
  // simplă ca acordarea, cerută de art. 7 alin. (3).
  useEffect(() => {
    const reopen = () => {
      setShowDetails(true);
      setVisible(true);
    };
    window.addEventListener("zafirok:open-consent", reopen);
    return () => window.removeEventListener("zafirok:open-consent", reopen);
  }, []);

  const decide = useCallback((nextAnalytics: boolean, nextMarketing: boolean) => {
    writeConsent(nextAnalytics, nextMarketing);
    setVisible(false);
    setShowDetails(false);
  }, []);

  if (!visible) return null;
  // Acceptul și refuzul au același aspect: niciunul nu e împins în față.
  const choice = "min-h-11 cursor-pointer rounded-xl border-2 border-ink px-4 text-sm font-bold text-ink transition-colors hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapphire-600";
  const link = "font-bold text-sapphire-600 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapphire-600";
  return (
    <div role="dialog" aria-modal="false" aria-label={t("Setări de confidențialitate")} className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-6">
      <div className="mx-auto max-h-[calc(100dvh-1.5rem)] max-w-4xl overflow-y-auto rounded-2xl border border-line bg-white p-4 shadow-[0_16px_48px_-12px_rgb(12_18_34/0.35)] sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-xl text-sm leading-relaxed">
            <h2 className="text-base font-extrabold text-ink">{t("Cookie-uri și confidențialitate")}</h2>
            <p className="mt-1">
              {t("Folosim cookie-uri strict necesare pentru funcționarea site-ului. Pentru statistici, adică înregistrarea vizitei, și pentru măsurarea campaniilor avem nevoie de acordul tău. Poți refuza fără să pierzi nimic din site.")}{" "}
              {t("Detalii în")}{" "}
              <a href={href("/cookies")} className={link}>{t("Politica de cookie-uri")}</a> {t("și")}{" "}
              <a href={href("/confidentialitate")} className={link}>{t("Politica de confidențialitate")}</a>.
            </p>
          </div>
          <div className="grid shrink-0 grid-cols-2 gap-2 lg:w-72">
            <button type="button" onClick={() => decide(false, false)} className={choice}>{t("Refuz toate")}</button>
            <button type="button" onClick={() => decide(true, true)} className={choice}>{t("Accept toate")}</button>
            <button type="button" onClick={() => setShowDetails((open) => !open)} aria-expanded={showDetails} className="col-span-2 min-h-10 cursor-pointer rounded-xl text-sm font-bold text-body transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-sapphire-600">
              {showDetails ? t("Ascunde setările") : t("Setări")}
            </button>
          </div>
        </div>
        {showDetails ? (
          <>
            <div className="mt-4 grid gap-3 border-t border-line pt-4 sm:grid-cols-3">
              <CategoryRow title={t("Strict necesare")} description={t("Sesiune, preferința de limbă, securitate. Nu pot fi dezactivate.")} checked locked />
              <CategoryRow
                title={t("Statistici")}
                description={t("Înregistrarea vizitei: ce pagini deschizi, unde apeși și cum derulezi. Ce scrii nu se vede, iar înregistrarea se șterge după 30 de zile.")}
                checked={analytics}
                onChange={setAnalytics}
              />
              <CategoryRow title={t("Marketing")} description={t("Măsurarea campaniilor prin Meta și Google Ads. Implică transfer în SUA.")} checked={marketing} onChange={setMarketing} />
            </div>
            <div className="mt-4 flex justify-end">
              <button type="button" onClick={() => decide(analytics, marketing)} className={choice}>{t("Salvează alegerea")}</button>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

function CategoryRow({
  title,
  description,
  checked,
  locked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  locked?: boolean;
  onChange?: (value: boolean) => void;
}) {
  return (
    <label
      className={`flex gap-3 rounded-xl border border-line p-3.5 ${
        locked ? "opacity-60" : "cursor-pointer transition-colors duration-200 hover:bg-mist"
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={locked}
        onChange={(event) => onChange?.(event.target.checked)}
        className="mt-0.5 size-4 shrink-0 accent-sapphire-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapphire-600"
      />
      <span>
        <span className="block text-sm font-medium text-ink">{title}</span>
        <span className="mt-1 block text-xs leading-relaxed text-body">{description}</span>
      </span>
    </label>
  );
}
