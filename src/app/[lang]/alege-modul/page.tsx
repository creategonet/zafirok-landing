import type { Metadata } from "next";
import Link from "next/link";
import { FinalCTA } from "@/components/FinalCTA";
import { Navbar } from "@/components/Navbar";
import { PageSchema } from "@/components/PageSchema";
import { IconArrowRight, IconCalculator, IconFactory, IconHardHat, IconWrench } from "@/components/icons";
import { localizedPath, type Language } from "@/lib/i18n";
import { guideCopy, guideGroups, guidePrices, guideQuestions } from "@/lib/module-guide";
import { modules, PRICES_CHECKED, type ModuleId } from "@/lib/modules";
import { pageLanguage, type LanguageParams } from "@/lib/page-language";
import { pageMetadata } from "@/lib/seo";

const look: Record<ModuleId, { icon: typeof IconWrench; text: string; background: string; hover: string }> = {
  auto: { icon: IconWrench, text: "text-cyan-400", background: "bg-cyan-400/10", hover: "hover:border-cyan-400/40" },
  business: { icon: IconFactory, text: "text-violet-400", background: "bg-violet-400/10", hover: "hover:border-violet-400/40" },
  construction: { icon: IconHardHat, text: "text-amber-400", background: "bg-amber-400/10", hover: "hover:border-amber-400/40" },
  accounting: { icon: IconCalculator, text: "text-emerald-400", background: "bg-emerald-400/10", hover: "hover:border-emerald-400/40" },
};

const dateLocales: Record<Language, string> = { ro: "ro-MD", ru: "ru-RU", en: "en-GB" };

export async function generateMetadata({ params }: LanguageParams): Promise<Metadata> {
  return pageMetadata("guide", await pageLanguage(params));
}

