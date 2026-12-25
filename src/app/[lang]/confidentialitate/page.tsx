import type { Metadata } from "next";
import { LegalShell, LegalSection, LegalTable } from "@/components/LegalShell";
import { pageLanguage, type LanguageParams } from "@/lib/page-language";
import { pageMetadata } from "@/lib/seo";
import { translator } from "@/lib/translate";

export async function generateMetadata({ params }: LanguageParams): Promise<Metadata> {
  return pageMetadata("privacy", await pageLanguage(params));
}

export default async function PrivacyPage({ params }: LanguageParams) {
  const language = await pageLanguage(params);
  const t = translator(language);
  return (
    <LegalShell
      language={language}
      eyebrow={t("Confidențialitate")}
      title={t("Ce date colectăm și de ce")}
      intro={t("Această pagină se referă la site-ul de prezentare zafirok.com. Aplicațiile Zafirok au fiecare propria politică, fiindcă acolo datele sunt ale clienților noștri, nu ale noastre.")}
      updated={t("25 decembrie 2026")}
    >
      <LegalSection number={1} title={t("Cine răspunde pentru datele tale")}>
        <p>
          {t("Operatorul este")} <strong>CreativMaro SRL</strong>{t(", IDNO")}{" "}
          <span className="tabular-nums">1009600037044</span>{t(", cu sediul în str. Calea Ieșilor 16, nr. 3, ap. 8V, MD-2069, Chișinău, Republica Moldova.")}{" "}
          <strong>Zafirok</strong> {t("este marca sub care oferim aplicațiile descrise pe acest site.")}
        </p>
        <p>
          {t("Plățile pentru abonamente sunt facturate de")} <strong>Create Go LLC</strong>{t(", 7901 4th St N, STE 300, St. Petersburg, FL 33702, Statele Unite, care prelucrează în acest scop numele, adresa de email și datele de facturare. Pentru orice altceva legat de datele tale, operatorul rămâne CreativMaro SRL.")}
        </p>
        <p>
          {t("Pentru orice întrebare privind datele tale sau pentru exercitarea drepturilor de mai jos, scrie la")} <a href="mailto:support@creatego.net">support@creatego.net</a>{t(". Răspundem în cel mult o lună de la primirea cererii.")}
        </p>
        <p>
          {t("Prelucrăm datele conform")} <strong>{t("Legii nr. 195/2024 privind protecția datelor cu caracter personal")}</strong>{t(", aplicabilă din 23 august 2026, iar pentru vizitatorii din Spațiul Economic European și conform Regulamentului (UE) 2016/679.")}
        </p>
      </LegalSection>

      <LegalSection number={2} title={t("Ce colectăm, în ce scop și pe ce temei")}>
        <p>
          {t("Pe site-ul de prezentare nu ai cont și nu îți cerem date pentru a naviga. Colectăm strict următoarele:")}
        </p>
        <LegalTable
          head={[t("Date"), t("Scop"), t("Temei juridic"), t("Păstrare")]}
          rows={[
            [
              t("Adresa IP, tipul browserului, pagina vizitată"),
              t("Funcționarea site-ului, securitate, prevenirea abuzurilor"),
              <>
                {t("Interes legitim,")} <strong>{t("art. 6 alin. (1) lit. f)")}</strong>
              </>,
              t("Maximum 90 de zile în jurnalele tehnice"),
            ],
            [
              t("Preferința de limbă"),
              t("Afișarea site-ului în limba aleasă"),
              t("Strict necesar pentru serviciul cerut"),
              t("12 luni"),
            ],
            [
              t("Numărul de vizite: pagina deschisă, locul din care ai venit, de exemplu Google sau Facebook, și domeniul sau modulele alese pe prima pagină"),
              t("Să știm câți oameni intră pe site și de unde. Îi numărăm fără cookie-uri, cu o amprentă făcută din adresa IP și din browser"),
              <>
                {t("Interes legitim,")} <strong>{t("art. 6 alin. (1) lit. f)")}</strong>
              </>,
              t("Amprenta se șterge la sfârșitul zilei"),
            ],
            [
              t("Înregistrarea vizitei: ce pagini deschizi, unde apeși și cum derulezi. Ce scrii se ascunde înainte să plece din browser"),
              t("Să vedem unde se blochează oamenii și să facem site-ul mai ușor de folosit"),
              <>
                {t("Consimțământ,")} <strong>{t("art. 6 alin. (1) lit. a)")}</strong>
              </>,
              t("Doar dacă accepți, 30 de zile. Dacă îți retragi acordul, vizita în curs se șterge pe loc"),
            ],
            [
              t("Identificatori publicitari Meta și Google"),
              t("Măsurarea campaniilor de promovare"),
              <>
                {t("Consimțământ,")} <strong>{t("art. 6 alin. (1) lit. a)")}</strong>
              </>,
              t("Doar dacă accepți, conform politicilor Meta și Google"),
            ],
            [
              t("Numele și adresa de email, dacă ne scrii"),
              t("Răspunsul la mesajul tău"),
              <>
                {t("Măsuri precontractuale,")} <strong>{t("art. 6 alin. (1) lit. b)")}</strong>
              </>,
              t("24 de luni de la ultima corespondență"),
            ],
          ]}
        />
        <p>
          {t("Înregistrarea vizitei și identificatorii publicitari nu pornesc înainte să alegi. Dacă refuzi, site-ul funcționează identic.")}
        </p>
      </LegalSection>

      <LegalSection number={3} title={t("Cui ajung datele")}>
        <p>
          {t("Nu vindem date și nu le facem publice. Le pot prelucra doar furnizorii de care avem nevoie ca să ținem site-ul în funcțiune:")}
        </p>
        <ul>
          <li>
            <strong>Vercel Inc.</strong>{t(", Statele Unite, găzduire și jurnale de acces.")}
          </li>
          <li>
            <strong>Meta Platforms Inc.</strong>{t(", Statele Unite, măsurarea campaniilor, numai cu acordul tău.")}
          </li>
          <li>
            <strong>Google LLC</strong>{t(", Statele Unite, măsurarea campaniilor, numai cu acordul tău.")}
          </li>
          <li>
            <strong>Contabo GmbH</strong>{t(", Germania, serverul din Franța pe care stau numărul de vizite și înregistrările. Le vede doar echipa noastră.")}
          </li>
        </ul>
        <p>
          {t("Putem transmite date și autorităților, dar numai când o obligație legală ne impune asta și numai în limita cerută.")}
        </p>
      </LegalSection>

      <LegalSection number={4} title={t("Transferuri în afara Republicii Moldova")}>
        <p>
          {t("Vercel, Meta și Google prelucrează date în Statele Unite. Transferul se face în baza")}{" "}
          <strong>{t("clauzelor contractuale standard")}</strong>{t(", mecanism admis fără autorizare prealabilă de")} <strong>{t("art. 46 alin. (2) lit. c)")}</strong> {t("din Legea nr. 195/2024, iar pentru identificatorii publicitari și în baza consimțământului tău explicit,")}{" "}
          <strong>{t("art. 49 alin. (1) lit. a)")}</strong>.
        </p>
        <p>
          {t("Numărul de vizite, înregistrările vizitelor și fișierele încărcate în aplicațiile noastre sunt stocate pe servere din")}{" "}
          <strong>{t("Franța")}</strong>{t(". Fiind în Spațiul Economic European, aceste transferuri nu necesită nicio formalitate suplimentară, conform")} <strong>{t("art. 44 alin. (2)")}</strong>.
        </p>
        <p>
          {t("Poți cere oricând o copie a garanțiilor aplicate, scriindu-ne la adresa de mai sus.")}
        </p>
      </LegalSection>

      <LegalSection number={5} title={t("Drepturile tale")}>
        <p>{t("Ai, în legătură cu datele tale, următoarele drepturi:")}</p>
        <ul>
          <li>
            <strong>{t("Acces")}</strong>{t(", să afli ce date avem despre tine, art. 15.")}
          </li>
          <li>
            <strong>{t("Rectificare")}</strong>{t(", să corectăm ce e greșit, art. 16.")}
          </li>
          <li>
            <strong>{t("Ștergere")}</strong>{t(", să eliminăm datele, art. 17.")}
          </li>
          <li>
            <strong>{t("Restricționare")}</strong>{t(", să oprim temporar prelucrarea, art. 18.")}
          </li>
          <li>
            <strong>{t("Portabilitate")}</strong>{t(", să primești datele într-un format citibil automat, art. 20.")}
          </li>
          <li>
            <strong>{t("Opoziție")}</strong>{t(", să te opui prelucrării întemeiate pe interes legitim, art. 21.")}
          </li>
          <li>
            <strong>{t("Retragerea consimțământului")}</strong>{t(", oricând și la fel de simplu cum l-ai dat, art. 7 alin. (3). Pentru cookie-uri, folosește „Setări cookie-uri\" din piciorul paginii.")}
          </li>
        </ul>
        <p>
          {t("Nu luăm decizii automatizate cu efecte juridice asupra ta și nu facem profilare pe site-ul de prezentare.")}
        </p>
      </LegalSection>

      <LegalSection number={6} title={t("Dacă nu ești mulțumit de răspunsul nostru")}>
        <p>
          {t("Scrie-ne întâi nouă, de obicei se rezolvă mai repede. Dacă nu ești mulțumit, ai dreptul să depui plângere la")} <strong>{t("Centrul Național pentru Protecția Datelor cu Caracter Personal")}</strong>{t(", str. Serghei Lazo 48, Chișinău, MD-2004, sau prin")}{" "}
          <a href="https://datepersonale.md" target="_blank" rel="noreferrer">
            datepersonale.md
          </a>
          {t(". Te poți adresa și instanței de judecată.")}
        </p>
      </LegalSection>

      <LegalSection number={7} title={t("Modificări")}>
        <p>
          {t("Când schimbăm ceva important, actualizăm data de sus și, dacă modificarea te afectează direct, îți cerem din nou alegerea privind cookie-urile. Versiunile anterioare sunt disponibile la cerere.")}
        </p>
      </LegalSection>
    </LegalShell>
  );
}
