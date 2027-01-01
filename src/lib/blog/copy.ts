import type { Language } from "@/lib/i18n";
import type { Topic } from "./types";

type BlogCopy = {
  nav: string;
  list: { title: string; seoTitle: string; description: string; text: string; all: string; filter: string; read: (minutes: number) => string };
  topics: Record<Topic, string>;
  article: {
    author: string; published: string; updated: string; short: string; contents: string; questions: string; sources: string;
    more: string; enlarge: string; close: string; copy: string; copied: string; total: string; back: string;
  };
};

export const blogCopy: Record<Language, BlogCopy> = {
  ro: {
    nav: "Articole",
    list: {
      title: "Cum îți faci site, magazin online sau site de închirieri",
      seoTitle: "Articole: site web, magazin online, landing page · Zafirok",
      description: "Ghiduri pas cu pas, cu capturi din program: cum creezi un site web, un landing page, un magazin online sau un site de închirieri și cât costă.",
      text: "Pași, prețuri și capturi din program. Scrise ca să poți face singur ce citești.",
      all: "Toate",
      filter: "Alege tema",
      read: (minutes) => `${minutes} min de citit`,
    },
    topics: { site: "Site web", magazin: "Magazin online", landing: "Landing page", inchirieri: "Închirieri" },
    article: {
      author: "Echipa de produs Zafirok", published: "Publicat", updated: "Actualizat", short: "Pe scurt", contents: "Cuprins", questions: "Întrebări frecvente",
      sources: "Surse", more: "Mai citește", enlarge: "Mărește imaginea", close: "Închide", copy: "Copiază textul", copied: "Copiat", total: "Total", back: "Toate articolele",
    },
  },
  ru: {
    nav: "Статьи",
    list: {
      title: "Как сделать сайт, интернет-магазин или сайт проката",
      seoTitle: "Статьи: сайт, интернет-магазин, лендинг · Zafirok",
      description: "Пошаговые инструкции со снимками экрана: как создать сайт, лендинг, интернет-магазин или сайт проката и сколько это стоит.",
      text: "Шаги, цены и снимки экрана из программы. Написано так, чтобы вы сделали всё сами.",
      all: "Все",
      filter: "Выберите тему",
      read: (minutes) => `${minutes} мин чтения`,
    },
    topics: { site: "Сайт", magazin: "Интернет-магазин", landing: "Лендинг", inchirieri: "Прокат и аренда" },
    article: {
      author: "Продуктовая команда Zafirok", published: "Опубликовано", updated: "Обновлено", short: "Коротко", contents: "Содержание", questions: "Частые вопросы",
      sources: "Источники", more: "Читайте также", enlarge: "Увеличить снимок", close: "Закрыть", copy: "Скопировать текст", copied: "Скопировано", total: "Итого", back: "Все статьи",
    },
  },
  en: {
    nav: "Articles",
    list: {
      title: "How to build a website, an online store or a rental site",
      seoTitle: "Guides: Website, Online Store, Landing Page · Zafirok",
      description: "Step-by-step guides with real screenshots: how to create a business website, a landing page, an online store or a rental website, and what it costs.",
      text: "Steps, prices and screenshots from the program. Written so you can do it yourself.",
      all: "All",
      filter: "Pick a topic",
      read: (minutes) => `${minutes} min read`,
    },
    topics: { site: "Website", magazin: "Online store", landing: "Landing page", inchirieri: "Rentals" },
    article: {
      author: "The Zafirok product team", published: "Published", updated: "Updated", short: "In short", contents: "Contents", questions: "Common questions",
      sources: "Sources", more: "Read next", enlarge: "Enlarge the image", close: "Close", copy: "Copy the text", copied: "Copied", total: "Total", back: "All articles",
    },
  },
};

const locales: Record<Language, string> = { ro: "ro-RO", ru: "ru-RU", en: "en-US" };

/** „2 ianuarie 2027”, după ora Chișinăului. */
export function articleDate(iso: string, language: Language): string {
  return new Intl.DateTimeFormat(locales[language], { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Chisinau" }).format(new Date(iso));
}
