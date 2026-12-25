/** Versiunea site-ului: închisă sau deschisă. Alegerea stă în browser; fără ea decide dispozitivul. */
export const THEME_KEY = "zafirok_theme";
export type Theme = "light" | "dark";

/** Rulează în <head>, înainte de prima desenare, ca pagina să nu clipească în altă culoare. */
export const THEME_SCRIPT = `(function(){var t;try{t=localStorage.getItem("${THEME_KEY}")}catch(e){}if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

/** Bara browserului de pe telefon ia culoarea paginii, nu pe cea a dispozitivului. */
export function colorBrowserBar() {
  const color = getComputedStyle(document.documentElement).getPropertyValue("--color-page").trim();
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.setAttribute("content", color));
}

export function toggleTheme() {
  const theme: Theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  colorBrowserBar();
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Fără stocare, alegerea ține până la reîncărcare.
  }
}
