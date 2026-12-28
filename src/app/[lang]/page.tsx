import type { Metadata } from "next";
import Image from "next/image";
import { ModuleGrid } from "@/components/configurator/ModuleGrid";
import { Orbit } from "@/components/configurator/Orbit";
import { TypeGrid } from "@/components/configurator/TypeGrid";
import { Footer } from "@/components/Footer";
import { IconArrowRight } from "@/components/icons";
import { Navbar } from "@/components/Navbar";
import { PageSchema } from "@/components/PageSchema";
import { PlatformStats } from "@/components/PlatformStats";
import { homeCopy } from "@/lib/home-copy";
import { pageLanguage, type LanguageParams } from "@/lib/page-language";
import { getPlatformStats } from "@/lib/platform-stats";
import { pageMetadata } from "@/lib/seo";

/** Cifrele platformelor se reiau la jumătate de oră; restul paginii nu se schimbă între publicări. */
export const revalidate = 1800;

export async function generateMetadata({ params }: LanguageParams): Promise<Metadata> {
  return pageMetadata("home", await pageLanguage(params));
}

const WRAP = "mx-auto max-w-7xl px-5 sm:px-8";
const H2 = "text-2xl leading-[1.1] font-extrabold tracking-[-0.03em] text-balance text-ink md:text-4xl";
const TEXT = "mt-2 text-pretty md:text-lg";
const BUTTON = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-sapphire-600 px-6 font-bold text-white transition-colors hover:bg-sapphire-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const STORES = [
  { name: "App Store", href: "https://apps.apple.com/app/id6833885390" },
  { name: "Google Play", href: "https://play.google.com/store/apps/details?id=com.zafirok.factory" },
];

export default async function Home({ params }: LanguageParams) {
  const language = await pageLanguage(params);
  const c = homeCopy[language];
  const stats = await getPlatformStats();
  return (
    <>
      <PageSchema page="home" language={language} />
      <Navbar />
      <main>
        <Orbit />

        <section id="domenii" className={`${WRAP} scroll-mt-16 pt-10 md:pt-14`}>
          <h2 className={H2}>{c.hero.all}</h2>
          <p className={TEXT}>{c.hero.pick}</p>
          <div className="mt-4 md:mt-6">
            <TypeGrid />
          </div>
        </section>

        <section id="module" className="mt-10 scroll-mt-16 bg-mist pt-10 pb-4 md:mt-14 md:pt-14 md:pb-8">
          <div className={WRAP}>
            <h2 className={H2}>{c.modules.title}</h2>
            <p className={TEXT}>{c.modules.text}</p>
            <div className="mt-4 md:mt-6">
              <ModuleGrid />
            </div>
          </div>
        </section>

        {stats ? (
          <section id="cifre" className={`${WRAP} scroll-mt-16 pt-10 md:pt-14`}>
            <h2 className={H2}>{c.stats.title}</h2>
            <p className={TEXT}>{c.stats.text}</p>
            <div className="mt-4 md:mt-6">
              <PlatformStats stats={stats} language={language} />
            </div>
          </section>
        ) : null}

        <section className={`${WRAP} grid gap-6 py-10 md:py-14 lg:grid-cols-[1fr_1.7fr] lg:items-center lg:gap-14`}>
          <div>
            <h2 className={H2}>{c.look.title}</h2>
            <ul className="mt-4 space-y-3.5 md:mt-5">
              {c.look.points.map((point, index) => (
                <li key={point.title}>
                  <h3 className="font-extrabold text-ink md:text-lg">{point.title}</h3>
                  <p className="leading-snug">{point.text}</p>
                  {index === 0 ? (
                    <p className="flex gap-5">
                      {STORES.map((store) => (
                        <a key={store.name} href={store.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center rounded font-bold text-accent hover:underline focus-visible:outline-2 focus-visible:outline-accent">{store.name}</a>
                      ))}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative pr-[7%] pb-6 md:pb-8">
            <Image src={`/program/calculator-${language}.webp`} alt={c.look.desktopAlt} width={1920} height={1025} sizes="(min-width: 1280px) 720px, 88vw" className="w-full rounded-xl border border-line" />
            <Image src={`/program/telefon-${language}.webp`} alt={c.look.phoneAlt} width={690} height={1500} sizes="(min-width: 1280px) 170px, 24vw" className="absolute right-0 bottom-0 w-[22%] rounded-xl border-3 border-night md:rounded-3xl md:border-6" />
          </div>
        </section>

        <section id="preturi" className="scroll-mt-16 border-t border-line">
          <div className={`${WRAP} py-10 md:py-14`}>
            <h2 className={H2}>{c.prices.title}</h2>
            <p className={TEXT}>{c.prices.text}</p>
            <div className="mt-4 grid items-start gap-3 md:mt-6 md:grid-cols-3 md:gap-4">
              {c.prices.cards.map((card) => (
                <section key={card.title} className="rounded-2xl border border-line bg-raised px-4 pt-3.5 pb-1.5 md:px-5 md:pt-4">
                  <h3 className="mb-1.5 text-lg font-extrabold tracking-tight text-ink">{card.title}</h3>
                  <dl>
                    {card.lines.map(([name, amount]) => (
                      <div key={name} className="flex items-baseline justify-between gap-4 border-t border-line py-2 text-[0.9375rem] leading-snug">
                        <dt>{name}</dt>
                        <dd className="shrink-0 font-extrabold whitespace-nowrap text-ink tabular-nums">{amount}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>
            <a href="#module" className={`mt-5 w-full sm:w-auto ${BUTTON}`}>
              {c.prices.calculate}
              <IconArrowRight className="size-5" />
            </a>
          </div>
        </section>

        <section id="clienti" className="bg-mist py-10 md:py-14">
          <div className={WRAP}>
            <h2 className={H2}>{c.clients.title}</h2>
            <div className="mt-4 grid gap-5 md:mt-6 md:grid-cols-3 md:gap-8">
              {c.clients.items.map((client) => (
                <figure key={client.name} className="flex flex-col border-t-2 border-ink pt-3.5">
                  <blockquote className="flex-1 leading-relaxed text-ink">{client.quote}</blockquote>
                  <figcaption className="mt-3 text-[0.9375rem] leading-snug">
                    <strong className="block font-extrabold text-ink">{client.name}</strong>
                    {client.company}
                    <span className="block">{client.program}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className={`${WRAP} grid gap-4 py-10 md:py-14 lg:grid-cols-[1fr_2fr] lg:gap-14`}>
          <h2 className={H2}>{c.questions.title}</h2>
          <div>
            {c.questions.items.map(([question, answer]) => (
              <details key={question} className="group border-t border-line last:border-b">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-2 leading-snug font-extrabold text-ink focus-visible:outline-2 focus-visible:outline-accent md:text-lg [&::-webkit-details-marker]:hidden">
                  {question}
                  <span aria-hidden className="text-2xl leading-none font-bold text-accent group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pb-4 leading-relaxed">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={`${WRAP} pb-10 md:pb-14`}>
          <div className="flex flex-col gap-4 rounded-2xl bg-deep p-5 text-[#c5cde0] md:flex-row md:items-center md:justify-between md:px-8 md:py-6">
            <div>
              <h2 className="text-xl leading-tight font-extrabold tracking-[-0.02em] text-white md:text-2xl">{c.help.title}</h2>
              <p className="mt-1">{c.help.text}</p>
            </div>
            <a href="tel:+37369113495" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-white px-5 font-extrabold text-night transition-colors hover:bg-[#eef1ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              {c.help.call}
            </a>
          </div>
        </section>
      </main>
      <Footer language={language} />
    </>
  );
}