export default async function ModuleGuidePage({ params }: LanguageParams) {
  const language = await pageLanguage(params);
  const copy = guideCopy[language];
  const checked = new Date(`${PRICES_CHECKED}T12:00:00Z`).toLocaleDateString(dateLocales[language], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <>
      <PageSchema page="guide" language={language} />
      <Navbar />
      <main className="overflow-hidden pt-28 sm:pt-32">
        <section className="relative px-5 pt-10 pb-14 sm:px-6 sm:pt-16 sm:pb-20">
          <div className="absolute top-0 left-1/2 h-[440px] w-[min(760px,100%)] -translate-x-1/2 rounded-full bg-sapphire-600/15 blur-[150px]" />
          <div className="relative mx-auto max-w-6xl">
            <span className="text-xs font-semibold tracking-[0.3em] text-sapphire-300 uppercase">{copy.eyebrow}</span>
            <h1 className="font-display mt-5 max-w-4xl text-[2.375rem] leading-[1.1] font-bold tracking-tight text-balance text-white min-[380px]:text-5xl md:text-6xl">
              {copy.title} <span className="text-gradient">{copy.accent}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">{copy.intro}</p>
            <a
              href="#preturi"
              className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-sapphire-300 transition-colors hover:text-white"
            >
              {copy.jumpToPrices}
              <IconArrowRight className="h-4 w-4 rotate-90" />
            </a>
          </div>
        </section>

        <section aria-labelledby="domenii" className="px-5 pb-16 sm:px-6 sm:pb-24">
          <div className="mx-auto max-w-6xl">
            <h2 id="domenii" className="font-display text-2xl font-bold text-white sm:text-3xl">{copy.fieldsTitle}</h2>
            <div className="mt-7 grid gap-4 sm:gap-6 lg:grid-cols-6">
              {guideGroups.map((group, index) => {
                const { icon: Icon, text, background, hover } = look[group.module];
                return (
                  <article
                    key={group.title.ro}
                    className={`flex flex-col rounded-3xl border border-line bg-surface/55 p-6 sm:p-7 ${index < 1 ? "lg:col-span-6" : "lg:col-span-3"}`}
                  >
                    <div className="flex items-center gap-4">
                      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${background} ${text}`}>
                        <Icon className="h-6 w-6" />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-bold hyphens-none! text-white">{group.title[language]}</h3>
                        <a
                          href={modules[group.module].url[language]}
                          target="_blank"
                          rel="noopener"
                          className={`mt-0.5 inline-flex min-h-8 items-center text-sm font-semibold ${text} transition-opacity hover:opacity-80`}
                        >
                          {modules[group.module].name}
                        </a>
                      </div>
                    </div>
                    <p className="mt-4 max-w-2xl leading-relaxed text-slate-400">{group.text[language]}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {group.fields.map((field) => (
                        <li key={field.url.ro}>
                          <a
                            href={field.url[language]}
                            target="_blank"
                            rel="noopener"
                            className={`inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-ink/45 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:text-white ${hover}`}
                          >
                            {field.label[language]}
                            <IconArrowRight className={`h-3.5 w-3.5 shrink-0 ${text}`} />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section aria-labelledby="preturi" className="px-5 pb-16 sm:px-6 sm:pb-24">
          <div className="mx-auto max-w-6xl">
            <h2 id="preturi" className="font-display scroll-mt-28 text-2xl font-bold text-white sm:text-3xl">{copy.pricesTitle}</h2>
            <p className="mt-3 text-slate-400">{copy.pricesIntro}</p>
            <div className="mt-7 overflow-hidden rounded-3xl border border-line bg-surface/55">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <thead className="hidden sm:table-header-group">
                  <tr className="text-xs font-semibold tracking-[0.12em] text-slate-400 uppercase">
                    <th scope="col" className="border-b border-line px-6 py-4">{copy.program}</th>
                    <th scope="col" className="border-b border-line px-6 py-4">{copy.price}</th>
                    <th scope="col" className="border-b border-line px-6 py-4">{copy.free}</th>
                  </tr>
                </thead>
                <tbody>
                  {guidePrices.map((row) => (
                    <tr key={row.module} className="block border-b border-line p-5 last:border-b-0 sm:table-row sm:p-0">
                      <th scope="row" className="block align-top font-semibold text-white sm:table-cell sm:border-b sm:border-line sm:px-6 sm:py-5">
                        <a
                          href={modules[row.module].url[language]}
                          target="_blank"
                          rel="noopener"
                          className="underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white"
                        >
                          {modules[row.module].name}
                        </a>
                      </th>
                      <td className="mt-2 block align-top leading-relaxed text-slate-300 sm:table-cell sm:border-b sm:border-line sm:px-6 sm:py-5">
                        {row.price[language]}
                      </td>
                      <td className="mt-2 block align-top leading-relaxed text-slate-400 sm:table-cell sm:border-b sm:border-line sm:px-6 sm:py-5">
                        <span className="sm:hidden">{copy.free}: </span>
                        {row.free[language]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              {copy.checked} <time dateTime={PRICES_CHECKED}>{checked}</time>.
            </p>
          </div>
        </section>

        <section aria-labelledby="intrebari" className="px-5 pb-16 sm:px-6 sm:pb-24">
          <div className="mx-auto max-w-6xl">
            <h2 id="intrebari" className="font-display text-2xl font-bold text-white sm:text-3xl">{copy.questionsTitle}</h2>
            <dl className="mt-7 grid gap-4 md:grid-cols-2 md:gap-5">
              {guideQuestions.map(({ question, answer }) => (
                <div key={question.ro} className="rounded-3xl border border-line bg-surface/45 p-6 sm:p-7">
                  <dt className="font-display text-lg font-semibold text-white">{question[language]}</dt>
                  <dd className="mt-3 leading-7 text-slate-400">{answer[language]}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-col justify-between gap-6 rounded-3xl border border-sapphire-400/20 bg-sapphire-500/8 p-6 sm:p-8 lg:flex-row lg:items-center">
              <div>
                <h2 className="font-display text-xl font-bold text-white">{copy.helpTitle}</h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">{copy.helpText}</p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <a href="tel:+37369113495" className="rounded-xl bg-sapphire-500 px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-sapphire-400">
                  {copy.call}
                </a>
                <Link
                  href={localizedPath("/contact", language)}
                  className="rounded-xl border border-line px-6 py-3.5 text-center text-sm font-semibold text-slate-200 transition-colors hover:border-sapphire-400/40 hover:text-white"
                >
                  {copy.write}
                </Link>
              </div>
            </div>
          </div>
        </section>
        <FinalCTA />
      </main>
    </>
  );
}
