import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Products } from "@/components/Products";
import { CrmErpExplainer } from "@/components/CrmErpExplainer";
import { SystemCapabilities } from "@/components/SystemCapabilities";
import { WhyZafirok } from "@/components/WhyZafirok";
import { Testimonials } from "@/components/Testimonials";
import { FinalCTA } from "@/components/FinalCTA";
import { PageSchema } from "@/components/PageSchema";
import { pageLanguage, type LanguageParams } from "@/lib/page-language";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LanguageParams): Promise<Metadata> {
  return pageMetadata("home", await pageLanguage(params));
}

export default async function Home({ params }: LanguageParams) {
  const language = await pageLanguage(params);
  return (
    <>
      <PageSchema page="home" language={language} />
      <Navbar />
      <main>
        <Hero />
        <Products />
        <SystemCapabilities />
        <WhyZafirok />
        <Testimonials />
        <CrmErpExplainer />
        <FinalCTA />
      </main>
    </>
  );
}
