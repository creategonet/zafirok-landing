import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Products } from "@/components/Products";
import { SystemCapabilities } from "@/components/SystemCapabilities";
import { FinalCTA } from "@/components/FinalCTA";
import { PageSchema } from "@/components/PageSchema";
import { pageLanguage, type LanguageParams } from "@/lib/page-language";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LanguageParams): Promise<Metadata> {
  return pageMetadata("products", await pageLanguage(params));
}

export default async function ProductsPage({ params }: LanguageParams) {
  const language = await pageLanguage(params);
  return (
    <>
      <PageSchema page="products" language={language} />
      <Navbar />
      <main className="pt-20">
        <Products asPage />
        <SystemCapabilities />
        <FinalCTA />
      </main>
    </>
  );
}
