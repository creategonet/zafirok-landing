import { languages, type Language } from "./i18n";
import { ACCOUNTING_PRICE, PRICE } from "./configurator";
import { homeCopy } from "./home-copy";
import { programs } from "./programs";
import { pages, pageUrl, SITE_URL, type PageId } from "./seo";

export const ORGANIZATION = `${SITE_URL}/#organization`;
const WEBSITE = `${SITE_URL}/#website`;

/** Cine e în spatele site-ului. Aceleași date ca pe pagina de contact. */
export const organization = {
  "@type": "Organization",
  "@id": ORGANIZATION,
  name: "Zafirok",
  url: `${SITE_URL}/`,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png`, width: 1726, height: 1422 },
  email: "support@creatego.net",
  address: { "@type": "PostalAddress", streetAddress: "Str. Serghei Lazo 8", addressLocality: "Strășeni", addressCountry: "MD" },
  contactPoint: [
    { "@type": "ContactPoint", contactType: "sales", telephone: "+37369113495" },
    { "@type": "ContactPoint", contactType: "sales", telephone: "+17867558289" },
    { "@type": "ContactPoint", contactType: "technical support", telephone: "+37322011332" },
  ],
  parentOrganization: { "@type": "Organization", name: "CreateGo", url: "https://creatego.net/" },
  sameAs: [
    "https://www.facebook.com/zafirok.systems",
    "https://www.instagram.com/zafirok.systems/",
    "https://www.youtube.com/@ZafirokSystems",
    "https://www.tiktok.com/@zafiroksystems",
  ],
};

/** Programele promovate pe site, cu prețul de pornire care se vede în pagină. */
const software = {
  business: {
    text: { ro: "Program CRM și ERP pentru producție, clinici și servicii", ru: "CRM и ERP для производства, клиник и услуг", en: "CRM and ERP software for production, clinics and services" },
    offers: [{ price: PRICE.program, per: "CRM, orders and clients, per month" }, { price: PRICE.siteYear, per: "website, per year" }],
  },
  accounting: {
    text: { ro: "Program pentru firme de contabilitate", ru: "Программа для бухгалтерских фирм", en: "Software for accounting firms" },
    offers: [{ price: ACCOUNTING_PRICE.user, per: "per user, per month" }, { price: ACCOUNTING_PRICE.company, per: "per company, per month" }],
  },
} as const;

function programList(language: Language) {
  return {
    "@type": "ItemList",
    itemListElement: (["business", "accounting"] as const).map((id, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name: programs[id].name,
        description: software[id].text[language],
        url: programs[id].url[language],
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web browser",
        publisher: { "@id": ORGANIZATION },
        offers: software[id].offers.map(({ price, per }) => ({ "@type": "Offer", price, priceCurrency: "USD", description: per })),
      },
    })),
  };
}

function webPage(page: PageId, language: Language, type = "WebPage") {
  const { title, description } = pages[page][language];
  const url = pageUrl(page, language);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: language,
    isPartOf: { "@id": WEBSITE },
    about: { "@id": ORGANIZATION },
  };
}

/** Datele structurate ale unei pagini: numai lucruri care se văd și în pagină. */
export function pageSchema(page: PageId, language: Language): object {
  const site = { "@type": "WebSite", "@id": WEBSITE, name: "Zafirok", url: `${SITE_URL}/`, inLanguage: [...languages], publisher: { "@id": ORGANIZATION } };
  const graph: object[] = [organization, site];
  if (page === "home") {
    graph.push(webPage(page, language), programList(language), {
      "@type": "FAQPage",
      inLanguage: language,
      mainEntity: homeCopy[language].questions.items.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }
  if (page === "about") graph.push(webPage(page, language, "AboutPage"));
  if (page === "blog") graph.push(webPage(page, language, "CollectionPage"));
  if (page === "contact") graph.push(webPage(page, language, "ContactPage"));
  return { "@context": "https://schema.org", "@graph": graph };
}
