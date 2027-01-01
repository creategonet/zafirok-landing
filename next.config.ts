import type { NextConfig } from "next";

/** Paginile românești, scrise fără prefixul limbii. */
const romanianPages = ["despre", "contact", "confidentialitate", "cookies", "blog"];

type Condition = NonNullable<Awaited<ReturnType<NonNullable<NextConfig["redirects"]>>>[number]["missing"]>[number];

/**
 * Prima pagină se deschide singură în limba vizitatorului numai când acesta
 * intră din afara site-ului. Cine apasă pe siglă sau pe „RO” rămâne unde a ales,
 * iar roboții de căutare primesc exact adresa cerută.
 */
const notAFirstVisit: Condition[] = [
  { type: "header", key: "sec-fetch-site", value: "same-origin" },
  { type: "header", key: "user-agent", value: ".*([Bb]ot|[Cc]rawler|[Ss]pider|externalhit|[Pp]review).*" },
];

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  // Articolele se fac la cerere. Titlul, descrierea și adresele celorlalte limbi vin mereu în <head>, pentru orice robot
  // care le citește fără JavaScript (Google, ChatGPT, Claude).
  htmlLimitedBots: /.*/,
  async redirects() {
    return [
      { source: "/ro", destination: "/", permanent: true },
      { source: "/ro/:page+", destination: "/:page+", permanent: true },
      // Paginile vechi cu produse: alegerea se face acum direct pe prima pagină.
      ...["", "/ru", "/en"].flatMap((prefix) => [
        { source: `${prefix}/produse`, destination: `${prefix || "/"}#module`, permanent: true },
        { source: `${prefix}/alege-modul`, destination: `${prefix || "/"}#domenii`, permanent: true },
      ]),
      ...["ru", "en"].flatMap((language) => [
        {
          source: "/",
          destination: `/${language}`,
          permanent: false,
          has: [{ type: "cookie" as const, key: "zafirok_language", value: language }],
          missing: notAFirstVisit,
        },
        {
          source: "/",
          destination: `/${language}`,
          permanent: false,
          has: [{ type: "header" as const, key: "accept-language", value: `${language}.*` }],
          missing: [{ type: "cookie" as const, key: "zafirok_language" }, ...notAFirstVisit],
        },
      ]),
    ];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/ro" },
      { source: `/:page(${romanianPages.join("|")})`, destination: "/ro/:page" },
      { source: "/blog/:slug", destination: "/ro/blog/:slug" },
    ];
  },
};

export default nextConfig;
