/**
 * Articolele de pe zafirok.com. Textele stau în `src/content/blog/<articol>/<limba>.json`, calendarul în
 * `src/content/blog/calendar.json`.
 *
 *   node scripts/blog.mjs            verifică textele și reface `index.json`
 *   node scripts/blog.mjs poze DIR   face din DIR/<limba>/<nume>.png capturile folosite și imaginile de distribuire
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT = join(ROOT, "src/content/blog");
const PICTURES = join(ROOT, "public/blog");
const LANGUAGES = ["ro", "ru", "en"];
const TOPICS = ["site", "magazin", "landing", "inchirieri"];
const json = (path) => JSON.parse(readFileSync(path, "utf8"));
const write = (path, value) => writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`);

const calendar = json(join(CONTENT, "calendar.json"));
const problems = [];
const say = (where, text) => problems.push(`${where}: ${text}`);

/** Toate textele unui bloc, pentru numărat și verificat. */
function textsOf(block) {
  if (block.type === "image") return [block.alt, block.caption ?? ""];
  if (block.type === "ul" || block.type === "ol") return block.items;
  if (block.type === "steps") return block.items.flatMap((item) => [item.title, item.text, item.image?.alt ?? "", item.image?.caption ?? ""]);
  if (block.type === "table") return [...block.head, ...block.rows.flat(), block.caption ?? ""];
  if (block.type === "sum") return [block.title, ...block.rows.flat(), ...(block.total ?? []), block.text ?? ""];
  return [block.title ?? "", block.text];
}
const picturesOf = (text) => text.body.flatMap((block) => (block.type === "image" ? [block] : block.type === "steps" ? block.items.flatMap((item) => (item.image ? [item.image] : [])) : []));

const KINDS = new Set(["p", "h2", "h3", "ul", "ol", "steps", "image", "table", "note", "sum", "template"]);
const chisinauOffset = (moment) => new Intl.DateTimeFormat("en", { timeZone: "Europe/Chisinau", timeZoneName: "longOffset" }).format(new Date(moment)).endsWith(moment.slice(-6));
const order = new Map(calendar.map((entry, index) => [entry.id, index]));
const slugs = new Map();
const used = new Map(LANGUAGES.map((language) => [language, new Set()]));
const index = [];

for (const entry of calendar) {
  if (!TOPICS.includes(entry.topic)) say(entry.id, `tema ${entry.topic}`);
  if (Number.isNaN(Date.parse(entry.publishAt)) || !/[+-]\d\d:\d\d$/.test(entry.publishAt)) say(entry.id, "ziua apariției are nevoie de fus orar");
  else if (!chisinauOffset(entry.publishAt)) say(entry.id, `ora ${entry.publishAt} nu e ora Chișinăului (vara +03:00, iarna +02:00)`);
  const texts = {};
  for (const language of LANGUAGES) {
    const where = `${entry.id}/${language}`;
    const path = join(CONTENT, entry.id, `${language}.json`);
    if (!existsSync(path)) { say(where, "lipsește"); continue; }
    const text = json(path);
    for (const field of ["slug", "title", "seoTitle", "description", "excerpt"]) if (!text[field]?.trim()) say(where, `lipsește ${field}`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(text.slug)) say(where, `adresa ${text.slug}`);
    if (slugs.has(`${language}/${text.slug}`)) say(where, `aceeași adresă ca ${slugs.get(`${language}/${text.slug}`)}`);
    slugs.set(`${language}/${text.slug}`, entry.id);
    if (text.title.length > 120) say(where, `titlu de ${text.title.length} caractere`);
    if (text.seoTitle.length > 65) say(where, `titlu pentru Google de ${text.seoTitle.length} caractere`);
    if (text.description.length > 165 || text.description.length < 70) say(where, `descriere de ${text.description.length} caractere`);
    if (text.excerpt.length > 320) say(where, `rezumat de ${text.excerpt.length} caractere`);
    if (!(text.summary?.length >= 2 && text.summary.length <= 5)) say(where, "„Pe scurt” are între 2 și 5 rânduri");
    if (!text.action?.title || !text.action.text || !text.action.label) say(where, "lipsește îndemnul de la sfârșit");
    for (const block of text.body) {
      if (!KINDS.has(block.type)) say(where, `bloc necunoscut ${block.type}`);
      if (block.type === "table" && block.rows.some((row) => row.length !== block.head.length)) say(where, "tabel cu rânduri inegale");
    }
    const words = [...text.summary, ...text.body.flatMap(textsOf), ...text.questions.flatMap((item) => [item.question, item.answer])].join(" ");
    for (const [, address] of words.matchAll(/\]\(([^)]+)\)/g)) {
      if (address.startsWith("blog:")) {
        const other = address.slice(5);
        if (!order.has(other)) say(where, `link spre ${other}, care nu există`);
        else if (order.get(other) >= order.get(entry.id)) say(where, `link spre ${other}, care apare mai târziu`);
      } else if (!/^(https:\/\/|\/)/.test(address)) say(where, `link ${address}`);
    }
    for (const source of text.sources ?? []) if (!source.url.startsWith("https://") && !source.url.startsWith("http://")) say(where, `sursa ${source.url}`);
    for (const picture of picturesOf(text)) {
      if (!picture.alt?.trim()) say(where, `captura ${picture.name} nu are descriere`);
      used.get(language).add(picture.name);
    }
    used.get(language).add(entry.cover);
    texts[language] = { slug: text.slug, title: text.title, excerpt: text.excerpt, minutes: Math.max(2, Math.round(words.split(/\s+/).length / 190)) };
  }
  index.push({ id: entry.id, topic: entry.topic, publishAt: entry.publishAt, ...(entry.updatedAt && { updatedAt: entry.updatedAt }), cover: entry.cover, texts });
}

