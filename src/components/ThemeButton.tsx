"use client";

import { useEffect } from "react";
import { colorBrowserBar, toggleTheme } from "@/lib/theme";
import { IconMoon, IconSun } from "./icons";
import { useLanguage } from "./LanguageProvider";

/** Trece între versiunea închisă și cea deschisă. Arată mereu versiunea în care duce. */
export function ThemeButton({ className, named }: { className: string; named?: boolean }) {
  const { t } = useLanguage();
  useEffect(colorBrowserBar, []);
  const name = named ? "" : "sr-only";
  return (
    <button type="button" onClick={toggleTheme} className={`flex cursor-pointer items-center rounded-lg font-bold transition-colors hover:text-ink ${className}`}>
      <IconMoon className="size-5 dark:hidden" />
      <span className={`dark:hidden ${name}`}>{t("Versiunea închisă")}</span>
      <IconSun className="hidden size-5 dark:block" />
      <span className={`hidden dark:inline ${name}`}>{t("Versiunea deschisă")}</span>
    </button>
  );
}
