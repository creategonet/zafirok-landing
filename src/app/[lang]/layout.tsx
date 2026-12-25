import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "../globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import CookieConsent from "@/components/CookieConsent";
import MetaPixel from "@/components/MetaPixel";
import GoogleTag from "@/components/GoogleTag";
import { languages } from "@/lib/i18n";
import { pageLanguage, type LanguageParams } from "@/lib/page-language";
import { SITE_URL } from "@/lib/seo";
import { siteStrings } from "@/lib/translate";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Zafirok",
};

// Numai cele trei limbi; orice altă adresă primește pagina „nu există”.
export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

// `viewport-fit=cover` lasă antetul și subsolul să țină cont de notch și de
// bara de jos a iPhone-ului, prin `env(safe-area-inset-*)`.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#05060e",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode } & LanguageParams>) {
  const language = await pageLanguage(params);
  return (
    <html
      lang={language}
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink">
        <LanguageProvider language={language} strings={siteStrings(language)}>
          {children}
          <CookieConsent />
        </LanguageProvider>
        {/*
          Pixelul Meta și eticheta Google se montează doar după consimțământ.
          Variantele <noscript> lipsesc intenționat: s-ar încărca necondiționat
          și nu pot fi condiționate de o alegere, deci ar prelucra date fără temei.
        */}
        <MetaPixel />
        <GoogleTag />
        {/*
          Analytics din CRM-ul CreateGO: numără vizitele fără cookie-uri, iar vizita o
          înregistrează numai după acordul pentru statistici. Cum funcționează:
          docs/analytics.md din depozitul CRM-ului.
        */}
        <script async src="https://admin.creatego.net/vizite.js" />
      </body>
    </html>
  );
}
