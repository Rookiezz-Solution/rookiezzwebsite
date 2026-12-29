import Link from "next/link";
import { caseStudies, websites } from "@/content/site";
import { PlusMinus, glowItem, glowSummary } from "./accordion";
import {
  appIcons,
  caseStudyImage,
  serviceWork,
  siteShot,
  siteThumb,
} from "@/content/solutions";
import { EnquireButtons } from "./enquire";
import { TiltShot } from "./tilt-shot";
import { caseStudyDetails, serviceList, type Service } from "@/content/pages";
import {
  PageHeader,
  container,
  section,
} from "./blocks";
import { ContactCta } from "./sections";
import { Button, SectionHeading, SplitWords } from "./ui";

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
                <span className="grid size-11 place-items-center rounded-xl bg-[linear-gradient(145deg,#7f3aa1,#5416b5)] font-display text-white shadow-[0_10px_30px_-8px_rgb(127_58_161/0.8)]">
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
                className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-[radial-gradient(80%_100%_at_50%_100%,rgb(127_58_161/0.35),transparent)]"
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
                className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-[radial-gradient(80%_100%_at_50%_100%,rgb(127_58_161/0.35),transparent)]"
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
          <div>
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
                <p className="max-w-2xl pb-7 text-lg leading-relaxed text-muted">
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
  const img = caseStudyImage[slug];
  const h2 = "font-display text-[clamp(30px,3.6vw,48px)] font-medium leading-[1.05] tracking-[-0.035em]";
  const row = `${container} grid gap-6 border-t border-hair py-[clamp(48px,6vw,88px)] lg:grid-cols-[1fr_1.4fr] lg:gap-16`;

  return (
    <>
      {/* Clay-style case study top: the client's name on a solid colour band, then the work full width. */}
      <section className="bg-[#2a1a36] pb-[clamp(48px,6vw,88px)] pt-[clamp(132px,13vw,184px)] text-[#f3f1f8]">
        <div className={container}>
          <p data-reveal className="text-[15px] text-[#c9b8d8]">
            {detail.sector} case study
          </p>
          <h1 data-words className="mt-5 font-display text-[clamp(48px,8vw,120px)] font-medium leading-[0.98] tracking-[-0.035em] text-balance">
            <SplitWords text={detail.client} />
          </h1>
          <p data-reveal style={d(200)} className="mt-6 max-w-3xl text-[clamp(20px,2vw,28px)] leading-snug tracking-[-0.01em]">
            {card.type}: {card.metric} {card.metricLabel}.
          </p>
          <div data-reveal style={d(260)} className="mt-9">
            <EnquireButtons message={`Hi Rookiezz, I read the ${detail.client} case study and I have a similar project.`} />
          </div>
        </div>
      </section>

      {img ? (
        <div className="bg-[linear-gradient(#2a1a36_50%,transparent_50%)]">
          <div className={container}>
            <div data-img className="overflow-hidden rounded-3xl bg-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.alt} className="block w-full" />
            </div>
          </div>
        </div>
      ) : (
        <div data-reveal className="bg-[linear-gradient(#2a1a36_50%,transparent_50%)]">
          <div className={container}>
            <div className="flex min-h-[clamp(280px,32vw,440px)] flex-col justify-end rounded-3xl bg-[#c9a8dc] p-[clamp(28px,5vw,64px)] text-[#1b1430]">
              <p className="font-display text-[clamp(96px,16vw,220px)] font-medium leading-[0.85] tracking-[-0.04em] tabular-nums">
                {card.metric}
              </p>
              <p className="mt-4 text-[clamp(18px,1.8vw,24px)]">{card.metricLabel}</p>
            </div>
          </div>
        </div>
      )}

      <section aria-label="Overview" className={`${container} grid gap-10 py-[clamp(56px,7vw,104px)] lg:grid-cols-[1.4fr_1fr] lg:gap-20`}>
        <p data-reveal className="text-[clamp(20px,2vw,28px)] leading-snug tracking-[-0.01em] text-pretty">
          {card.body}
        </p>
        <div data-reveal style={d(80)} className="grid content-start gap-8 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <p className="text-[15px] text-muted">What we did</p>
            <ul className="mt-3 space-y-1.5 text-lg">
              {detail.services.map((sv) => (
                <li key={sv}>{sv}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[15px] text-muted">Highlights</p>
            <ul className="mt-3 space-y-1.5 text-lg">
              {card.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-label="The story">
        <div data-reveal className={row}>
          <h2 className={h2}>The challenge</h2>
          <p className="text-lg leading-relaxed text-muted lg:text-xl">{detail.challenge}</p>
        </div>
        <div data-reveal className={row}>
          <h2 className={h2}>What we built</h2>
          <ul className="grid gap-4">
            {detail.solution.map((sv) => (
              <li key={sv} className="flex gap-3 text-lg leading-relaxed lg:text-xl">
                <Check />
                {sv}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className={row}>
          <h2 className={h2}>The result</h2>
          <p className="text-lg leading-relaxed text-muted lg:text-xl">{detail.result}</p>
        </div>
        {card.quote && (
          <figure data-reveal className={`${container} border-t border-hair py-[clamp(56px,7vw,104px)]`}>
            <blockquote className="max-w-4xl font-display text-[clamp(28px,3.6vw,52px)] font-medium leading-[1.1] tracking-[-0.03em] text-balance">
              &ldquo;{card.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-lg text-muted">{detail.client}</figcaption>
          </figure>
        )}
      </section>

      <nav aria-label="Next case study">
        <Link href={`/work/${next.slug}`} className="group block bg-[#140d1e] text-[#f3f1f8]">
          <span className={`${container} flex items-end justify-between gap-6 py-[clamp(56px,7vw,112px)]`}>
            <span>
              <span className="block text-[15px] text-[#b8aec9]">Next case study</span>
              <span className="mt-3 block font-display text-[clamp(40px,6vw,88px)] font-medium leading-none tracking-[-0.035em] transition-colors group-hover:text-brand-soft">
                {next.client}
              </span>
            </span>
            <span aria-hidden className="pb-2 text-[clamp(28px,3vw,44px)] transition-transform duration-300 group-hover:translate-x-2">
              &rarr;
            </span>
          </span>
        </Link>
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
