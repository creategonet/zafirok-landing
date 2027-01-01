import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArticleList } from "@/components/blog/ArticleList";
import { PageSchema } from "@/components/PageSchema";
import { articleDate, blogCopy } from "@/lib/blog/copy";
import { articlePath, pictureSize, publishedArticles } from "@/lib/blog/articles";
import { pageLanguage, type LanguageParams } from "@/lib/page-language";
import { pageMetadata } from "@/lib/seo";

// Lista arată articolul zilei de la prima cerere de după ora lui.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: LanguageParams): Promise<Metadata> {
  return pageMetadata("blog", await pageLanguage(params));
}

export default async function BlogPage({ params }: LanguageParams) {
  const language = await pageLanguage(params);
  const c = blogCopy[language];
  const articles = publishedArticles().map((entry) => ({
    id: entry.id,
    topic: entry.topic,
    topicName: c.topics[entry.topic],
    path: articlePath(entry, language),
    title: entry.texts[language].title,
    excerpt: entry.texts[language].excerpt,
    cover: `/blog/${language}/${entry.cover}-800.webp`,
    size: pictureSize(language, entry.cover),
    date: articleDate(entry.publishAt, language),
    day: entry.publishAt.slice(0, 10),
    read: c.list.read(entry.texts[language].minutes),
  }));
  return (
    <>
      <PageSchema page="blog" language={language} />
      <Navbar />
      <main className="pt-10 pb-20 sm:pt-16 sm:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h1 className="max-w-4xl text-[2.25rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance text-ink min-[380px]:text-4xl sm:text-5xl md:text-6xl">{c.list.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">{c.list.text}</p>
          <ArticleList articles={articles} topics={c.topics} all={c.list.all} label={c.list.filter} />
        </div>
      </main>
      <Footer language={language} />
    </>
  );
}
