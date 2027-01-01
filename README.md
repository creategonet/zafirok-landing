# zafirok.com

De pe prima pagină vizitatorul ajunge direct la contul nou, în două feluri: apasă un domeniu sau bifează module din listă. Contul se face în Factory (`factory.zafirok.com`), iar pentru o firmă de contabilitate, în Accounting.

```bash
npm run dev      # http://localhost:3000
npx tsc --noEmit && npm run lint && npm run build
```

Site-ul se publică singur pe Vercel după push pe `main`.

## Configuratorul

- `src/lib/configurator.ts`: domeniile, modulele, prețurile și adresele cu care se deschide contul nou.
- `src/lib/configurator-store.ts`: ce e bifat în listă, păstrat 30 de zile în browser (`zafirok_configurator`, trecut și în politica de cookie-uri).
- `src/components/configurator/ModulePicker.tsx`: lista cu prețul lângă fiecare alegere.
- `src/lib/count.ts`: spune numărătorii din CRM ce se apasă.
- `src/lib/home-copy.ts`: textele primei pagini, în română, rusă și engleză.

Reguli stabilite de proprietar pe 28 decembrie 2026:

- Nu mai există fereastră cu întrebări. Un domeniu apăsat duce direct la înregistrare, iar programul pornește modulele lui obișnuite; restul și le alege omul din cont. Firma de contabilitate merge la Accounting, la fel, fără angajați și companii.
- Lista „Alege ce-ți trebuie” nu ține cont de domeniu: programul costă 9 $, iar contul pornește cu ce e bifat, și dacă e un singur modul.

- Lista are două alegeri mari: „Site web” și „CRM”, care vine cu clienți și comenzi. Sub ele: Finanțe, Depozit, Programări (tot una cu rezervările online) și Poziții în Google. Fără Echipă, felul site-ului, limbi, blog sau domeniu: omul începe cu o pagină și le adaugă din cont.

Reguli stabilite de proprietar pe 25 decembrie 2026:

- În listă stau numai lucruri de bază. Fără bancă, e-Factura, email, salarii: pe acestea le găsește după ce intră.
- Nimic nu e bifat dinainte: numărăm ce apasă oamenii și hotărâm apoi ce rămâne. Cifrele sunt în admin.creatego.net, Analytics, zafirok.com, „Ce aleg oamenii”. Un modul sau un domeniu nou se adaugă și în `src/lib/analytics/choices.ts` din depozitul CRM-ului.
- Se poate cumpăra un singur modul: site-ul (12 $ pe an), finanțele sau depozitul. Atunci adresa are `plan=modules`, iar clienții, comenzile și restul apar în cont oprite.
- Un domeniu se cumpără pe crelto.com și se leagă singur de site.

Prețurile sunt cele din Factory (`lib/billing/plans.ts`). Când se schimbă acolo, se schimbă și `PRICE` de aici, și lista din `home-copy.ts`. Modulul plătit al unui domeniu (+10 $) e scris numai în lista de prețuri.

Adresele trimise:

- Un domeniu: `/setup?type=windows&lang=ro` în Factory. Fără `modules`, Factory pornește modulele obișnuite ale domeniului.
- Lista: `/setup?type=other&modules=site,crm,finance&site=landing&lang=ro`.
- Firmă de contabilitate: `/signup?lang=ro` în Accounting.

„Schimbă” din programe duce înapoi la `/?type=…&modules=…#configurator`: cu module, la listă, cu ele bifate; fără, la domenii. Domeniul din adresă nu se ține minte. Numele scoase din listă (`orders`, `clients`, `team`, `bookings`) se citesc în continuare, ca `crm` și `schedule`. În adrese nu se pune nimic personal.

Local, `NEXT_PUBLIC_FACTORY_ORIGIN` și `NEXT_PUBLIC_ACCOUNTING_ORIGIN` duc spre programele pornite pe calculator, iar în Factory `ZAFIROK_SITE_ORIGIN` duce înapoi.

