import type { Metadata } from "next";
import Image from "next/image";
import { ModuleGrid } from "@/components/configurator/ModuleGrid";
import { StartButton } from "@/components/configurator/StartButton";
import { TypeGrid } from "@/components/configurator/TypeGrid";
import { Footer } from "@/components/Footer";
import { IconArrowRight } from "@/components/icons";
import { Navbar } from "@/components/Navbar";
import { PageSchema } from "@/components/PageSchema";
import { homeCopy } from "@/lib/home-copy";
import { pageLanguage, type LanguageParams } from "@/lib/page-language";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LanguageParams): Promise<Metadata> {
  return pageMetadata("home", await pageLanguage(params));
}

const WRAP = "mx-auto max-w-7xl px-5 sm:px-8";
const H2 = "text-[2rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance text-ink md:text-5xl";
const BUTTON = "inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-sapphire-600 px-7 font-bold text-white transition-colors hover:bg-sapphire-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapphire-600";
const STORES = [
  { name: "App Store", href: "https://apps.apple.com/app/id6833885390" },
  { name: "Google Play", href: "https://play.google.com/store/apps/details?id=com.zafirok.factory" },
];

function PriceLines({ lines }: { lines: string[][] }) {
  return (
    <dl className="mt-5">
      {lines.map(([name, amount]) => (
        <div key={name} className="flex items-baseline justify-between gap-6 border-t border-line py-3.5">
          <dt className="leading-snug">{name}</dt>
          <dd className="shrink-0 text-lg font-extrabold text-ink tabular-nums">{amount}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function Home({ params }: LanguageParams) {
  const language = await pageLanguage(params);
  const c = homeCopy[language];
  return (
    <>
      <PageSchema page="home" language={language} />
      <Navbar />
      <main>
        <section id="domenii" className={`${WRAP} scroll-mt-20 pt-8 md:pt-14`}>
          <h1 className="text-[clamp(2.25rem,11.5vw,2.75rem)] leading-none font-extrabold tracking-[-0.045em] text-balance text-ink md:text-7xl">{c.hero.title}</h1>
          <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-pretty md:mt-5 md:text-xl">{c.hero.text}</p>
          <div className="mt-6 md:mt-9">
            <TypeGrid />
          </div>
        </section>

        <section id="module" className="mt-16 scroll-mt-16 bg-mist pt-14 pb-6 md:mt-24 md:pt-24 md:pb-14">
          <div className={WRAP}>
            <h2 className={H2}>{c.modules.title}</h2>
            <p className="mt-3 text-[1.0625rem] md:text-xl">{c.modules.text}</p>
            <div className="mt-7 md:mt-10">
              <ModuleGrid />
            </div>
          </div>
        </section>

        <section className={`${WRAP} py-16 md:py-24`}>
          <h2 className={H2}>{c.look.title}</h2>
          <div className="relative mt-7 pb-10 md:mt-10 md:pb-0">
            <Image src="/program-calculator.webp" alt={c.look.desktopAlt} width={1920} height={1025} sizes="(min-width: 1280px) 1060px, 92vw" className="w-full rounded-xl border border-line md:w-[86%] md:rounded-2xl" />
            <Image src="/program-telefon.webp" alt={c.look.phoneAlt} width={690} height={1500} sizes="(min-width: 1280px) 250px, 30vw" className="absolute right-0 bottom-0 w-[28%] rounded-2xl border-4 border-ink md:bottom-[-3rem] md:w-[20%] md:rounded-[2rem] md:border-8" />
          </div>
          <ul className="mt-8 grid gap-6 md:mt-20 md:grid-cols-3 md:gap-10">
            {c.look.points.map((point, index) => (
              <li key={point.title}>
                <h3 className="text-xl font-extrabold tracking-tight text-ink">{point.title}</h3>
                <p className="mt-1.5 leading-relaxed">{point.text}</p>
                {index === 0 ? (
                  <p className="mt-1 flex gap-5">
                    {STORES.map((store) => (
                      <a key={store.name} href={store.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center rounded font-bold text-sapphire-600 hover:underline focus-visible:outline-2 focus-visible:outline-sapphire-600">{store.name}</a>
                    ))}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <section id="preturi" className="scroll-mt-16 border-t border-line">
          <div className={`${WRAP} grid gap-12 py-16 md:py-24 lg:grid-cols-[1.35fr_1fr] lg:gap-20`}>
            <div>
              <h2 className={H2}>{c.prices.title}</h2>
              <p className="mt-3 text-[1.0625rem] md:text-xl">{c.prices.text}</p>
              <PriceLines lines={c.prices.lines} />
              <p className="border-t border-line pt-4 leading-relaxed">{c.prices.example}</p>
              <StartButton className={`mt-6 w-full sm:w-auto ${BUTTON}`}>
                {c.prices.calculate}
                <IconArrowRight className="size-5" />
              </StartButton>
            </div>
            <div className="self-start rounded-3xl bg-mist p-6 md:p-8">
              <h3 className="text-2xl font-extrabold tracking-tight text-ink">{c.prices.accountingTitle}</h3>
              <p className="mt-2 leading-relaxed">{c.prices.accountingText}</p>
              <PriceLines lines={c.prices.accountingLines} />
            </div>
          </div>
        </section>

        <section id="clienti" className="bg-mist py-16 md:py-24">
          <div className={WRAP}>
            <h2 className={H2}>{c.clients.title}</h2>
            <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-3 md:gap-12">
              {c.clients.items.map((client) => (
                <figure key={client.name} className="flex flex-col border-t-2 border-ink pt-5">
                  <blockquote className="flex-1 text-lg leading-relaxed text-ink">{client.quote}</blockquote>
                  <figcaption className="mt-5 leading-snug">
                    <strong className="block font-extrabold text-ink">{client.name}</strong>
                    {client.company}
                    <span className="block">{client.program}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className={`${WRAP} grid gap-8 py-16 md:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-20`}>
          <h2 className={H2}>{c.questions.title}</h2>
          <div>
            {c.questions.items.map(([question, answer]) => (
              <details key={question} className="group border-t border-line last:border-b">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg leading-snug font-extrabold text-ink focus-visible:outline-2 focus-visible:outline-sapphire-600 [&::-webkit-details-marker]:hidden">
                  {question}
                  <span aria-hidden className="text-2xl leading-none font-bold text-sapphire-600 group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pb-5 leading-relaxed">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={`${WRAP} pb-16 md:pb-24`}>
          <div className="flex flex-col gap-6 rounded-3xl bg-ink p-6 text-[#c5cde0] md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <h2 className="text-[1.75rem] leading-tight font-extrabold tracking-[-0.03em] text-white md:text-4xl">{c.help.title}</h2>
              <p className="mt-2 text-[1.0625rem] md:text-lg">{c.help.text}</p>
            </div>
            <a href="tel:+37369113495" className="inline-flex min-h-14 shrink-0 items-center justify-center rounded-xl bg-white px-6 text-lg font-extrabold text-ink transition-colors hover:bg-sapphire-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              {c.help.call}
            </a>
          </div>
        </section>
      </main>
      <Footer language={language} />
    </>
  );
}
