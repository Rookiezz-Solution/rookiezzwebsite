import Link from "next/link";
import { caseStudies, websites } from "@/content/site";
import {
  appIcons,
  caseStudyImage,
  serviceWork,
  siteShot,
  siteThumb,
} from "@/content/solutions";
import { TiltShot } from "./tilt-shot";
import { caseStudyDetails, serviceList, type Service } from "@/content/pages";
import {
  PageHeader,
  PlusMinus,
  container,
  glowItem,
  glowSummary,
  section,
} from "./blocks";
import { ContactCta } from "./sections";
import { Button, SectionHeading } from "./ui";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

function Check() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="mt-1 size-4 shrink-0 text-brand-soft"
    >
      <path
        d="m3.5 8.5 3 3 6-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ServiceDetail({ service }: { service: Service }) {
  const study = caseStudyDetails.find((c) => c.slug === service.caseStudy);
  const studyCard = study && caseStudies.find((c) => c.client === study.client);
  const others = serviceList.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHeader
        label={service.title}
        title={service.headline}
        intro={service.intro}
      />
      <div
        className={`${container} -mt-6 flex flex-wrap gap-3 pb-4`}
        data-reveal
      >
        <Button href="/contact">Start a project</Button>
        <Button href="/work" variant="ghost">
          See our work
        </Button>
      </div>

      <section aria-labelledby="what-title" className={section}>
        <div className={container}>
          <SectionHeading
            id="what-title"
            label="What we do"
            title="What you get."
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {service.features.map((f, i) => (
              <li
                key={f.title}
                data-reveal
                style={d(50 * (i % 2))}
                className="glass rounded-3xl p-8"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-[linear-gradient(145deg,#c99ae0,#7d48a0)] font-display text-white shadow-[0_10px_30px_-8px_rgb(168_112_184/0.8)]">
                  {i + 1}
                </span>
                <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em]">
                  {f.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{f.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="includes-title" className={`${section} pt-0`}>
        <div className={`${container} grid gap-4 lg:grid-cols-[1.2fr_1fr]`}>
          <div data-reveal className="glass rounded-3xl p-8 sm:p-10">
            <h2
              id="includes-title"
              className="font-display text-[clamp(28px,3vw,38px)] font-medium tracking-[-0.03em]"
            >
              Included in every project
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {service.includes.map((it) => (
                <li key={it} className="flex gap-3 leading-relaxed">
                  <Check />
                  {it}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-hair pt-6 text-muted">
              <span className="font-medium text-ink">Good for: </span>
              {service.goodFor}
            </p>
          </div>
          {study && studyCard ? (
            <Link
              href={`/work/${study.slug}`}
              data-reveal
              style={d(80)}
              className="glass group relative flex flex-col overflow-hidden rounded-3xl p-8 transition-[border-color] duration-200 hover:border-brand-soft/50 sm:p-10"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-[radial-gradient(80%_100%_at_50%_100%,rgb(168_112_184/0.35),transparent)]"
              />
              <span className="text-sm text-brand-soft">Case study</span>
              <span className="mt-3 font-display text-2xl font-medium tracking-[-0.02em]">
                {studyCard.client}
              </span>
              <span className="mt-8 font-display text-[64px] font-medium leading-none tracking-[-0.04em] text-brand-soft">
                {studyCard.metric}
              </span>
              <span className="mt-2 text-muted">{studyCard.metricLabel}</span>
              <span className="relative mt-auto pt-10 text-sm font-medium">
                Read the story{" "}
                <span
                  aria-hidden
                  className="inline-block transition-transform group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </span>
            </Link>
          ) : (
            <div
              data-reveal
              style={d(80)}
              className="glass relative flex flex-col overflow-hidden rounded-3xl p-8 sm:p-10"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-[radial-gradient(80%_100%_at_50%_100%,rgb(168_112_184/0.35),transparent)]"
              />
              <span className="text-sm text-brand-soft">How we work</span>
              <span className="mt-3 font-display text-2xl font-medium tracking-[-0.02em]">
                Plan, prepare, produce, publish.
              </span>
              <span className="mt-4 leading-relaxed text-muted">
                Four clear stages with milestones you approve, so you always
                know what happens next.
              </span>
              <Link
                href="/how-we-work"
                className="relative mt-auto pt-10 text-sm font-medium hover:text-brand-soft"
              >
                See our process &rarr;
              </Link>
            </div>
          )}
        </div>
      </section>

      <RealWork slug={service.slug} />

      <section aria-labelledby="sfaq-title" className={`${section} pt-0`}>
        <div className={`${container} grid gap-10 lg:gap-14 lg:grid-cols-[1fr_1.4fr]`}>
          <SectionHeading
            id="sfaq-title"
            label="FAQ"
            title="Good questions to ask."
          />
          <div className="grid gap-3">
            {service.faqs.map((f, i) => (
              <details
                key={f.q}
                name="sfaq"
                open={i === 0}
                className={glowItem}
              >
                <summary className={glowSummary}>
                  {f.q}
                  <PlusMinus />
                </summary>
                <p className="max-w-2xl pb-5 leading-relaxed text-ink/80">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <nav aria-labelledby="more-title" className={`${section} pt-0`}>
        <div className={container}>
          <h2
            id="more-title"
            className="font-display text-2xl font-medium tracking-[-0.02em]"
          >
            More services
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="glass inline-block rounded-full px-5 py-2.5 text-sm transition-colors hover:border-brand-soft/50 hover:text-brand-soft"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <ContactCta />
    </>
  );
}

export function CaseStudyDetailPage({ slug }: { slug: string }) {
  const i = caseStudyDetails.findIndex((c) => c.slug === slug);
  const detail = caseStudyDetails[i];
  const card = caseStudies.find((c) => c.client === detail.client)!;
  const next = caseStudyDetails[(i + 1) % caseStudyDetails.length];

  return (
    <>
      <PageHeader
        label={`${detail.sector} case study`}
        title={detail.client}
        intro={card.body}
      />

      {caseStudyImage[slug] && (
        <div data-reveal className={`${container} -mt-4 mb-12 max-w-5xl`}>
          <TiltShot
            src={caseStudyImage[slug].src}
            alt={caseStudyImage[slug].alt}
            label={detail.client}
            priority
              whole={caseStudyImage[slug].src.includes("mockup")}
          />
        </div>
      )}

      <section aria-label="Results" className={`${section} pt-0`}>
        <div className={`${container} grid gap-4 md:grid-cols-[1fr_1.4fr]`}>
          <div
            data-reveal
            className="glass relative overflow-hidden rounded-3xl p-8 sm:p-10"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-[radial-gradient(80%_100%_at_50%_100%,rgb(168_112_184/0.4),transparent)]"
            />
            <p className="font-display text-[clamp(64px,8vw,104px)] font-medium leading-none tracking-[-0.045em] text-brand-soft">
              {card.metric}
            </p>
            <p className="mt-3 text-lg text-muted">{card.metricLabel}</p>
            <ul className="relative mt-8 flex flex-wrap gap-2">
              {detail.services.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-hair bg-tint px-3.5 py-1.5 text-sm"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
            {card.points.map((p, j) => (
              <li
                key={p}
                data-reveal
                style={d(60 * j)}
                className="glass flex items-end rounded-3xl p-6 font-display text-xl font-medium leading-snug tracking-[-0.01em]"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="The story" className={`${section} pt-0`}>
        <div className={`${container} grid max-w-4xl gap-10`}>
          <div data-reveal>
            <h2 className="font-display text-[clamp(28px,3.4vw,42px)] font-medium tracking-[-0.03em]">
              The challenge
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              {detail.challenge}
            </p>
          </div>
          <div data-reveal>
            <h2 className="font-display text-[clamp(28px,3.4vw,42px)] font-medium tracking-[-0.03em]">
              What we built
            </h2>
            <ul className="mt-6 grid gap-3">
              {detail.solution.map((s) => (
                <li
                  key={s}
                  className="glass flex gap-3 rounded-2xl px-5 py-4 leading-relaxed"
                >
                  <Check />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <h2 className="font-display text-[clamp(28px,3.4vw,42px)] font-medium tracking-[-0.03em]">
              The result
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              {detail.result}
            </p>
          </div>
          {card.quote && (
            <figure data-reveal className="glass rounded-3xl p-8 sm:p-10">
              <blockquote className="font-display text-[clamp(22px,2.6vw,30px)] font-medium leading-snug tracking-[-0.015em]">
                &ldquo;{card.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-muted">
                {detail.client}
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      <nav aria-label="Next case study" className={`${section} pt-0`}>
        <div className={container}>
          <Link
            href={`/work/${next.slug}`}
            className="glass group flex items-center justify-between gap-6 rounded-3xl p-8 transition-colors hover:border-brand-soft/50"
          >
            <span>
              <span className="block text-sm text-brand-soft">
                Next case study
              </span>
              <span className="mt-2 block font-display text-[clamp(24px,3vw,36px)] font-medium tracking-[-0.02em]">
                {next.client}
              </span>
            </span>
            <span
              aria-hidden
              className="text-2xl transition-transform group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </Link>
        </div>
      </nav>
      <ContactCta />
    </>
  );
}

function RealWork({ slug }: { slug: string }) {
  const sites = (serviceWork[slug] ?? [])
    .map((n) => websites.find((w) => w.name === n))
    .filter((w) => !!w);
  if (!sites.length && slug !== "mobile-app-development") return null;
  return (
    <section aria-labelledby="real-title" className={`${section} pt-0`}>
      <div className={container}>
        <SectionHeading
          id="real-title"
          label="Real work"
          title="Built by us, live today."
        />
        {sites.length ? (
          <ul
            className={`mt-12 grid gap-6 sm:grid-cols-2 ${sites.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
          >
            {sites.map((w, i) => (
              <li key={w.name} data-reveal style={d(70 * i)}>
                <TiltShot
                  src={siteShot(w.name)}
                  small={siteThumb(w.name)}
                  alt={`${w.name} website home page`}
                  label={w.url.replace(/^https?:\/\/|\/$/g, "")}
                  href={w.url}
                />
                <p className="mt-4 font-display text-lg font-medium tracking-[-0.01em]">
                  {w.name}
                </p>
                <p className="text-sm text-muted">{w.body}</p>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {appIcons.map((a, i) => (
              <li
                key={a.name}
                data-reveal
                style={d(70 * i)}
                className="glass flex items-center gap-4 rounded-3xl p-5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={a.src}
                  alt=""
                  width={64}
                  height={64}
                  loading="lazy"
                  className="size-16 rounded-2xl"
                />
                <span className="font-display text-lg font-medium">
                  {a.name}
                </span>
              </li>
            ))}
          </ul>
        )}
        <Link
          href="/work/websites"
          className="mt-10 inline-block text-sm font-medium hover:text-brand-soft"
        >
          See all {websites.length} websites &rarr;
        </Link>
      </div>
    </section>
  );
}
