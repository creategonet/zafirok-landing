"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { IconMenu, IconX } from "./icons";
import { ThemeButton } from "./ThemeButton";
import { rememberLanguage, useLanguage } from "./LanguageProvider";
import { blogCopy } from "@/lib/blog/copy";
import { homeCopy } from "@/lib/home-copy";
import { languageNames, languages, localizedPath, pathWithoutLanguage, type Language } from "@/lib/i18n";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** `paths`: adresele paginii în fiecare limbă, când diferă (articolele au adresa în limba lor). */
export function Navbar({ paths }: { paths?: Record<Language, string> }) {
  const { language, t, href } = useLanguage();
  const page = pathWithoutLanguage(usePathname());
  const [open, setOpen] = useState(false);
  const c = homeCopy[language].nav;
  const links = [
    { href: "/#domenii", label: c.fields },
    { href: "/#module", label: c.modules },
    { href: "/#preturi", label: c.prices },
    { href: "/blog", label: blogCopy[language].nav },
    { href: "/contact", label: c.contact },
  ];

  // Meniul de pe telefon se închide și cu Escape, nu doar cu butonul.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Limbile sunt linkuri simple, fiindcă altă limbă înseamnă altă pagină.
  const languageLinks = (size: string) => (
    <div className="flex gap-1" role="group" aria-label={t("Alege limba")}>
      {languages.map((code) => (
        <a
          key={code}
          href={paths?.[code] ?? localizedPath(page, code)}
          hrefLang={code}
          lang={code}
          aria-label={languageNames[code]}
          aria-current={language === code ? "true" : undefined}
          onClick={() => rememberLanguage(code)}
          className={`flex items-center justify-center rounded-lg text-sm font-bold uppercase transition-colors ${FOCUS} ${size} ${language === code ? "bg-mist text-ink" : "hover:text-ink"}`}
        >
          {code}
        </a>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 md:h-18">
        <Link href={href("/")} aria-label={t("Zafirok, pagina principală")} className={`shrink-0 rounded ${FOCUS}`}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex xl:gap-7" aria-label={t("Meniu principal")}>
          {links.map((link) => (
            <Link key={link.href} href={href(link.href)} className={`rounded py-2 font-bold text-ink transition-colors hover:text-accent ${FOCUS}`}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1 min-[360px]:gap-2 lg:gap-4">
          <div className="hidden items-center gap-1 lg:flex">
            {languageLinks("h-9 min-w-9 px-2")}
            <ThemeButton className={`size-10 justify-center ${FOCUS}`} />
          </div>
          <Link href={href("/#module")} onClick={() => setOpen(false)} className={`inline-flex min-h-11 items-center rounded-xl bg-sapphire-600 px-5 font-bold text-white transition-colors hover:bg-sapphire-700 ${FOCUS}`}>
            {c.start}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? t("Închide meniul") : t("Deschide meniul")}
            className={`flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-ink lg:hidden ${FOCUS}`}
          >
            {open ? <IconX className="size-6" /> : <IconMenu className="size-6" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav aria-label={t("Meniu mobil")} className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-line px-5 pt-2 pb-4 lg:hidden">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={href(link.href)} onClick={() => setOpen(false)} className={`block rounded py-3 text-lg font-bold text-ink ${FOCUS}`}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-between gap-3 border-t border-line pt-3">
            {languageLinks("h-11 min-w-13 px-3")}
            <ThemeButton named className={`min-h-11 gap-2 px-3 text-sm ${FOCUS}`} />
          </div>
        </nav>
      ) : null}
    </header>
  );
}
