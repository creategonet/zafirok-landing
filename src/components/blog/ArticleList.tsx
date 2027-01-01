"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { Topic } from "@/lib/blog/types";
import { keepTogether } from "@/lib/blog/typography";

export type Card = { id: string; topic: Topic; topicName: string; path: string; title: string; excerpt: string; cover: string; size: { width: number; height: number }; date: string; day: string; read: string };

/** Cartonașul unui articol: captura, titlul, două rânduri. Toată suprafața e linkul. */
export function ArticleCard({ card, first = false, heading: Heading = "h2" }: { card: Card; first?: boolean; heading?: "h2" | "h3" }) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-mist">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={card.cover} width={card.size.width} height={card.size.height} alt="" loading={first ? undefined : "lazy"} decoding="async" className="size-full object-cover object-left-top transition-transform duration-300 group-hover:scale-[1.02]" />
      </div>
      <p className="mt-4 flex flex-wrap gap-x-3 text-sm"><span className="font-bold text-accent">{card.topicName}</span><time dateTime={card.day}>{card.date}</time></p>
      <Heading className="mt-1.5 text-xl leading-snug font-bold text-balance text-ink">
        <Link href={card.path} className="transition-colors group-hover:text-accent after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent">{keepTogether(card.title)}</Link>
      </Heading>
      <p className="mt-2 line-clamp-3 leading-7">{keepTogether(card.excerpt)}</p>
      <p className="mt-2 text-sm">{card.read}</p>
    </article>
  );
}

// Tema aleasă se ține cât e deschis site-ul: cine se întoarce dintr-un articol găsește aceeași listă, în același loc.
let chosen: Topic | null = null;
const watchers = new Set<() => void>();
const watch = (changed: () => void) => { watchers.add(changed); return () => { watchers.delete(changed); }; };
const choose = (topic: Topic | null) => { chosen = topic; watchers.forEach((changed) => changed()); };

/** Lista, cu temele deasupra. Fără JavaScript se văd toate articolele. */
export function ArticleList({ articles, topics, all, label }: { articles: Card[]; topics: Record<Topic, string>; all: string; label: string }) {
  const topic = useSyncExternalStore(watch, () => chosen, () => null);
  const shown = (Object.keys(topics) as Topic[]).filter((id) => articles.some((article) => article.topic === id));
  const button = (id: Topic | null, name: string) => (
    <button key={name} type="button" aria-pressed={topic === id} onClick={() => choose(id)} className={`min-h-11 cursor-pointer rounded-xl border px-4 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${topic === id ? "border-sapphire-600 bg-sapphire-600 text-white" : "border-line text-ink hover:border-accent"}`}>{name}</button>
  );
  return (
    <>
      {shown.length > 1 ? <div role="group" aria-label={label} className="mt-9 flex flex-wrap gap-2">{button(null, all)}{shown.map((id) => button(id, topics[id]))}</div> : null}
      <ul className="mt-10 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {articles.filter((article) => !topic || article.topic === topic).map((card, index) => <li key={card.id}><ArticleCard card={card} first={index < 3} /></li>)}
      </ul>
    </>
  );
}
