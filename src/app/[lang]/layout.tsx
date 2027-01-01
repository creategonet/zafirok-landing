import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "../globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import CookieConsent from "@/components/CookieConsent";
import MetaPixel from "@/components/MetaPixel";
import GoogleTag from "@/components/GoogleTag";
import { languages } from "@/lib/i18n";
import { pageLanguage, type LanguageParams } from "@/lib/page-language";
import { SITE_URL } from "@/lib/seo";
import { THEME_SCRIPT } from "@/lib/theme";
import { siteStrings } from "@/lib/translate";

// Același font ca în program, cu chirilice pentru rusă.
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin", "latin-ext", "cyrillic"] });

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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1124" },
  ],
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode } & LanguageParams>) {
  const language = await pageLanguage(params);
  return (
    <html
      lang={language}
      // Alunecarea lină rămâne în interiorul paginii; o pagină nouă începe direct de sus.
      data-scroll-behavior="smooth"
      className={`${manrope.variable} h-full antialiased`}
      // Versiunea (închisă sau deschisă) o pune scriptul de mai jos, înainte de prima desenare.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-full bg-page">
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
