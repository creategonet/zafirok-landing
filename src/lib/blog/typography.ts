const MONEY = /(\d) (?=(?:\$|€|£|%|lei|MDL|USD|EUR|RON|euro|лей|лея|леев|евро)(?!\p{L}))/gu;
const SHORT_ENDING = /([\p{L}\d]-)(?=\p{L}{1,4}(?!\p{L}))/gu;

/** Ține pe același rând suma cu moneda ei („12 $”) și cuvântul cu terminația lui („site-ul”). */
export const keepTogether = (text: string) => text.replace(/(\d) de (?=lei|euro)/g, "$1\u00a0de\u00a0").replace(MONEY, "$1\u00a0").replace(SHORT_ENDING, "$1\u2060");
