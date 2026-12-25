"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { EMPTY_SETUP, startUrl, type TypeId } from "@/lib/configurator";
import { configurator } from "@/lib/configurator-store";

/**
 * Un domeniu apăsat deschide fereastra cu alegerile lui. Linkul de dedesubt
 * duce direct la contul nou, dacă pagina încă nu și-a pornit scripturile.
 */
export function TypeLink({ id, className, children }: { id: TypeId; className: string; children: ReactNode }) {
  const { language } = useLanguage();
  return (
    <a
      href={startUrl({ ...EMPTY_SETUP, type: id }, language)}
      rel="nofollow"
      draggable={false}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey) return;
        event.preventDefault();
        configurator.chooseType(id);
      }}
      className={className}
    >
      {children}
    </a>
  );
}
