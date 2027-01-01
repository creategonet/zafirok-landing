import type { Language } from "@/lib/i18n";

/**
 * Un articol, într-o limbă. Textele primesc două semne simple: `**accentuat**` și
 * `[text](adresă)`. O adresă care începe cu `blog:` e alt articol, după numele lui
 * (`blog:cat-costa-un-site`), iar una cu `/` e o pagină de aici; restul sunt în afara site-ului.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  /** Pași, fiecare cu titlul lui; `image` e captura pasului. */
  | { type: "steps"; items: { title: string; text: string; image?: Picture }[] }
  | ({ type: "image" } & Picture)
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  /** Ceva de ținut minte: o limită, o excepție. */
  | { type: "note"; title?: string; text: string }
  /** Un calcul, rând cu rând, cu totalul la sfârșit. */
  | { type: "sum"; title: string; rows: [string, string][]; total?: [string, string]; text?: string }
  /** Un text gata de copiat. */
  | { type: "template"; title: string; text: string };

/** `name`: fișierul din `public/blog/<limba>/`, fără terminație. Mărimile stau în `pictures.json`. */
export type Picture = { name: string; alt: string; caption?: string };

export type ArticleText = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  /** Răspunsul pe scurt, deasupra articolului. */
  summary: string[];
  body: Block[];
  questions: { question: string; answer: string }[];
  /** Paginile oficiale din care vin legile și prețurile. */
  sources?: { title: string; url: string }[];
  action: { title: string; text: string; label: string };
};

export type Topic = "site" | "magazin" | "landing" | "inchirieri";

/** Ce știe lista despre un articol; textul se citește numai pe pagina lui. */
export type ArticleEntry = {
  id: string;
  topic: Topic;
  /** Ziua și ora apariției, cu fusul orar. Până atunci articolul nu există pentru nimeni. */
  publishAt: string;
  /** Ultima schimbare de text, când e după apariție. */
  updatedAt?: string;
  /** Capturile din copertă, aceleași nume în fiecare limbă. */
  cover: string;
  texts: Record<Language, { slug: string; title: string; excerpt: string; minutes: number }>;
};
