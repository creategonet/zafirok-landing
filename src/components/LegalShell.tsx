import type { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import type { Language } from "@/lib/i18n";
import { translator } from "@/lib/translate";

/**
 * Cadrul comun al paginilor juridice. Ține tipografia documentelor lungi
 * separată de restul site-ului: rând de citit îngust, ierarhie clară, fără
 * efectele vizuale din paginile de prezentare.
 */
export function LegalShell({
  language,
  eyebrow,
  title,
  intro,
  updated,
  children,
}: {
  language: Language;
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  children: ReactNode;
}) {
  const t = translator(language);
  return (
    <>
      <Navbar />
      <main className="overflow-hidden pt-2">
        <section className="relative px-5 pt-10 pb-14 sm:px-6 sm:pt-16 sm:pb-20">
          <div className="relative mx-auto max-w-3xl">
            <span className="font-extrabold text-sapphire-600">
              {eyebrow}
            </span>
            <h1 className="mt-5 text-[2rem] leading-tight font-extrabold tracking-[-0.03em] text-balance break-words text-ink min-[380px]:text-4xl md:text-6xl">
              {title}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-body sm:mt-7 sm:text-lg">{intro}</p>
            <p className="mt-6 border-t border-line pt-6 text-sm text-body">
              {t("Ultima actualizare:")} {updated}
            </p>
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-6 sm:pb-28">
          <div className="legal-body mx-auto max-w-3xl">{children}</div>
        </section>
      </main>
      <Footer language={language} />
    </>
  );
}

/** Secțiune numerotată, ca trimiterile din corespondență să fie fără echivoc. */
export function LegalSection({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-line py-10 first:border-t-0 first:pt-0">
      <h2 className="flex gap-3 text-xl font-semibold text-balance text-ink sm:gap-4 md:text-2xl">
        <span className="pt-0.5 text-base text-sapphire-600 tabular-nums">
          {String(number).padStart(2, "0")}
        </span>
        {title}
      </h2>
      <div className="mt-5 space-y-4 text-[15px] leading-relaxed break-words text-body">{children}</div>
    </section>
  );
}

/** Tabel cu derulare proprie, ca pagina să nu se miște lateral pe telefon. */
export function LegalTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
        <thead>
          <tr>
            {head.map((cell) => (
              <th
                key={cell}
                className="border-b border-line bg-mist px-4 py-3 text-xs font-semibold tracking-[0.12em] text-body uppercase"
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="border-b border-line px-4 py-3 align-top text-body last:border-r-0"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
