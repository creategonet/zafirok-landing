# zafirok.com

Prima pagină lasă vizitatorul să-și aleagă domeniul, modulele și numărul de angajați, apoi îl trimite la contul nou din Factory (`factory.zafirok.com`) sau, pentru o firmă de contabilitate, din Accounting. Alegerile ajung acolo gata completate.

```bash
npm run dev      # http://localhost:3000
npx tsc --noEmit && npm run lint && npm run build
```

Site-ul se publică singur pe Vercel după push pe `main`.

## Configuratorul

- `src/lib/configurator.ts`: domeniile, modulele, prețul și adresa cu care se deschide contul nou.
- `src/lib/configurator-store.ts`: alegerile vizitatorului, păstrate 30 de zile în browser (`zafirok_configurator`, trecut și în politica de cookie-uri).
- `src/components/configurator/`: domeniile, modulele și fereastra.
- `src/lib/home-copy.ts`: textele primei pagini, în română, rusă și engleză.

Numele, modulele existente pentru fiecare domeniu și prețurile sunt cele din Factory. Când se schimbă acolo (`lib/signup-setup.ts`, `docs/signup-setup.md`), se schimbă și aici.

Adresele trimise:

- Factory: `/setup?type=windows&modules=site,finance&employees=6&lang=ro`
- Accounting: `/signup?employees=5&companies=40&lang=ro`

„Schimbă” din programe duce înapoi la `/?type=…&modules=…&employees=…#configurator`, cu fereastra deschisă. În adrese nu se pune nimic personal.

Local, `NEXT_PUBLIC_FACTORY_ORIGIN` și `NEXT_PUBLIC_ACCOUNTING_ORIGIN` duc spre programele pornite pe calculator, iar în Factory `ZAFIROK_SITE_ORIGIN` duce înapoi.

## Reguli

- Zafirok Auto Service și Zafirok Construction sunt site-uri aparte: au link numai în subsol.
- Paginile vechi `/produse` și `/alege-modul` duc la prima pagină.
- Fotografiile domeniilor stau în `public/domenii`, 720 × 540, webp.
