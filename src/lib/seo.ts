import type { Metadata } from "next";
import { languages, localizedPath, type Language } from "./i18n";

export const SITE_URL = "https://www.zafirok.com";

type Copy = { title: string; description: string };

/** Titlul și descrierea fiecărei pagini, în cuvintele pe care le caută oamenii. */
export const pages = {
  home: {
    path: "/",
    ro: {
      title: "CRM și ERP în Moldova pentru afaceri mici · Zafirok",
      description:
        "Program online pentru service auto, producție, servicii, construcții și firme de contabilitate: clienți, comenzi, stoc și facturi într-un loc. De la 9 $ pe lună.",
    },
    ru: {
      title: "CRM и ERP в Молдове для малого бизнеса · Zafirok",
      description:
        "Онлайн-программа для автосервиса, производства, услуг, стройки и бухгалтерских фирм: клиенты, заказы, склад и счета в одном месте. От $9 в месяц.",
    },
    en: {
      title: "CRM and ERP Software for Small Businesses · Zafirok",
      description:
        "Online software for auto repair, production, services, construction and accounting firms: clients, orders, stock and invoices in one place. From $9 a month.",
    },
  },
  products: {
    path: "/produse",
    ro: {
      title: "Programe pentru service auto, construcții și producție · Zafirok",
      description:
        "Vezi cele patru programe Zafirok: CRM + ERP pentru producție și servicii, service auto, construcții și firme de contabilitate, cu funcții și prețuri.",
    },
    ru: {
      title: "Программы для автосервиса, стройки и производства · Zafirok",
      description:
        "Четыре программы Zafirok: CRM + ERP для производства и услуг, автосервис, строительство и бухгалтерские фирмы. Функции и цены каждой программы.",
    },
    en: {
      title: "Software for Auto Repair, Construction, Production · Zafirok",
      description:
        "The four Zafirok programs: CRM + ERP for production and services, auto repair, construction and accounting firms, with features and prices.",
    },
  },
  guide: {
    path: "/alege-modul",
    ro: {
      title: "Ce program CRM sau ERP ți se potrivește și cât costă · Zafirok",
      description:
        "Alege domeniul tău și ajungi direct la programul potrivit. Vezi prețurile pe lună, perioada gratuită și când ai nevoie de CRM, de ERP sau de amândouă.",
    },
    ru: {
      title: "Какая CRM или ERP подойдёт бизнесу и сколько стоит · Zafirok",
      description:
        "Выберите свою сферу и сразу откройте подходящую программу. Цены в месяц, бесплатный период и когда нужна CRM, ERP или обе системы вместе.",
    },
    en: {
      title: "Which CRM or ERP Fits Your Business and Its Price · Zafirok",
      description:
        "Pick your field and go straight to the program that fits. See monthly prices, the free trial and when you need a CRM, an ERP or both together.",
    },
  },
  about: {
    path: "/despre",
    ro: {
      title: "Despre Zafirok, programele pentru afaceri făcute de CreateGo",
      description:
        "Zafirok este făcut de CreateGo, care dezvoltă programe pentru afaceri din 2009. Vezi de ce îl construim, cum lucrăm cu antreprenorii și ce ne ghidează.",
    },
    ru: {
      title: "О Zafirok: программы для бизнеса от CreateGo",
      description:
        "Zafirok создаёт компания CreateGo, которая разрабатывает программы для бизнеса с 2009 года. Почему мы его делаем и как работаем с предпринимателями.",
    },
    en: {
      title: "About Zafirok, the Business Software Built by CreateGo",
      description:
        "Zafirok is built by CreateGo, which has developed business software since 2009. See why we build it, how we work with owners and what guides us.",
    },
  },
  contact: {
    path: "/contact",
    ro: {
      title: "Contact Zafirok: telefon, email, demo și asistență tehnică",
      description:
        "Vânzări: +373 69 113 495. Asistență tehnică: +373 22 011 332. Scrie-ne sau sună-ne pentru un demo ori pentru ajutor cu programul Zafirok.",
    },
    ru: {
      title: "Контакты Zafirok: телефон, почта, демо и техподдержка",
      description:
        "Продажи: +373 69 113 495. Техническая поддержка: +373 22 011 332. Напишите или позвоните, чтобы получить демо или помощь с программой Zafirok.",
    },
    en: {
      title: "Contact Zafirok: Phone, Email, Demo and Technical Support",
      description:
        "Sales: +373 69 113 495 or +1 786 755 8289. Technical support: +373 22 011 332. Write or call us for a demo or for help with your Zafirok program.",
    },
  },
  privacy: {
    path: "/confidentialitate",
    ro: {
      title: "Politica de confidențialitate · Zafirok",
      description: "Ce date colectăm pe zafirok.com, în ce scop, pe ce temei juridic și ce drepturi ai, conform Legii nr. 195/2024.",
    },
    ru: {
      title: "Политика конфиденциальности · Zafirok",
      description: "Какие данные мы собираем на zafirok.com, с какой целью, на каком правовом основании и какие у вас права по Закону № 195/2024.",
    },
    en: {
      title: "Privacy Policy · Zafirok",
      description: "What data we collect on zafirok.com, for what purpose, on what legal basis and what rights you have under Law No. 195/2024.",
    },
  },
  cookies: {
    path: "/cookies",
    ro: {
      title: "Politica de cookie-uri · Zafirok",
      description: "Ce cookie-uri folosim pe zafirok.com, care sunt obligatorii, care depind de acordul tău și cum îți schimbi alegerea.",
    },
    ru: {
      title: "Политика использования cookie · Zafirok",
      description: "Какие файлы cookie используются на zafirok.com, какие обязательны, какие зависят от вашего согласия и как изменить выбор.",
    },
    en: {
      title: "Cookie Policy · Zafirok",
      description: "Which cookies we use on zafirok.com, which are required, which depend on your consent and how to change your choice.",
    },
  },
} satisfies Record<string, { path: string } & Record<Language, Copy>>;

export type PageId = keyof typeof pages;

export function pageUrl(page: PageId, language: Language): string {
  const path = localizedPath(pages[page].path, language);
  return path === "/" ? `${SITE_URL}/` : SITE_URL + path;
}

/** Aceeași pagină în celelalte limbi; prima pagină română e și varianta implicită. */
export function pageAlternates(page: PageId): Record<string, string> {
  return {
    ...Object.fromEntries(languages.map((language) => [language, pageUrl(page, language)])),
    "x-default": pageUrl(page, "ro"),
  };
}

const locales: Record<Language, string> = { ro: "ro_RO", ru: "ru_RU", en: "en_US" };

export function pageMetadata(page: PageId, language: Language): Metadata {
  const { title, description } = pages[page][language];
  const url = pageUrl(page, language);
  const image = { url: `${SITE_URL}/share/zafirok-${language}.png`, width: 1200, height: 630, alt: pages.home[language].title };
  return {
    title,
    description,
    alternates: { canonical: url, languages: pageAlternates(page) },
    openGraph: {
      type: "website",
      siteName: "Zafirok",
      title,
      description,
      url,
      locale: locales[language],
      alternateLocale: languages.filter((other) => other !== language).map((other) => locales[other]),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
