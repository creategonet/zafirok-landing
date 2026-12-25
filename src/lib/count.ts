/**
 * Spune numărătorii noastre (`vizite.js`, vezi layout.tsx) ce s-a apăsat în configurator:
 * numai numele alegerii, fără nimic despre om. Dacă scriptul lipsește, nu se întâmplă nimic.
 */
export type Choice = `domeniu:${string}` | `modul:${string}` | `site:${string}` | `optiune:${string}` | `cont:${string}`;

export function countChoice(...choices: Choice[]) {
  for (const detail of choices) window.dispatchEvent(new CustomEvent("creatego:alegere", { detail }));
}
