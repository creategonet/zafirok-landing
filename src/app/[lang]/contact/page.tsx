import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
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
      <main className="relative min-h-dvh overflow-hidden px-5 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-24">
        <div className="relative mx-auto max-w-[76rem]">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-extrabold text-sapphire-600">{t("Contact")}</span>
            <h1 className="mt-5 text-[2.5rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance text-ink min-[380px]:text-5xl md:text-7xl">{t("Hai să discutăm despre")} <span className="text-sapphire-600">{t("afacerea ta.")}</span></h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-body sm:text-lg sm:leading-8">{t("Ai nevoie de suport, vrei o demonstrație sau cauți sistemul potrivit pentru echipa ta? Suntem aici să te ajutăm.")}</p>
          </div>

          <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5">
            {contacts.map((contact) => (
              <a key={contact.value} href={contact.href} className="group rounded-3xl border border-line bg-mist p-6 sm:p-7 transition-all hover:border-sapphire-600">
                <span className="font-extrabold text-sapphire-600">{t(contact.label)}</span>
                <strong className="mt-4 block text-xl break-words text-ink sm:mt-5 lg:text-2xl">{contact.value}</strong>
                <span className="mt-3 block text-sm text-body">{t(contact.note)}</span>
                <IconArrowRight className="mt-6 h-5 w-5 sm:mt-8 text-sapphire-600" />
              </a>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-stretch justify-between gap-6 rounded-3xl border border-sapphire-600 bg-sapphire-50 p-6 sm:mt-8 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sapphire-50 text-sapphire-600"><IconHeadphones className="h-6 w-6" /></span>
              <div><strong className="block text-ink">{t("Răspundem cât mai rapid")}</strong><span className="mt-1 block text-sm text-body">{t("Echipa noastră îți oferă ajutor practic și direct.")}</span></div>
            </div>
            <a href="mailto:support@creatego.net" className="shrink-0 rounded-xl bg-sapphire-600 px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-sapphire-700">{t("Trimite un email")}</a>
          </div>

          <section aria-labelledby="birouri" className="mt-12 sm:mt-16">
            <h2 id="birouri" className="text-2xl font-bold text-ink">{t("Birourile CreateGo")}</h2>
            <p className="mt-2 text-sm leading-6 text-body">{t("Zafirok este făcut de CreateGo. Ne găsești aici:")}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-5">
              {offices.map((office) => (
                <address key={office.country} className="rounded-3xl border border-line bg-mist p-6 text-body not-italic sm:p-7">
                  <strong className="block text-ink">{t(office.country)}</strong>
                  <span className="mt-2 block text-sm leading-6">{office.address}</span>
                </address>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer language={language} />
    </>
  );
}
