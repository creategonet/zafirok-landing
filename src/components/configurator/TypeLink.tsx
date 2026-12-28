"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { fieldUrl, type TypeId } from "@/lib/configurator";
import { configurator } from "@/lib/configurator-store";

/** Un domeniu apăsat duce direct la contul nou, fără alte întrebări: modulele lui obișnuite pornesc singure. */
export function TypeLink({ id, className, children }: { id: TypeId; className: string; children: ReactNode }) {
  const { language } = useLanguage();
  return (
    <a href={fieldUrl(id, language)} rel="nofollow" draggable={false} onClick={() => configurator.startField(id)} className={className}>
      {children}
    </a>
  );
}
