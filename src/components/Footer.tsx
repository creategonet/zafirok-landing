import Link from "next/link";
import { ConsentSettingsButton } from "./ConsentSettingsButton";
import { Logo } from "./Logo";
import { blogCopy } from "@/lib/blog/copy";
import { homeCopy } from "@/lib/home-copy";
import { localizedPath, type Language } from "@/lib/i18n";
import { programs } from "@/lib/programs";

const LINK = "inline-flex min-h-10 items-center rounded transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Subsolul. Auto și Construction sunt site-uri aparte: apar numai aici. */
export function Footer({ language }: { language: Language }) {
  const c = homeCopy[language];
  const href = (path: string) => localizedPath(path, language);
  const program = (id: keyof typeof programs) => ({ label: programs[id].name, href: programs[id].url[language], outside: true });
  const columns = [
    {
      title: c.footer.site,
      links: [
        { label: c.nav.fields, href: href("/#domenii") },
        { label: c.nav.modules, href: href("/#module") },
        { label: c.nav.prices, href: href("/#preturi") },
        { label: blogCopy[language].nav, href: href("/blog") },
        { label: c.nav.about, href: href("/despre") },
        { label: c.nav.contact, href: href("/contact") },
      ],
    },
    { title: c.footer.programs, links: [program("business"), program("accounting")] },
    { title: c.footer.separate, links: [program("auto"), program("construction")] },
  ];
  return (
    <footer className="border-t border-line pt-12 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs">{c.footer.text}</p>
            <a href="mailto:support@creatego.net" className={`mt-2 font-bold text-ink ${LINK}`}>support@creatego.net</a>
          </div>
          {columns.map((column, index) => (
            <nav key={column.title} aria-label={column.title} className={index === 0 ? "row-span-2 md:row-span-1" : ""}>
              <h2 className="font-extrabold text-ink">{column.title}</h2>
              <ul className="mt-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    {"outside" in link ? (
                      <a href={link.href} target="_blank" rel="noopener" className={LINK}>{link.label}</a>
                    ) : (
                      <Link href={link.href} className={LINK}>{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-x-8 gap-y-2 border-t border-line pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Zafirok. {c.footer.rights}</span>
          <nav aria-label={c.footer.legal} className="flex flex-wrap items-center gap-x-6">
            <Link href={href("/confidentialitate")} className={LINK}>{c.footer.privacy}</Link>
            <Link href={href("/cookies")} className={LINK}>{c.footer.cookies}</Link>
            <ConsentSettingsButton className={`cursor-pointer ${LINK}`} />
          </nav>
        </div>
      </div>
    </footer>
  );
}
