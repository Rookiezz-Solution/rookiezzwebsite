import Link from "next/link";
import { PlusMinus, container, glowItem, glowSummary, section } from "./blocks";
import { TiltShot } from "./tilt-shot";
import { Button, SectionHeading } from "./ui";
import { products, type Product, type ProductLink } from "@/content/products";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Check() {
  return (
    <span aria-hidden className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand/20 text-brand-soft">
      <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="m3.5 8.5 3 3 6-7" />
      </svg>
    </span>
  );
}

function CtaButton({ link, variant }: { link: ProductLink; variant?: "ghost" }) {
  return (
    <Button href={link.href} variant={variant} {...(link.external ? { target: "_blank", rel: "noopener" } : {})}>
      {link.label}
    </Button>
  );
}

/** The big glass panel for one product: copy and buttons on the left, a real screenshot on the right. */
export function ProductPanel({ product: p, level, detailsLink = false }: { product: Product; level: "h1" | "h2"; detailsLink?: boolean }) {
  const Heading = level;
  return (
    <div id={p.slug} className="glass relative overflow-hidden rounded-[32px] px-6 py-12 sm:px-12 sm:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-[640px] bg-[radial-gradient(closest-side,rgb(168_112_184/0.28),transparent)]"
      />
      <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <p data-reveal className="text-sm font-medium text-brand-soft">
            {p.name} <span className="text-muted">&middot; {p.kind}</span>
          </p>
          <Heading
            id={`${p.slug}-title`}
            data-reveal
            style={d(60)}
            className={`mt-4 font-display font-medium tracking-[-0.03em] text-balance ${
              level === "h1" ? "text-[clamp(40px,5.2vw,66px)] leading-[1.02]" : "text-[clamp(34px,4.2vw,54px)] leading-[1.04]"
            }`}
          >
            {p.title}
          </Heading>
          <p data-reveal style={d(120)} className="mt-5 max-w-xl text-lg leading-relaxed text-muted text-pretty">
            {p.sub}
          </p>
          <ul data-reveal style={d(180)} className="mt-8 grid gap-3">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <Check />
                {h}
              </li>
            ))}
          </ul>
          <div data-reveal style={d(240)} className="mt-10 flex flex-wrap gap-3">
            {detailsLink ? (
              <>
                <Button href={`/products/${p.slug}`}>See {p.name}</Button>
                <CtaButton link={p.primary} variant="ghost" />
              </>
            ) : (
              <>
                <CtaButton link={p.primary} />
                <CtaButton link={p.secondary} variant="ghost" />
              </>
            )}
          </div>
        </div>
        <div data-reveal style={d(160)}>
          <TiltShot src={p.hero.src} alt={p.hero.alt} label={p.hero.label} whole priority={level === "h1"} />
        </div>
      </div>
    </div>
  );
}

