// Builds out/chat-index.json: the text of every page on the finished site, split into short
// passages under their headings. Ram (the chat assistant) searches it in the browser, so it can
// answer from anything on the website, not only the FAQ list. Runs automatically after `npm run build`.
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve("out");
const SKIP = new Set(["/404", "/_not-found", "/careers/thanks"]);
const MAX_WORDS = 70;

async function htmlFiles(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith("_next") || entry.name.startsWith("__")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await htmlFiles(full)));
    else if (entry.name === "index.html") found.push(full);
  }
  return found;
}

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)));

/** Turns a chunk of HTML into clean lines of text, one per block element. */
function toLines(html) {
  return decode(
    html
      .replace(/<(script|style|svg|noscript|template|form|button)[\s\S]*?<\/\1>/gi, " ")
      .replace(/<\/(p|li|div|h[1-6]|dt|dd|blockquote|figcaption|td|th|span)>/gi, "\n")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, " "),
  )
    .split("\n")
    .map((l) =>
      l
        .replace(/\(opens in a new tab\)|Visit site|Read the story\s*:?|Start a project See our work|See all our work\.?|Drag to spin\.?/gi, " ")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .filter((l) => l.length > 1);
}

function pageEntries(url, html) {
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [, ""])[1]).replace(/\s*\|\s*Rookiezz Solutions$/, "");
  const main = (html.match(/<main[^>]*>([\s\S]*)<\/main>/) || [, ""])[1];
  const entries = [];
  // Split the page at every heading; each heading starts a section.
  const parts = main.split(/(?=<h[1-4][\s>])/i);
  for (const part of parts) {
    const hm = part.match(/^<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/i);
    const heading = hm ? toLines(hm[1]).join(" ") : "";
    const lines = toLines(hm ? part.slice(hm[0].length) : part);
    // Drop tiny decorative labels ("Live", "98") but keep real sentences and list items.
    // Also drop code-like or dashboard-mock text from decorative UI ({ "store": ..., "84 ms").
    const body = lines.filter(
      (l) => (l.split(" ").length >= 2 || /[.?!:]$/.test(l)) && !/[{}<>=]|·|\b\d+ ms\b/.test(l),
    );
    if (!body.length && !heading) continue;
    let chunk = [];
    let words = 0;
    let sub = heading;
    const flush = () => {
      // Skip scraps like "Areas we serve." that say nothing on their own.
      const text = chunk.join(" ");
      if (text.split(" ").length >= 6) entries.push({ u: url, p: title, h: sub, t: text });
      chunk = [];
      words = 0;
    };
    for (const line of body) {
      // In FAQ lists, each question starts its own passage and becomes its heading.
      if (/\?$/.test(line) && line.split(" ").length <= 16) {
        flush();
        sub = line;
        continue;
      }
      const sentence = /[.?!:]$/.test(line) ? line : `${line}.`;
      const n = sentence.split(" ").length;
      if (words + n > MAX_WORDS && chunk.length) flush();
      chunk.push(sentence);
      words += n;
    }
    flush();
  }
  return entries;
}

const files = await htmlFiles(OUT);
const index = [];
for (const file of files) {
  const rel = "/" + path.relative(OUT, path.dirname(file)).split(path.sep).join("/");
  const url = rel === "/" ? "/" : rel.replace(/\/$/, "");
  if (SKIP.has(url)) continue;
  index.push(...pageEntries(url === "/." ? "/" : url, await readFile(file, "utf8")));
}

// Drop passages that repeat word for word on several pages (shared blocks), keeping the first.
const seen = new Set();
const unique = index.filter((e) => {
  const key = e.t;
  if (seen.has(key)) return false;
  seen.add(key);
  return true;
});

await writeFile(path.join(OUT, "chat-index.json"), JSON.stringify(unique));
console.log(`chat-index.json: ${unique.length} passages from ${files.length} pages`);