## Cifrele

„Zafirok în cifre” adună numai ce arată deja public celelalte platforme (`src/lib/platform-stats.ts`): Factory, Accounting și Auto prin adresele lor publice, Crelto din prima pagină în engleză. Reguli ale proprietarului, 28 decembrie 2026: în celelalte platforme nu se schimbă nimic pentru cifre, iar pe pagină nu scrie de unde vin. Construction nu arată nicio cifră public, deci nu intră în sumă. Auto și Crelto arată numai ultimele 7 zile, așa că suma pe 30 de zile e mai mică decât cea reală.

Pagina se reface la jumătate de oră. Dacă o platformă nu răspunde sau Crelto își schimbă prima pagină, rămân cifrele de dinainte; la build, secțiunea lipsește până la următoarea încercare. Nu se arată zerouri și niciun total fără o platformă.

## Articolele

Adresele: `/blog`, `/ru/blog`, `/en/blog`. Textele stau în `src/content/blog/<articol>/<ro|ru|en>.json`, zilele în `src/content/blog/calendar.json`, capturile în `public/blog/<limbă>/`.

- Un articol cu data în viitor răspunde 404 și lipsește din listă, din hartă și din „Mai citește”. La ora lui apare singur, de la prima cerere, fără publicare nouă: lista, articolele și harta se fac la fiecare cerere (`force-dynamic`). Nu le trece pe `revalidate`: primul vizitator ar primi pagina veche, adică „nu există”. `BLOG_NOW=2027-01-10T09:01:00+02:00 npx next start` arată site-ul la altă dată, numai pe calculator.
- `node scripts/blog.mjs` verifică textele și reface `index.json`. Se rulează după orice schimbare din texte sau din calendar; la fiecare build se rulează singur și oprește publicarea dacă găsește o greșeală.
- `node scripts/blog.mjs poze DIR` face capturile pentru web din `DIR/<limbă>/<nume>.png` și rescrie `pictures.json`.
- Linkul spre alt articol se scrie `[text](blog:<articol>)` și merge numai spre unul care apare mai devreme. Scriptul oprește greșelile.
- Când schimbi conținutul unui articol deja apărut, adaugi `updatedAt` în calendar. Dacă nu s-a schimbat conținutul, data rămâne.

## Primul ecran

`src/components/configurator/Orbit.tsx` ține „Zafirok AI” în mijloc, cu numele domeniilor rotindu-se pe două elipse, în sensuri opuse. Rotirea e numai CSS (`.orbit` din `globals.css`), iar la 3,6 secunde pleacă o rază spre un domeniu și în mijloc apar modulele lui. Un domeniu apăsat duce la contul nou. După orice schimbare de nume sau de mărimi se verifică o rotație întreagă, în română și rusă: numele de pe cele două elipse nu trebuie să se acopere vizibil.

## Versiunea închisă și cea deschisă

Culorile sunt variabile în `globals.css`: `@theme` pentru deschisă, `html[data-theme="dark"]` pentru închisă. În pagini se folosesc `bg-page`, `bg-raised`, `bg-mist`, `text-ink`, `text-body`, `text-accent`, `border-line`; `bg-white` numai pe suprafețe care rămân albe în ambele. Pornește după dispozitiv, iar alegerea din meniu se păstrează în browser (`zafirok_theme`, trecut și în politica de cookie-uri).

## Reguli

- Zafirok Auto Service și Zafirok Construction sunt site-uri aparte: au link numai în subsol.
- Paginile vechi `/produse` și `/alege-modul` duc la prima pagină.
- Fotografiile domeniilor stau în `public/domenii`, 720 × 540, webp, iar decupajele pătrate de 320 px în `public/domenii/mici`. De la scoaterea ferestrei nu mai apar în pagină.
- Capturile din program stau în `public/program`, câte una pe limbă (`calculator-ro.webp`, `telefon-ro.webp`): limba din captură e limba paginii.
