import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { container } from "./blocks";
import { legal } from "@/content/site";

type Slug = (typeof legal)[number]["slug"];

export function legalMetadata(slug: Slug): Metadata {
  return { title: legal.find((l) => l.slug === slug)!.title };
}

async function readLegal(slug: string) {
  "use cache";
  return readFile(path.join(process.cwd(), "src/content/legal", `${slug}.md`), "utf8");
}

export async function LegalPage({ slug }: { slug: Slug }) {
  const page = legal.find((l) => l.slug === slug)!;
  const md = await readLegal(slug);

  return (
    <article className={`${container} max-w-3xl pb-28 pt-[clamp(136px,15vw,184px)]`}>
      <p className="text-xs font-medium uppercase tracking-[0.08em] text-brand-soft">Legal</p>
      <h1 className="mt-4 font-display text-[clamp(38px,5vw,60px)] font-semibold leading-[1.05] tracking-[-0.035em]">
        {page.title}
      </h1>
      <div className="mt-10 space-y-5 leading-relaxed text-muted [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_li]:pl-1 [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        <Markdown source={md} />
      </div>
    </article>
  );
}

/** Tiny renderer for the legal files: "## " headings, "- " lists and paragraphs. */
function Markdown({ source }: { source: string }) {
  const blocks = source.trim().split(/\n{2,}/);
  return (
    <>
      {blocks.map((b, i) => {
        if (b.startsWith("## ")) return <h2 key={i}>{b.slice(3)}</h2>;
        const lines = b.split("\n");
        if (lines.every((l) => l.startsWith("- ")))
          return (
            <ul key={i}>
              {lines.map((l, j) => (
                <li key={j}>{l.slice(2)}</li>
              ))}
            </ul>
          );
        return <p key={i}>{b}</p>;
      })}
    </>
  );
}
