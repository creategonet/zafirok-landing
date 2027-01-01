"use client";

import { useRef } from "react";
import { IconX } from "@/components/icons";

/** O captură din articol. Apăsată, se deschide mare, ca să se poată citi și de pe telefon. */
export function Picture({ src, small, width, height, alt, caption, enlarge, close, first = false }: {
  src: string; small: string; width: number; height: number; alt: string; caption?: string; enlarge: string; close: string; first?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const tall = height > width * 1.15;
  // O captură înaltă făcută pe calculator are nevoie de toată lățimea ca să se citească; una de telefon, nu.
  const phone = tall && width <= 1000;
  const image = (lazy: boolean) => (
    // Capturile sunt deja webp, în două mărimi, făcute odată cu articolul.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} srcSet={`${small} 800w, ${src} ${width}w`} sizes={tall ? "(max-width: 639px) 16rem, 20rem" : "(min-width: 768px) 46rem, 100vw"} width={width} height={height} alt={alt} loading={lazy ? "lazy" : undefined} decoding="async" className="block h-auto w-full" />
  );
  return (
    <figure className={tall ? "mx-auto max-w-80" : undefined}>
      <button type="button" aria-label={`${enlarge}: ${alt}`} onClick={() => dialog.current?.showModal()} className="block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-line bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
        {image(!first)}
      </button>
      {caption ? <figcaption className="mt-3 text-sm leading-6">{caption}</figcaption> : null}
      <dialog ref={dialog} aria-label={alt} onClick={(event) => event.target === event.currentTarget && dialog.current?.close()} className="m-auto max-h-[94dvh] max-w-[min(96vw,100rem)] overflow-auto overscroll-contain rounded-2xl bg-page p-0 backdrop:bg-black/70">
        <form method="dialog" className="sticky top-0 left-0 z-10 flex h-0 w-full justify-end">
          <button aria-label={close} className="m-3 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-page text-ink shadow-sm focus-visible:outline-2 focus-visible:outline-accent"><IconX className="size-5" /></button>
        </form>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={width} height={height} alt="" loading="lazy" className={`block h-auto max-w-none ${phone ? "w-[min(94vw,30rem)]" : tall ? "w-[max(94vw,44rem)] md:w-[min(94vw,56rem)]" : "w-[max(94vw,44rem)] md:w-[min(94vw,100rem)]"}`} />
      </dialog>
    </figure>
  );
}