if (process.argv[2] === "poze") {
  const from = process.argv[3];
  const sharp = (await import("sharp")).default;
  const sizes = {};
  for (const language of LANGUAGES) {
    const to = join(PICTURES, language);
    rmSync(to, { recursive: true, force: true });
    mkdirSync(join(to, "share"), { recursive: true });
    await Promise.all([...used.get(language)].map(async (name) => {
      const file = join(from, language, `${name}.png`);
      if (!existsSync(file)) return say(`${language}/${name}`, "nu există captura");
      const { width, height } = await sharp(file).metadata();
      const full = Math.min(width, 1800);
      const big = await sharp(file).resize({ width: full }).webp({ quality: 86 }).toFile(join(to, `${name}.webp`));
      await sharp(file).resize({ width: Math.min(width, 800) }).webp({ quality: 82 }).toFile(join(to, `${name}-800.webp`));
      sizes[`${language}/${name}`] = [big.width, big.height];
      return height;
    }));
    // Imaginea de distribuire: captura din copertă, pe fundalul închis al site-ului.
    await Promise.all(calendar.map(async (entry) => {
      const file = join(from, language, `${entry.cover}.png`);
      if (!existsSync(file)) return;
      const shot = await sharp(file).resize({ width: 1040, height: 560, fit: "cover", position: "left top" })
        .composite([{ input: Buffer.from('<svg width="1040" height="560"><rect width="1040" height="590" rx="22" fill="#fff"/></svg>'), blend: "dest-in" }]).png().toBuffer();
      await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#0c1222" } }).composite([{ input: shot, left: 80, top: 70 }]).jpeg({ quality: 86 }).toFile(join(to, "share", `${entry.id}.jpg`));
    }));
  }
  write(join(CONTENT, "pictures.json"), Object.fromEntries(Object.entries(sizes).sort(([a], [b]) => a.localeCompare(b))));
} else {
  const sizes = existsSync(join(CONTENT, "pictures.json")) ? json(join(CONTENT, "pictures.json")) : {};
  for (const language of LANGUAGES) for (const name of used.get(language)) if (!sizes[`${language}/${name}`]) say(`${language}/${name}`, "captura nu e în public/blog (rulează „poze”)");
}
for (const folder of readdirSync(CONTENT, { withFileTypes: true })) if (folder.isDirectory() && !order.has(folder.name)) say(folder.name, "nu e în calendar");

write(join(CONTENT, "index.json"), index);
console.log(`${index.length} articole, ${[...used.values()].reduce((sum, set) => sum + set.size, 0)} capturi`);
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
