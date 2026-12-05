// Searches the text of every page on the site (out/chat-index.json, built after `npm run build`)
// with BM25, the ranking method classic search engines use. Runs in the browser; nothing is sent anywhere.

export type Passage = { u: string; p: string; h: string; t: string };
export type Hit = Passage & { score: number };

const STOP = new Set(
  "a an the and or but of to in on for with at by from is are was were be been do does did can could will would should shall may might i we you your our my me us it its this that these those there their they them what which who whom how why when where any some much many more most about into than then so if not no yes please tell want need get have has had also just like know give show use used using".split(
    " ",
  ),
);

// Words people use for the same thing, so "fees" finds "pricing" and "refund" finds "cancellation".
const SYNONYMS: Record<string, string[]> = {
  price: ["cost", "pricing", "plan", "budget", "quote"],
  cost: ["price", "pricing", "budget", "quote"],
  fee: ["cost", "price", "charge"],
  charge: ["cost", "price", "fee"],
  evlo: ["cost", "price"],
  refund: ["cancellation", "cancel", "money"],
  cancel: ["cancellation", "refund"],
  app: ["application", "mobile", "android", "ios"],
  website: ["site", "web"],
  site: ["website", "web"],
  shop: ["store", "retail"],
  store: ["shop", "retail", "ecommerce"],
  ecommerce: ["online", "store"],
  hire: ["career", "job", "role"],
  job: ["career", "role", "hiring"],
  team: ["people", "founder", "ceo"],
  owner: ["founder", "ceo"],
  doctor: ["clinic", "patient"],
  hospital: ["clinic", "patient"],
  bill: ["billing", "invoice", "gst"],
  invoice: ["billing", "gst", "bill"],
  marketing: ["seo", "ads", "social"],
  ads: ["advertising", "google", "meta", "instagram"],
  data: ["privacy", "secure", "security"],
  safe: ["secure", "security", "privacy"],
  time: ["timeline", "week", "long"],
  long: ["week", "timeline"],
  government: ["municipal", "ooty", "nwwa"],
  city: ["area", "chennai", "coimbatore", "madurai", "location"],
  cities: ["area", "chennai", "coimbatore", "madurai", "location"],
  delivery: ["deliver", "launch"],
};

export const stem = (w: string) => (w.length > 4 ? w.replace(/(ing|ed|es|s)$/, "") : w.replace(/s$/, ""));

const SYN = new Map(Object.entries(SYNONYMS).map(([k, v]) => [stem(k), v]));

export function terms(s: string) {
  return s
    .toLowerCase()
    .replace(/[’']/g, "")
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !STOP.has(w))
    .map(stem);
}

type Doc = { tf: Map<string, number>; len: number };

export class SiteSearch {
  private docs: Doc[];
  private df = new Map<string, number>();
  private avgLen: number;

  constructor(private passages: Passage[]) {
    this.docs = passages.map((p) => {
      // Headings and page titles say what a passage is about, so their words count three times.
      const words = [...terms(p.t), ...Array(3).fill(terms(`${p.h} ${p.p}`)).flat()];
      const tf = new Map<string, number>();
      for (const w of words) tf.set(w, (tf.get(w) ?? 0) + 1);
      for (const w of tf.keys()) this.df.set(w, (this.df.get(w) ?? 0) + 1);
      return { tf, len: words.length };
    });
    this.avgLen = this.docs.reduce((n, d) => n + d.len, 0) / Math.max(this.docs.length, 1);
  }

  search(query: string, limit = 3): Hit[] {
    const base = [...new Set(terms(query))];
    if (!base.length) return [];
    // Each search word (or one of its synonyms, at half weight) points back to the visitor's word.
    const weights = new Map<string, { weight: number; from: string }>();
    for (const w of base) weights.set(w, { weight: 1, from: w });
    for (const w of base)
      for (const s of SYN.get(w) ?? []) {
        const t = stem(s);
        if (!weights.has(t)) weights.set(t, { weight: 0.5, from: w });
      }

    const N = this.docs.length;
    const k1 = 1.2;
    const b = 0.75;
    const scored: Hit[] = [];
    this.docs.forEach((d, i) => {
      let score = 0;
      const hit = new Set<string>();
      for (const [w, { weight, from }] of weights) {
        const f = d.tf.get(w);
        if (!f) continue;
        hit.add(from);
        const df = this.df.get(w) ?? 0;
        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        score += weight * idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.len) / this.avgLen)));
      }
      // Most of the visitor's own words must appear, so "weather today" doesn't match "today's dashboard".
      const matched = hit.size;
      const needed = base.length === 1 ? 1 : Math.max(2, Math.ceil(base.length * 0.5));
      if (matched < Math.min(needed, base.length)) return;
      // Reward passages that match more of the visitor's own words.
      if (score > 0) scored.push({ ...this.passages[i], score: score * (0.5 + matched / base.length) });
    });
    return scored.sort((a, b) => b.score - a.score).slice(0, limit);
  }
}

let loading: Promise<SiteSearch | null> | null = null;

/** Loads the site index once, the first time the chat is opened. */
export function loadSiteSearch() {
  loading ??= fetch("/chat-index.json")
    .then((r) => (r.ok ? r.json() : null))
    .then((data: Passage[] | null) => (data ? new SiteSearch(data) : null))
    .catch(() => null);
  return loading;
}

/** Shortens a passage to its first few sentences so a chat reply stays readable. */
export function excerpt(text: string, max = 320) {
  if (text.length <= max) return text;
  const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [text];
  let out = "";
  for (const s of sentences) {
    if ((out + s).length > max && out) break;
    out += s;
  }
  return out.trim().length ? out.trim() : `${text.slice(0, max).trim()}…`;
}
