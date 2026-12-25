import type { Metadata } from "next";
import { LegalShell, LegalSection, LegalTable } from "@/components/LegalShell";
import { ConsentSettingsButton } from "@/components/ConsentSettingsButton";
import { localizedPath } from "@/lib/i18n";
import { pageLanguage, type LanguageParams } from "@/lib/page-language";
import { pageMetadata } from "@/lib/seo";
import { translator } from "@/lib/translate";

export async function generateMetadata({ params }: LanguageParams): Promise<Metadata> {
  return pageMetadata("cookies", await pageLanguage(params));
}

export default async function CookiesPage({ params }: LanguageParams) {
  const language = await pageLanguage(params);
  const t = translator(language);
  return (
    <LegalShell
      language={language}
      eyebrow={t("Cookie-uri")}
      title={t("Ce se salvează în browserul tău")}
      intro={t("Site-ul funcționează complet și dacă refuzi tot ce nu e strict necesar. Nu ascundem opțiunea de refuz și nu îți cerem alegerea din nou la fiecare vizită.")}
      updated={t("25 decembrie 2026")}
    >
      <LegalSection number={1} title={t("Alegerea ta, oricând")}>
        <p>
          {t("Îți poți schimba opțiunile în orice moment, fără să ne scrii și fără să îți creezi cont. Retragerea are efect imediat pentru vizitele următoare.")}
        </p>
        <div className="pt-1">
          <ConsentSettingsButton />
        </div>
      </LegalSection>

      <LegalSection number={2} title={t("Strict necesare")}>
        <p>
          {t("Fără ele site-ul nu poate funcționa, așa că nu îți cerem acordul pentru ele. Nu te urmăresc și nu ajung la nimeni altcineva.")}
        </p>
        <LegalTable
          head={[t("Ce salvăm"), t("La ce folosește"), t("Cât stă")]}
          rows={[
            [
              <code key="lang">zafirok_language</code>,
              t("Ține minte limba pe care ai ales-o: română, rusă sau engleză"),
              t("12 luni"),
            ],
            [
              <code key="consent">zafirok_consent</code>,
              t("Reține chiar alegerea ta privind cookie-urile, ca să nu te întrebăm iar"),
              t("12 luni"),
            ],
            [
              <code key="configurator">zafirok_configurator</code>,
              t("Ține minte domeniul, modulele și numărul de angajați alese pe prima pagină, ca să nu le alegi din nou"),
              t("30 de zile"),
            ],
            [
              <code key="theme">zafirok_theme</code>,
              t("Ține minte dacă ai ales versiunea închisă sau deschisă a site-ului"),
              t("Până ștergi datele site-ului din browser"),
            ],
          ]}
        />
      </LegalSection>

      <LegalSection number={3} title={t("Statistici")}>
        <p>
          {t("Înregistrarea vizitei, făcută cu instrumentul nostru: ce pagini deschizi, unde apeși și cum derulezi. Ne arată unde se blochează oamenii și pornește numai dacă accepți statisticile.")}
        </p>
        <p>
          {t("Ce scrii se ascunde înainte să plece din browser. În browser rămâne un cod al vizitei, până închizi fila. Înregistrările se șterg după 30 de zile, iar dacă îți retragi acordul, vizita în curs se șterge pe loc.")}
        </p>
        <p>
          {t("Vizitele le numărăm separat, fără cookie-uri și fără să salvăm ceva în browser: pagina deschisă, locul din care ai venit, de exemplu Google sau Facebook, și ce alegi pe prima pagină: domeniul și modulele.")}
        </p>
      </LegalSection>

      <LegalSection number={4} title={t("Marketing")}>
        <p>{t("Pornesc numai cu acordul tău explicit și pot fi oprite oricând.")}</p>
        <LegalTable
          head={[t("Furnizor"), t("Ce face"), t("Unde ajung datele")]}
          rows={[
            [
              <strong key="meta">Meta Pixel</strong>,
              t("Măsoară câți vizitatori vin din campaniile noastre de promovare și ne ajută să nu arătăm reclame celor care ne-au contactat deja"),
              t("Meta Platforms Inc., Statele Unite"),
            ],
            [
              <strong key="google">Google Ads</strong>,
              t("Măsoară câți vizitatori vin din campaniile noastre de promovare și ne ajută să nu arătăm reclame celor care ne-au contactat deja"),
              t("Google LLC, Statele Unite"),
            ],
          ]}
        />
        <p>
          {t("Amândouă transmit adresa IP și identificatori de dispozitiv către Meta și Google, în Statele Unite. De aceea le tratăm ca transfer internațional și le pornim doar pe baza consimțământului explicit, conform")} <strong>{t("art. 49 alin. (1) lit. a)")}</strong> {t("din Legea nr. 195/2024. Detalii în")}{" "}
          <a href={localizedPath("/confidentialitate", language)}>{t("Politica de confidențialitate")}</a>.
        </p>
      </LegalSection>

      <LegalSection number={5} title={t("Cum le ștergi din browser")}>
        <p>
          {t("Pe lângă panoul nostru de setări, poți șterge sau bloca tot ce salvează site-urile direct din browser, de obicei din secțiunea de confidențialitate. Reține că blocarea totală afectează multe site-uri, nu doar pe al nostru.")}
        </p>
      </LegalSection>
    </LegalShell>
  );
}
