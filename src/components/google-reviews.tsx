import Link from "next/link";
import { googleReviews } from "@/content/site";
import { GlassBall } from "./glass-ball";
import { Button, SectionHeading } from "./ui";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const container = "mx-auto max-w-[1280px] px-6";
const section = "py-[clamp(56px,6.5vw,96px)]";

const STAR = "M10 1.6l2.47 5.3 5.8.7-4.28 3.98 1.1 5.74L10 14.5l-5.09 2.82 1.1-5.74L1.73 7.6l5.8-.7z";

/** Five stars, filled to the given rating (4.9 fills the last star 90%). */
export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span role="img" aria-label={`${value} out of 5 stars`} className="inline-flex gap-0.5 text-brand-soft">
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, value - i));
        return (
          <svg key={i} viewBox="0 0 20 20" width={size} height={size} aria-hidden>
            <path d={STAR} fill="currentColor" opacity="0.22" />
            {fill > 0 && <path d={STAR} fill="currentColor" style={{ clipPath: `inset(0 ${100 - fill * 100}% 0 0)` }} />}
          </svg>
        );
      })}
    </span>
  );
}

/** Google's "G", used only to say where the reviews come from. */
export function GoogleG({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

const monthYear = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

/** The overall score with links to read every review or leave one. */
function RatingCard() {
  const { rating, count, readUrl, writeUrl } = googleReviews;
  return (
    <div data-reveal style={d(80)} className="glass flex w-full flex-col gap-5 rounded-3xl p-6 sm:w-auto sm:min-w-[340px]">
      <GlassBall size={160} corner="tr" out={[38, 56]} />
      <div className="flex items-center gap-4">
        <span className="font-display text-[56px] font-semibold leading-none tracking-[-0.04em]">{rating.toFixed(1)}</span>
        <span className="grid gap-1.5">
          <Stars value={rating} size={20} />
          <span className="flex items-center gap-1.5 text-sm text-muted">
            <GoogleG className="size-4" />
            {count} reviews on Google
          </span>
        </span>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <Button href={writeUrl} target="_blank" rel="noopener" className="flex-1">
          Write a review<span className="sr-only"> (opens Google in a new tab)</span>
        </Button>
        <Button href={readUrl} target="_blank" rel="noopener" variant="ghost" className="flex-1">
          Read all<span className="sr-only"> reviews (opens Google in a new tab)</span>
        </Button>
      </div>
    </div>
  );
}

/**
 * Real Google reviews. `limit` shows that many (the longer, newer ones first) with long text
 * cut to a few lines; leave it out to show every written review in full. `skip` names reviews shown elsewhere on the page.
 */
export function GoogleReviews({ limit, skip = [] }: { limit?: number; skip?: string[] }) {
  const compact = limit !== undefined;
  const list = compact
    ? googleReviews.reviews.filter((r) => r.text.length >= 80 && !skip.includes(r.name)).slice(0, limit)
    : googleReviews.reviews;

  return (
    <section id="google-reviews" aria-labelledby="reviews-title" className={`${section} pt-0`}>
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            id="reviews-title"
            label="Google reviews"
            title={`Rated ${googleReviews.rating.toFixed(1)} on Google.`}
            intro="Unedited reviews from our Google Business listing, by the people we built for."
          />
          <RatingCard />
        </div>

        <ul className={`mt-10 gap-4 ${compact ? "grid md:grid-cols-2 lg:grid-cols-3" : "columns-1 md:columns-2 lg:columns-3"}`}>
          {list.map((r, i) => (
            <li key={r.url} data-reveal style={d(60 * (i % 3))} className={compact ? (i >= 3 ? "hidden md:block" : "") : "mb-4 break-inside-avoid"}>
              <figure className="flex h-full flex-col rounded-3xl glass p-7">
                <div className="flex items-center justify-between gap-3">
                  <Stars value={r.stars} />
                  <GoogleG className="size-[18px] opacity-90" />
                </div>
                <blockquote
                  className={`mt-4 whitespace-pre-line leading-relaxed text-ink/90 ${compact ? "line-clamp-6" : ""}`}
                >
                  {r.text}
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-6">
                  <span
                    aria-hidden
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-raised font-display text-sm font-semibold uppercase"
                  >
                    {r.name.replace(/[^\p{L}]/gu, "").charAt(0)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{r.name}</span>
                    <span className="block text-sm text-muted">{monthYear(r.date)}</span>
                  </span>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener"
                    className="shrink-0 rounded-full px-2 py-1 text-sm text-brand-soft underline-offset-4 hover:underline"
                  >
                    View<span className="sr-only"> {r.name}&rsquo;s review on Google (opens in a new tab)</span>
                  </a>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        {compact && (
          <p data-reveal className="mt-8 text-center text-muted">
            <Link href="/testimonials#google-reviews" className="text-brand-soft underline-offset-4 hover:underline">
              See all {googleReviews.reviews.length} written reviews
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
