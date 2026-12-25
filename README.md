# zafirok.com

Prima pagină lasă vizitatorul să-și aleagă domeniul, modulele și numărul de angajați, apoi îl trimite la contul nou din Factory (`factory.zafirok.com`) sau, pentru o firmă de contabilitate, din Accounting. Alegerile ajung acolo gata completate.

```bash
npm run dev      # http://localhost:3000
npx tsc --noEmit && npm run lint && npm run build
```

Site-ul se publică singur pe Vercel după push pe `main`.

## Configuratorul

- `src/lib/configurator.ts`: domeniile, modulele, felurile de site, prețurile și adresa cu care se deschide contul nou.
- `src/lib/configurator-store.ts`: alegerile vizitatorului, păstrate 30 de zile în browser (`zafirok_configurator`, trecut și în politica de cookie-uri).
- `src/components/configurator/ModulePicker.tsx`: lista cu prețul lângă fiecare alegere, aceeași în pagină și în fereastră.
- `src/lib/count.ts`: spune numărătorii din CRM ce se apasă.
- `src/lib/home-copy.ts`: textele primei pagini, în română, rusă și engleză.

Reguli stabilite de proprietar pe 25 decembrie 2026:

- În listă stau numai lucruri de bază, cu nume pe care clientul le știe, chiar dacă se repetă (CRM înseamnă și clienți, și comenzi). Fără bancă, e-Factura, email, salarii: pe acestea le găsește după ce intră.
- La fiecare domeniu se adaugă doar ce îi e propriu (`extras` din `TYPES`).
- Nimic nu e bifat dinainte: numărăm ce apasă oamenii și hotărâm apoi ce rămâne. Cifrele sunt în admin.creatego.net, Analytics, zafirok.com, „Ce aleg oamenii”. Un modul sau un domeniu nou se adaugă și în `src/lib/analytics/choices.ts` din depozitul CRM-ului.
- Se poate cumpăra un singur modul: site-ul (12 $ pe an, opțiunile lui 1 $ pe lună fiecare), finanțele sau depozitul. Atunci adresa are `plan=modules`, iar clienții, comenzile și restul apar în cont oprite.
- Un domeniu se cumpără pe crelto.com și se leagă singur de site.

Prețurile sunt cele din Factory (`lib/billing/plans.ts`). Când se schimbă acolo, se schimbă și `PRICE` de aici, și lista din `home-copy.ts`.

Adresele trimise:

- Factory: `/setup?type=windows&modules=site,crm,finance,team&site=ecommerce&extras=blog,domain&employees=6&lang=ro`
- Accounting: `/signup?employees=5&companies=40&lang=ro`

„Schimbă” din programe duce înapoi la `/?type=…&modules=…&employees=…#configurator`, cu fereastra deschisă. În adrese nu se pune nimic personal.

Local, `NEXT_PUBLIC_FACTORY_ORIGIN` și `NEXT_PUBLIC_ACCOUNTING_ORIGIN` duc spre programele pornite pe calculator, iar în Factory `ZAFIROK_SITE_ORIGIN` duce înapoi.

## Primul ecran

`src/components/configurator/Orbit.tsx` ține „Zafirok AI” în mijloc, cu numele domeniilor rotindu-se pe două elipse, în sensuri opuse. Rotirea e numai CSS (`.orbit` din `globals.css`), iar la 3,6 secunde pleacă o rază spre un domeniu și în mijloc apar modulele lui. Un domeniu apăsat deschide fereastra. După orice schimbare de nume sau de mărimi se verifică o rotație întreagă, în română și rusă: numele de pe cele două elipse nu trebuie să se acopere vizibil.

## Versiunea închisă și cea deschisă

Culorile sunt variabile în `globals.css`: `@theme` pentru deschisă, `html[data-theme="dark"]` pentru închisă. În pagini se folosesc `bg-page`, `bg-raised`, `bg-mist`, `text-ink`, `text-body`, `text-accent`, `border-line`; `bg-white` numai pe suprafețe care rămân albe în ambele. Pornește după dispozitiv, iar alegerea din meniu se păstrează în browser (`zafirok_theme`, trecut și în politica de cookie-uri).

## Reguli

- Zafirok Auto Service și Zafirok Construction sunt site-uri aparte: au link numai în subsol.
- Paginile vechi `/produse` și `/alege-modul` duc la prima pagină.
- Fotografiile domeniilor stau în `public/domenii`, 720 × 540, webp, iar decupajele pătrate de 320 px pentru liste în `public/domenii/mici`.
- Capturile din program stau în `public/program`, câte una pe limbă (`calculator-ro.webp`, `telefon-ro.webp`): limba din captură e limba paginii.
