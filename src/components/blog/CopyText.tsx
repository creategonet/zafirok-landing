"use client";

import { useState } from "react";

/** Un text gata de folosit, cu butonul care îl copiază. */
export function CopyText({ title, text, copy, copied }: { title: string; text: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line bg-mist py-2 pr-2 pl-5">
        <strong className="text-ink">{title}</strong>
        <button
          type="button"
          onClick={() => navigator.clipboard.writeText(text).then(() => { setDone(true); window.setTimeout(() => setDone(false), 2500); }).catch(() => {})}
          className="min-h-10 cursor-pointer rounded-xl border border-line bg-page px-4 text-sm font-bold text-ink transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span aria-live="polite">{done ? copied : copy}</span>
        </button>
      </div>
      <p className="px-5 py-5 text-base leading-7 whitespace-pre-line [overflow-wrap:anywhere]">{text}</p>
    </div>
  );
}
