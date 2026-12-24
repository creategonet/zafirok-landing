import type { Language } from "@/lib/i18n";
import type { PageId } from "@/lib/seo";
import { pageSchema } from "@/lib/schema";

/** Datele structurate, scrise direct în HTML ca să le citească motoarele de căutare. */
export function PageSchema({ page, language }: { page: PageId; language: Language }) {
  const json = JSON.stringify(pageSchema(page, language)).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
