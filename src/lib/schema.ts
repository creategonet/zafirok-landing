import { languages, type Language } from "./i18n";
import { guideQuestions } from "./module-guide";
import { modules, type ModuleId } from "./modules";
import { pages, pageUrl, SITE_URL, type PageId } from "./seo";

const ORGANIZATION = `${SITE_URL}/#organization`;
const WEBSITE = `${SITE_URL}/#website`;

/** Cine e în spatele site-ului. Aceleași date ca pe pagina de contact. */
const organization = {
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

const softwareNames: Record<ModuleId, Record<Language, string>> = {
  business: { ro: "Program CRM și ERP pentru producție, clinici și servicii", ru: "CRM и ERP для производства, клиник и услуг", en: "CRM and ERP software for production, clinics and services" },
  construction: { ro: "Program pentru firme de construcții", ru: "Программа для строительных фирм", en: "Software for construction companies" },
  auto: { ro: "Program CRM pentru service auto", ru: "CRM для автосервиса", en: "Auto repair shop software" },
  accounting: { ro: "Program pentru firme de contabilitate", ru: "Программа для бухгалтерских фирм", en: "Software for accounting firms" },
};

function software(id: ModuleId, language: Language) {
  const { name, url, monthlyUsd } = modules[id];
  return {
    "@type": "SoftwareApplication",
    name,
    description: softwareNames[id][language],
    url: url[language],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web browser",
    publisher: { "@id": ORGANIZATION },
    offers: monthlyUsd.map(({ amount, per }) => ({
      "@type": "Offer",
      price: amount,
      priceCurrency: "USD",
      description: per === "month" ? "per month" : `per ${per}, per month`,
    })),
  };
}

function programList(language: Language) {
  return {
    "@type": "ItemList",
    itemListElement: (Object.keys(modules) as ModuleId[]).map((id, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: software(id, language),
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
  if (page === "home" || page === "products" || page === "guide") graph.push(webPage(page, language), programList(language));
  if (page === "about") graph.push(webPage(page, language, "AboutPage"));
  if (page === "contact") graph.push(webPage(page, language, "ContactPage"));
  if (page === "guide") {
    graph.push({
      "@type": "FAQPage",
      inLanguage: language,
      mainEntity: guideQuestions.map(({ question, answer }) => ({
        "@type": "Question",
        name: question[language],
        acceptedAnswer: { "@type": "Answer", text: answer[language] },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
