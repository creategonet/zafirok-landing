import type { Metadata } from "next";
import "./globals.css";
import { Logo } from "@/components/Logo";
import { languages, localizedPath, type Language } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Pagina nu există · Zafirok",
  robots: { index: false },
};

const copy: Record<Language, { text: string; home: string }> = {
  ro: { text: "Pagina nu există sau s-a mutat.", home: "Prima pagină" },
  ru: { text: "Страница не найдена или переехала.", home: "Главная страница" },
  en: { text: "This page does not exist or has moved.", home: "Home page" },
};

/** Adresa greșită nu spune în ce limbă citește omul, deci mesajul e în toate trei. */
export default function GlobalNotFound() {
  return (
    <html lang="ro" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-ink">
        <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-6 py-16">
          <Logo />
          <h1 className="font-display mt-10 text-6xl font-bold text-white">404</h1>
          <ul className="mt-8 space-y-3">
            {languages.map((language) => (
              <li key={language} lang={language}>
                {/* Linkuri simple: pagina asta nu are stratul comun al site-ului. */}
                <a
                  href={localizedPath("/", language)}
                  className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-2xl border border-line bg-surface/55 px-5 py-4 text-slate-300 transition-colors hover:border-sapphire-400/40 hover:text-white"
                >
                  <span>{copy[language].text}</span>
                  <strong className="text-sm font-semibold text-sapphire-300">{copy[language].home}</strong>
                </a>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  );
}
