import type { ReactNode } from "react";
import { pictureSize } from "@/lib/blog/articles";
import { blogCopy } from "@/lib/blog/copy";
import { keepTogether } from "@/lib/blog/typography";
import type { Block, Picture as PictureData } from "@/lib/blog/types";
import type { Language } from "@/lib/i18n";
import { CopyText } from "./CopyText";
import { Inline } from "./Inline";
import { Picture } from "./Picture";

/** Numele unui titlu în adresă, același în cuprins și în pagină. */
export const headingId = (index: number) => `s${index + 1}`;

export function ArticlePicture({ picture, language, first }: { picture: PictureData; language: Language; first?: boolean }) {
  const c = blogCopy[language].article;
  const size = pictureSize(language, picture.name);
  const base = `/blog/${language}/${picture.name}`;
  return <Picture src={`${base}.webp`} small={`${base}-800.webp`} {...size} alt={picture.alt} caption={picture.caption} enlarge={c.enlarge} close={c.close} first={first} />;
}

export function ArticleBody({ blocks, language }: { blocks: Block[]; language: Language }) {
  const c = blogCopy[language].article;
  const say = (text: string) => <Inline text={text} language={language} />;
  const headings = blocks.filter((block) => block.type === "h2");
  const draw = (block: Block): ReactNode => {
    switch (block.type) {
      case "p":
        return <p>{say(block.text)}</p>;
      case "h2":
        return <h2 id={headingId(headings.indexOf(block))} className="scroll-mt-24 pt-6 text-2xl leading-tight font-extrabold tracking-[-0.02em] text-balance text-ink sm:text-[1.9rem]">{keepTogether(block.text)}</h2>;
      case "h3":
        return <h3 className="pt-2 text-xl leading-snug font-bold text-balance text-ink">{keepTogether(block.text)}</h3>;
      case "ul":
        return <ul className="list-disc space-y-2.5 pl-5 marker:text-accent">{block.items.map((item) => <li key={item} className="pl-1">{say(item)}</li>)}</ul>;
      case "ol":
        return <ol className="list-decimal space-y-2.5 pl-6 marker:font-bold marker:text-accent">{block.items.map((item) => <li key={item} className="pl-1">{say(item)}</li>)}</ol>;
      case "steps":
        return (
          <ol className="space-y-9">
            {block.items.map((item, index) => (
              <li key={item.title} className="grid grid-cols-[2.25rem_1fr] gap-x-4">
                <span aria-hidden className="flex size-9 items-center justify-center rounded-full bg-sapphire-600 font-bold text-white tabular-nums">{index + 1}</span>
                <div className="min-w-0 [overflow-wrap:anywhere]">
                  <strong className="block pt-1 text-lg leading-snug">{keepTogether(item.title)}</strong>
                  <p className="mt-2">{say(item.text)}</p>
                </div>
                {item.image ? <div className="col-span-2 mt-5"><ArticlePicture picture={item.image} language={language} /></div> : null}
              </li>
            ))}
          </ol>
        );
      case "image":
        return <ArticlePicture picture={block} language={language} />;
      case "table":
        return (
          <figure>
            {/* Pe telefon și pe tableta îngustă fiecare rând stă singur, cu numele coloanei lângă valoare. */}
            <div className="overflow-x-auto rounded-2xl border border-line">
              <table role="table" className="w-full border-collapse text-left text-base max-md:block">
                <thead role="rowgroup" className="bg-mist text-ink max-md:sr-only">
                  <tr role="row">{block.head.map((cell, index) => <th key={index} role="columnheader" scope="col" className="border-b border-line px-4 py-3 align-bottom font-bold">{say(cell)}</th>)}</tr>
                </thead>
                <tbody role="rowgroup" className="max-md:block">
                  {block.rows.map((row, index) => (
                    <tr key={index} role="row" className="border-b border-line last:border-b-0 max-md:block max-md:px-4 max-md:py-3.5">
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex} role="cell" className={`align-top leading-6 md:px-4 md:py-3 ${cellIndex === 0 ? "font-semibold text-ink max-md:block max-md:pb-1 max-md:font-bold" : "max-md:grid max-md:grid-cols-[minmax(5.5rem,34%)_1fr] max-md:gap-x-3 max-md:py-1"}`}>
                          {cellIndex > 0 ? <span aria-hidden className="text-sm leading-6 font-bold text-ink md:hidden">{say(block.head[cellIndex])}</span> : null}
                          <span className="min-w-0 max-md:[overflow-wrap:anywhere]">{say(cell)}</span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {block.caption ? <figcaption className="mt-3 text-sm leading-6">{say(block.caption)}</figcaption> : null}
          </figure>
        );
      case "note":
        return (
          <aside className="rounded-2xl border border-accent/40 bg-sapphire-50 px-5 py-4">
            {block.title ? <strong className="mb-1 block">{keepTogether(block.title)}</strong> : null}
            <p>{say(block.text)}</p>
          </aside>
        );
      case "sum":
        return (
          <section className="rounded-2xl border border-line bg-mist px-5 py-5 sm:px-6">
            <h3 className="text-lg font-bold text-ink">{keepTogether(block.title)}</h3>
            <dl className="mt-3">
              {block.rows.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 border-b border-line py-2.5">
                  <dt>{say(label)}</dt>
                  <dd className="text-right font-semibold text-ink tabular-nums">{say(value)}</dd>
                </div>
              ))}
              {block.total ? (
                <div className="flex items-baseline justify-between gap-6 pt-3.5 text-lg font-extrabold text-ink">
                  <dt>{keepTogether(block.total[0])}</dt>
                  <dd className="text-right tabular-nums">{keepTogether(block.total[1])}</dd>
                </div>
              ) : null}
            </dl>
            {block.text ? <p className="mt-4 text-base">{say(block.text)}</p> : null}
          </section>
        );
      case "template":
        return <CopyText title={block.title} text={block.text} copy={c.copy} copied={c.copied} />;
    }
  };
  return <div className="article-body space-y-6 text-[1.0625rem] leading-8">{blocks.map((block, index) => <div key={index}>{draw(block)}</div>)}</div>;
}
