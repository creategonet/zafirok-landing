"use client";

import { useId } from "react";
import type { HomeCopy } from "@/lib/home-copy";

const BUTTON = "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-line bg-page text-xl font-bold text-ink transition-colors hover:border-accent disabled:cursor-default disabled:text-line disabled:hover:border-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Un număr, cu minus și plus. */
export function Stepper({ label, value, min, max, onChange, c }: { label: string; value: number; min: number; max: number; onChange: (value: number) => void; c: HomeCopy }) {
  const id = useId();
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <label htmlFor={id} className="font-bold text-ink">{label}</label>
      <div className="flex items-center gap-1.5">
        <button type="button" className={BUTTON} aria-label={c.modules.less} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={value}
          onFocus={(event) => event.target.select()}
          onChange={(event) => onChange(Math.max(min, Math.min(max, Number(event.target.value.replace(/\D/g, "")))))}
          className="h-11 w-14 rounded-xl border border-line bg-page text-center text-lg font-extrabold text-ink tabular-nums focus:border-accent focus:outline-2 focus:outline-accent"
        />
        <button type="button" className={BUTTON} aria-label={c.modules.more} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
      </div>
    </div>
  );
}
