"use client";

import { createContext, useContext, useEffect } from "react";
import { isLanguage, LANGUAGE_COOKIE, localizedPath, pathWithoutLanguage, type Language } from "@/lib/i18n";
import type { SiteStrings, SiteText } from "@/lib/translations/site";

const LanguageContext = createContext<{ language: Language; strings: SiteStrings | null }>({
  language: "ro",
  strings: null,
});

/** Ține minte un an limba aleasă, ca prima pagină să se deschidă direct în ea. */
export function rememberLanguage(language: Language) {
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${LANGUAGE_COOKIE}=${language}; path=/; max-age=31536000; samesite=lax${secure}`;
}

/** Limba vine din adresa paginii, iar textele numai pentru limba aceea. */
export function LanguageProvider({
  language,
  strings,
  children,
}: {
  language: Language;
  strings: SiteStrings | null;
  children: React.ReactNode;
}) {
  // Alegerea făcută înainte ca fiecare limbă să aibă adresa ei stătea în
  // localStorage. O mutăm o singură dată în cookie.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("zafirok-language");
      if (!saved) return;
      window.localStorage.removeItem("zafirok-language");
      if (!isLanguage(saved)) return;
      rememberLanguage(saved);
      if (saved !== language && pathWithoutLanguage(window.location.pathname) === "/") {
        window.location.replace(localizedPath("/", saved));
      }
    } catch {
      // Stocare blocată: rămâne limba din adresă.
    }
  }, [language]);

  return <LanguageContext.Provider value={{ language, strings }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const { language, strings } = useContext(LanguageContext);
  return {
    language,
    t: (text: SiteText) => strings?.[text] ?? text,
    href: (path: string) => localizedPath(path, language),
  };
}
