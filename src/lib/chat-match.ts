import { answerBank, chipTargets, type BankEntry } from "@/content/chatbot";

const STOP = new Set(
  "a an the and or but of to in on for with at by from is are was were be been do does did can could will would should shall may might i we you your our my me us it its this that these those there their they them what which who whom how why when where any some much many more most about into than then so if not no yes please tell want need get have has had".split(
    " ",
  ),
);

const normalise = (s: string) =>
  ` ${s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9/+]+/g, " ")
    .trim()} `;

// Very light stemming so "websites", "apps" and "costing" still match.
const stem = (w: string) => w.replace(/(ing|es|s)$/, "");

const tokens = (s: string) => normalise(s).trim().split(" ").filter(Boolean);

function keywordScore(text: string, words: Set<string>, keywords: string[]) {
  let score = 0;
  for (const kw of keywords) {
    const k = normalise(kw);
    const parts = k.trim().split(" ");
    if (parts.length > 1) {
      if (text.includes(k)) score += 2 + parts.length;
    } else if (words.has(parts[0]) || words.has(stem(parts[0]))) {
      score += 2;
    }
  }
  return score;
}

function questionScore(words: Set<string>, question: string) {
  const qWords = tokens(question).filter((w) => !STOP.has(w)).map(stem);
  if (!qWords.length) return 0;
  const hits = qWords.filter((w) => words.has(w)).length;
  if (hits < 2 && hits < qWords.length) return 0;
  return hits * 1.5 + (hits / qWords.length > 0.66 ? 2 : 0);
}

const byId = new Map(answerBank.map((a) => [a.id, a]));
const byQuestion = new Map(
  answerBank.filter((a) => a.question).map((a) => [normalise(a.question!), a] as const),
);

/**
 * Scores the hand-written answers against a visitor's message. A chip or an exact FAQ question
 * scores Infinity; otherwise the score says how strongly the keywords matched (0 = not at all).
 */
export function matchCurated(input: string): { entry: BankEntry | null; score: number } {
  const chip = chipTargets[input];
  if (chip) return { entry: byId.get(chip) ?? null, score: Infinity };

  const text = normalise(input);
  const exact = byQuestion.get(text);
  if (exact) return { entry: exact, score: Infinity };

  const raw = tokens(input);
  const words = new Set([...raw, ...raw.map(stem)]);

  let best: BankEntry | null = null;
  let bestScore = 0;
  for (const entry of answerBank) {
    const score =
      keywordScore(text, words, entry.keywords) + (entry.question ? questionScore(words, entry.question) : 0);
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }
  return { entry: best, score: bestScore };
}