/** Everything below the panel on a product's own page. */
export function ProductSections({ product: p }: { product: Product }) {
  const others = products.filter((o) => o.slug !== p.slug);
  return (
    <>
      {/* In short */}
      <section aria-labelledby="overview-title" className={section}>
        <div className={`${container} grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20`}>
          <div>
            <SectionHeading id="overview-title" label="In short" title={p.overviewTitle} />
            <dl className="mt-10 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {p.facts.map((f, i) => (
                <div key={f.label} data-reveal style={d(60 * i)} className="flex items-baseline gap-5 rounded-2xl border border-hair p-5">
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="contents">
                    <span className="font-display text-[40px] font-medium leading-none tracking-[-0.04em] text-brand-soft tabular-nums">{f.value}</span>
                    <span className="text-[15px] leading-snug text-muted">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="grid content-start gap-6 lg:pt-12">
            {p.overview.map((para, i) => (
              <p key={i} data-reveal style={d(60 * i)} className={`leading-relaxed text-pretty ${i === 0 ? "text-xl text-ink" : "text-lg text-muted"}`}>
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Tour of real screens */}
      {p.tour.length > 0 && (
        <section aria-labelledby="tour-title" className={`${section} pt-0`}>
          <div className={container}>
            <SectionHeading id="tour-title" label="Inside the app" title={p.tourTitle} />
            <div className="mt-14 grid gap-[clamp(56px,7vw,104px)]">
              {p.tour.map((t, i) => (
                <article key={t.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  <div data-reveal className={i % 2 ? "lg:order-2" : ""}>
                    <TiltShot src={t.shot.src} alt={t.shot.alt} label={t.shot.label} whole />
                  </div>
                  <div data-reveal style={d(80)}>
                    <span className="font-mono text-xs text-brand-soft">0{i + 1}</span>
                    <h3 className="mt-4 font-display text-[clamp(26px,3vw,36px)] font-medium leading-[1.1] tracking-[-0.025em]">{t.title}</h3>
                    <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted text-pretty">{t.body}</p>
                    <ul className="mt-6 grid gap-3">
                      {t.points.map((pt) => (
                        <li key={pt} className="flex gap-3">
                          <Check />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How it works */}
      <section aria-labelledby="journey-title" className={`${section} ${p.tour.length ? "" : "pt-0"}`}>
        <div className={container}>
          <SectionHeading id="journey-title" label="How it works" title={p.journeyTitle} />
          <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {p.journey.map((s, i) => (
              <li key={s.title} data-reveal style={d(60 * i)} className="glass relative rounded-3xl p-6">
                <span className="font-mono text-xs text-brand-soft">0{i + 1}</span>
                <h3 className="mt-6 font-display text-xl font-medium tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Every module */}
      <section aria-labelledby="modules-title" className={`${section} pt-0`}>
        <div className={container}>
          <SectionHeading id="modules-title" label="What's inside" title={p.modulesTitle} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.modules.map((m, i) => (
              <section key={m.group} aria-label={m.group} data-reveal style={d(50 * (i % 3))} className="glass rounded-3xl p-7">
                <h3 className="font-display text-2xl font-medium tracking-[-0.02em]">{m.group}</h3>
                <dl className="mt-6 grid gap-4 border-t border-hair pt-6">
                  {m.items.map((it) => (
                    <div key={it.name}>
                      <dt className="flex gap-3 font-medium">
                        <Check />
                        {it.name}
                      </dt>
                      <dd className="mt-1 pl-8 text-[15px] leading-relaxed text-muted">{it.body}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section aria-labelledby="trust-title" className={`${section} pt-0`}>
        <div className={container}>
          <SectionHeading id="trust-title" label="Access and safety" title={p.trustTitle} />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.trust.map((x, i) => (
              <li key={x.title} data-reveal style={d(50 * i)} className="rounded-3xl border border-hair p-6">
                <h3 className="font-display text-lg font-medium tracking-[-0.01em]">{x.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{x.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who it's for */}
      <section aria-labelledby="fits-title" className={`${section} pt-0`}>
        <div className={`${container} grid items-end gap-8 lg:grid-cols-[1fr_1.2fr]`}>
          <SectionHeading id="fits-title" label="Made for" title={p.fitsTitle} />
          <ul data-reveal className="flex flex-wrap gap-2.5 lg:justify-end">
            {p.fitsFor.map((f) => (
              <li key={f} className="glass rounded-full px-4 py-2 text-[15px]">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="product-faq-title" className={section}>
        <div className={`${container} grid gap-10 lg:gap-14 lg:grid-cols-[1fr_1.4fr]`}>
          <div>
            <SectionHeading id="product-faq-title" label="FAQ" title="Questions we hear a lot." />
            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <CtaButton link={p.primary} />
            </div>
          </div>
          <div className="grid gap-3">
            {p.faq.map((f, i) => (
              <details key={f.q} name="product-faq" open={i === 0} className={glowItem}>
                <summary className={glowSummary}>
                  {f.q}
                  <PlusMinus />
                </summary>
                <p className="max-w-2xl pb-5 leading-relaxed text-ink/80">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <nav aria-label="Other products" className={`${section} pt-0`}>
          <div className={`${container} grid gap-3 sm:grid-cols-2`}>
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/products/${o.slug}`}
                className="glass group flex items-center justify-between gap-6 rounded-3xl p-7 transition-[border-color] duration-200 hover:border-brand-soft/50"
              >
                <span>
                  <span className="block text-sm text-muted">Also from Rookiezz</span>
                  <span className="mt-1 block font-display text-2xl font-medium tracking-[-0.02em]">{o.name}</span>
                </span>
                <span aria-hidden className="text-xl transition-transform group-hover:translate-x-1">&rarr;</span>
              </Link>
            ))}
            <Link
              href="/products"
              className="flex items-center justify-between gap-6 rounded-3xl border border-hair p-7 transition-[border-color] duration-200 hover:border-hair-strong"
            >
              <span className="font-display text-xl font-medium tracking-[-0.02em]">All products</span>
              <span aria-hidden className="text-xl">&rarr;</span>
            </Link>
          </div>
        </nav>
      )}
    </>
  );
}
