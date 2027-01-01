import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { articlePathById } from "@/lib/blog/articles";
import { keepTogether } from "@/lib/blog/typography";
import { localizedPath, type Language } from "@/lib/i18n";

const MARK = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Textul unui articol, cu accentele și linkurile lui. Un articol care nu a apărut încă rămâne text simplu. */
export function Inline({ text, language }: { text: string; language: Language }) {
  const parts: ReactNode[] = [];
  let from = 0;
  for (const match of text.matchAll(MARK)) {
    if (match.index > from) parts.push(keepTogether(text.slice(from, match.index)));
    const [whole, strong, name, address] = match;
    const label = name && keepTogether(name);
    if (strong) parts.push(<strong key={match.index}><Inline text={strong} language={language} /></strong>);
    else if (address.startsWith("blog:")) {
      const path = articlePathById(address.slice(5), language);
      parts.push(path ? <Link key={match.index} href={path}>{label}</Link> : label);
    } else if (address.startsWith("/")) parts.push(<Link key={match.index} href={localizedPath(address, language)}>{label}</Link>);
    else parts.push(<a key={match.index} href={address} target="_blank" rel="noopener">{label}</a>);
    from = match.index + whole.length;
  }
  if (from < text.length) parts.push(keepTogether(text.slice(from)));
  return <>{parts.map((part, index) => <Fragment key={index}>{part}</Fragment>)}</>;
}
