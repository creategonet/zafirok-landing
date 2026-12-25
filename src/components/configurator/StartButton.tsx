"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { configurator } from "@/lib/configurator-store";

/** Deschide fereastra de configurare; fără JavaScript duce la domeniile de pe prima pagină. */
export function StartButton({ className, onOpen, children }: { className: string; onOpen?: () => void; children: ReactNode }) {
  const { href } = useLanguage();
  return (
    <a
      href={href("/#domenii")}
      onClick={(event) => {
        event.preventDefault();
        onOpen?.();
        configurator.open();
      }}
      className={className}
    >
      {children}
    </a>
  );
}
