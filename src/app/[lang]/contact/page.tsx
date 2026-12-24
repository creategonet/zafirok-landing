import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Logo } from "@/components/Logo";
import { PageSchema } from "@/components/PageSchema";
import { IconArrowRight, IconHeadphones } from "@/components/icons";
import { pageLanguage, type LanguageParams } from "@/lib/page-language";
import { pageMetadata } from "@/lib/seo";
import { translator } from "@/lib/translate";
import type { SiteText } from "@/lib/translations/site";

export async function generateMetadata({ params }: LanguageParams): Promise<Metadata> {
  return pageMetadata("contact", await pageLanguage(params));
}

const contacts: { label: SiteText; value: string; href: string; note: SiteText }[] = [
  { label: "Email", value: "support@creatego.net", href: "mailto:support@creatego.net", note: "Suport și întrebări generale" },
  { label: "Suport tehnic", value: "+373 22 011 332", href: "tel:+37322011332", note: "Asistență tehnică la telefon" },
  { label: "Vânzări, Europa", value: "+373 69 113 495", href: "tel:+37369113495", note: "Apeluri și WhatsApp" },
  { label: "Vânzări, SUA și Canada", value: "+1 786 755 8289", href: "tel:+17867558289", note: "Apeluri și WhatsApp" },
];

const offices: { country: SiteText; address: string }[] = [
  { country: "Republica Moldova", address: "Str. Serghei Lazo 8, Strășeni" },
  { country: "Statele Unite", address: "7901 4th St N STE 300, St. Petersburg, FL 33702" },
];

export default async function ContactPage({ params }: LanguageParams) {
  const language = await pageLanguage(params);
  const t = translator(language);
  return (
    <>
      <PageSchema page="contact" language={language} />
      <Navbar />
      <main className="relative min-h-dvh overflow-hidden px-5 pt-32 pb-16 sm:px-6 sm:pt-44 sm:pb-20">
        <div className="absolute top-20 left-1/2 h-[520px] w-[min(850px,100%)] -translate-x-1/2 rounded-full bg-sapphire-600/15 blur-[160px]" />
        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold tracking-[0.3em] text-sapphire-300 uppercase">{t("Contact")}</span>
            <h1 className="font-display mt-5 text-[2.5rem] leading-[1.08] font-bold tracking-tight text-balance text-white min-[380px]:text-5xl md:text-7xl">{t("Hai să discutăm despre")} <span className="text-gradient">{t("afacerea ta.")}</span></h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">{t("Ai nevoie de suport, vrei o demonstrație sau cauți sistemul potrivit pentru echipa ta? Suntem aici să te ajutăm.")}</p>
          </div>

          <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5">
            {contacts.map((contact) => (
              <a key={contact.value} href={contact.href} className="group rounded-3xl border border-line bg-surface/55 p-6 backdrop-blur-sm sm:p-7 transition-all hover:-translate-y-1 hover:border-sapphire-400/35">
                <span className="text-xs font-semibold tracking-[0.2em] text-sapphire-300 uppercase">{t(contact.label)}</span>
                <strong className="font-display mt-4 block text-xl break-words text-white sm:mt-5 lg:text-2xl">{contact.value}</strong>
                <span className="mt-3 block text-sm text-slate-500">{t(contact.note)}</span>
                <IconArrowRight className="mt-6 h-5 w-5 sm:mt-8 text-sapphire-300 transition-transform group-hover:translate-x-1" />
              </a>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-stretch justify-between gap-6 rounded-3xl border border-sapphire-400/20 bg-sapphire-500/8 p-6 sm:mt-8 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sapphire-400/10 text-sapphire-300"><IconHeadphones className="h-6 w-6" /></span>
              <div><strong className="block text-white">{t("Răspundem cât mai rapid")}</strong><span className="mt-1 block text-sm text-slate-400">{t("Echipa noastră îți oferă ajutor practic și direct.")}</span></div>
            </div>
            <a href="mailto:support@creatego.net" className="shrink-0 rounded-xl bg-sapphire-500 px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-sapphire-400">{t("Trimite un email")}</a>
          </div>

          <section aria-labelledby="birouri" className="mt-12 sm:mt-16">
            <h2 id="birouri" className="font-display text-2xl font-bold text-white">{t("Birourile CreateGo")}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">{t("Zafirok este făcut de CreateGo. Ne găsești aici:")}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-5">
              {offices.map((office) => (
                <address key={office.country} className="rounded-3xl border border-line bg-surface/55 p-6 text-slate-300 not-italic sm:p-7">
                  <strong className="block text-white">{t(office.country)}</strong>
                  <span className="mt-2 block text-sm leading-6">{office.address}</span>
                </address>
              ))}
            </div>
          </section>
        </div>
      </main>
      <footer className="border-t border-line px-5 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-6"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4"><Logo sublabel="Business Systems" /><span className="text-xs text-slate-600">© 2026 Zafirok</span></div></footer>
    </>
  );
}
