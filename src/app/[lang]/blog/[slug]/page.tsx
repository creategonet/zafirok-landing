import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { notFoundMetadata } from "@/components/NotFound";
import { ArticleBody, headingId } from "@/components/blog/ArticleBody";
import { ArticleCard } from "@/components/blog/ArticleList";
import { Inline } from "@/components/blog/Inline";
import { articlePath, articlePaths, articleText, BLOG_PATH, findArticle, pictureSize, relatedArticles } from "@/lib/blog/articles";
import { keepTogether } from "@/lib/blog/typography";
import { articleDate, blogCopy } from "@/lib/blog/copy";
import { articleMetadata, articleSchema } from "@/lib/blog/seo";
import { listUrl, rentalsUrl } from "@/lib/configurator";
import { isLanguage, localizedPath } from "@/lib/i18n";

// Pagina se face la fiecare cerere, ca un articol programat să apară exact la ora lui. Păstrată gata făcută, primul
// vizitator din ziua apariției ar primi încă „pagina nu există”.
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ lang: string; slug: string }> };

async function read(params: Params["params"]) {
  const { lang, slug } = await params;
  const entry = isLanguage(lang) ? findArticle(lang, slug) : null;
  return entry && isLanguage(lang) ? { language: lang, entry, text: await articleText(entry.id, lang) } : null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const article = await read(params);
  return article ? articleMetadata(article.entry, article.text, article.language) : notFoundMetadata;
}

export default async function ArticlePage({ params }: Params) {
  const article = await read(params);
  if (!article) notFound();
  const { language, entry, text } = article;
  const c = blogCopy[language];
  const headings = text.body.flatMap((block) => (block.type === "h2" ? [block.text] : []));
  const contents = [...headings.map((name, index) => ({ name, id: headingId(index) })), ...(text.questions.length ? [{ name: c.article.questions, id: "intrebari" }] : [])];
  const json = JSON.stringify(articleSchema(entry, text, language)).replace(/</g, "\\u003c");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      <Navbar paths={articlePaths(entry)} />
      <main className="pt-8 pb-20 sm:pt-12 sm:pb-28">
        <div className="mx-auto max-w-[50rem] px-5 sm:px-8 xl:grid xl:max-w-7xl xl:grid-cols-[46rem_1fr] xl:gap-x-20">
          <article>
            <p className="flex flex-wrap items-center gap-x-3 text-sm font-bold">
              <Link href={localizedPath(BLOG_PATH, language)} className="rounded py-2 text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent">{c.nav}</Link>
              <span aria-hidden>/</span>
              <span>{c.topics[entry.topic]}</span>
            </p>
            <h1 className="mt-2 text-[2rem] leading-[1.12] font-extrabold tracking-[-0.03em] text-balance text-ink min-[380px]:text-[2.25rem] sm:text-5xl">{keepTogether(text.title)}</h1>
            <p className="mt-5 text-sm leading-6">
              {c.article.author} · <time dateTime={entry.publishAt}>{articleDate(entry.publishAt, language)}</time>
              {entry.updatedAt ? <> · {c.article.updated} <time dateTime={entry.updatedAt}>{articleDate(entry.updatedAt, language)}</time></> : null}
              {" · "}{c.list.read(entry.texts[language].minutes)}
            </p>

            <section aria-label={c.article.short} className="article-body mt-8 rounded-2xl border border-line bg-mist px-5 py-5 sm:px-7 sm:py-6">
              <h2 className="font-extrabold text-ink">{c.article.short}</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 marker:text-accent">
                {text.summary.map((item) => <li key={item}><Inline text={item} language={language} /></li>)}
              </ul>
            </section>

            {contents.length > 2 ? (
              <details className="mt-4 rounded-2xl border border-line px-5 sm:px-7 xl:hidden">
                <summary className="cursor-pointer py-4 font-extrabold text-ink">{c.article.contents}</summary>
                <ol className="space-y-1 pb-4">{contents.map((item) => <li key={item.id}><a href={`#${item.id}`} className="block rounded py-1.5 leading-6 hover:text-accent">{keepTogether(item.name)}</a></li>)}</ol>
              </details>
            ) : null}

            <div className="mt-9"><ArticleBody blocks={text.body} language={language} /></div>

            {text.questions.length ? (
              <section className="article-body mt-14">
                <h2 id="intrebari" className="scroll-mt-24 text-2xl font-extrabold tracking-[-0.02em] text-ink sm:text-[1.9rem]">{c.article.questions}</h2>
                <dl className="mt-5 divide-y divide-line border-y border-line">
                  {text.questions.map((item) => (
                    <div key={item.question} className="py-5">
                      <dt className="text-lg leading-snug font-bold text-ink">{keepTogether(item.question)}</dt>
                      <dd className="mt-2 text-[1.0625rem] leading-8"><Inline text={item.answer} language={language} /></dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}

            <section className="mt-12 rounded-3xl bg-deep px-6 py-8 text-white sm:px-9 sm:py-10">
              <h2 className="text-2xl leading-tight font-extrabold text-balance">{keepTogether(text.action.title)}</h2>
              <p className="mt-3 max-w-xl leading-7 text-white/80">{keepTogether(text.action.text)}</p>
              <a href={entry.topic === "inchirieri" ? rentalsUrl(language) : listUrl(["site"], language)} className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-white px-6 font-bold text-[#0c1222] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{text.action.label}</a>
            </section>

            {text.sources?.length ? (
              <section className="article-links mt-10 text-sm leading-6">
                <h2 className="font-extrabold text-ink">{c.article.sources}</h2>
                <ul className="mt-2 space-y-1.5">{text.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener">{keepTogether(source.title)}</a></li>)}</ul>
              </section>
            ) : null}
          </article>

          <aside className="hidden xl:block">
            <nav aria-label={c.article.contents} className="sticky top-28 max-h-[calc(100dvh-9rem)] overflow-y-auto">
              <p className="font-extrabold text-ink">{c.article.contents}</p>
              <ol className="mt-3 border-l border-line">
                {contents.map((item) => <li key={item.id}><a href={`#${item.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[0.95rem] leading-6 transition-colors hover:border-accent hover:text-ink">{keepTogether(item.name)}</a></li>)}
              </ol>
            </nav>
          </aside>
        </div>

        <Related entry={entry} language={language} />
      </main>
      <Footer language={language} />
    </>
  );
}

function Related({ entry, language }: { entry: NonNullable<ReturnType<typeof findArticle>>; language: keyof typeof blogCopy }) {
  const c = blogCopy[language];
  const related = relatedArticles(entry);
  if (!related.length) return null;
  return (
    <section className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">
      <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">{c.article.more}</h2>
      <ul className="mt-8 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((item) => {
          const words = item.texts[language];
          return (
            <li key={item.id}>
              <ArticleCard
                heading="h3"
                card={{
                  id: item.id, topic: item.topic, topicName: c.topics[item.topic], path: articlePath(item, language), title: words.title, excerpt: words.excerpt,
                  cover: `/blog/${language}/${item.cover}-800.webp`, size: pictureSize(language, item.cover),
                  date: articleDate(item.publishAt, language), day: item.publishAt.slice(0, 10), read: c.list.read(words.minutes),
                }}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
