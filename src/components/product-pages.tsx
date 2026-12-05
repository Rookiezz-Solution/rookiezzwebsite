import Link from "next/link";
import { PlusMinus, container, glowItem, glowSummary, section } from "./blocks";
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

/** A coded picture of the app's day view. Decorative: the names and numbers are made up. */
function ClinicMock() {
  const queue = [
    ["T-07", "Priya S.", "Fever, 3 days", "With doctor"],
    ["T-08", "Arun K.", "BP review", "Waiting"],
    ["T-09", "Meena R.", "Sugar follow-up", "Waiting"],
    ["T-10", "Walk-in", "New patient", "Checked in"],
  ];
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[600px] [perspective:1600px]">
      <div className="lg:[transform:rotateY(-12deg)_rotateX(5deg)] [transform-style:preserve-3d]">
        <div className="glass rounded-3xl p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="grid size-7 place-items-center rounded-lg bg-brand text-[15px] font-bold text-[#12081a]">+</span>
              <span className="font-display text-sm font-semibold">Clinic Management</span>
            </div>
            <span className="hidden rounded-full border border-hair px-3 py-1 text-[11px] text-muted sm:inline">Today &middot; 14 booked</span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5 text-[11px] text-muted">
            {[["Waiting", "3"], ["Seen", "9"], ["Collected", "₹6,450"]].map(([k, v], i) => (
              <div key={k} className={`rounded-xl border p-3 ${i === 0 ? "border-brand-soft/40 bg-brand/10" : "border-hair bg-tint"}`}>
                {k}
                <b className="mt-1 block font-display text-lg font-medium tabular-nums text-ink">{v}</b>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-2xl border border-hair bg-tint p-3">
            <p className="px-1 text-[11px] font-medium text-muted">Waiting room</p>
            <ul className="mt-2 grid gap-1.5">
              {queue.map(([t, n, r, s], i) => (
                <li key={t} className={`grid grid-cols-[44px_1fr_auto] items-center gap-3 rounded-xl px-2.5 py-2 text-[12px] ${i === 0 ? "bg-tint-strong" : ""}`}>
                  <span className="font-mono text-[11px] text-brand-soft">{t}</span>
                  <span className="min-w-0">
                    <span className="block truncate font-medium text-ink">{n}</span>
                    <span className="block truncate text-[11px] text-muted">{r}</span>
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] ${i === 0 ? "bg-brand text-[#12081a]" : "border border-hair text-muted"}`}>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="absolute -bottom-10 -left-3 w-[210px] rounded-2xl border border-hair-strong bg-card p-4 shadow-[0_30px_60px_-24px_rgb(0_0_0/0.6)] sm:-left-10 lg:[transform:translateZ(70px)]">
          <p className="text-[11px] text-muted">Bill #2381 &middot; GST</p>
          <div className="mt-2 space-y-1 text-[12px]">
            <p className="flex justify-between"><span>Consultation</span><span className="tabular-nums">₹500</span></p>
            <p className="flex justify-between text-muted"><span>GST 18%</span><span className="tabular-nums">₹90</span></p>
            <p className="flex justify-between border-t border-hair pt-1 font-medium"><span>Paid by UPI</span><span className="tabular-nums">₹590</span></p>
          </div>
        </div>

        <div className="absolute -right-2 -top-16 w-[200px] rounded-2xl border border-hair-strong bg-card p-3.5 shadow-[0_30px_60px_-24px_rgb(0_0_0/0.6)] sm:-right-8 lg:[transform:translateZ(110px)]">
          <p className="flex items-center gap-2 text-[11px] text-muted">
            <span className="size-2 rounded-full bg-[#25d366]" /> WhatsApp reminder
          </p>
          <p className="mt-1.5 text-[12px] leading-snug">Hi Arun, your BP review is tomorrow at 10:30 AM.</p>
        </div>
      </div>
    </div>
  );
}


/** A coded picture of the retail app's dashboard. Decorative: figures mirror the public demo. */
function RetailMock() {
  const reorder = [
    ["Embroidered kurti, maroon", "0", "5"],
    ["Bangles set, red", "2", "5"],
    ["Printed cotton kurti, green", "3", "5"],
    ["Banarasi silk saree, green", "5", "5"],
  ];
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[600px] [perspective:1600px]">
      <div className="lg:[transform:rotateY(-12deg)_rotateX(5deg)] [transform-style:preserve-3d]">
        <div className="glass rounded-3xl p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="grid size-7 place-items-center rounded-lg bg-brand text-[#12081a]">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M4 7h16l-1.5 11a2 2 0 0 1-2 1.7H7.5a2 2 0 0 1-2-1.7L4 7Z" /><path d="M9 7a3 3 0 0 1 6 0" /></svg>
              </span>
              <span className="font-display text-sm font-semibold">Retail ERP</span>
            </div>
            <span className="hidden rounded-full border border-hair px-3 py-1 text-[11px] text-muted sm:inline">Today &middot; 4 sales</span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5 text-[11px] text-muted">
            {[["On the shelves", "121"], ["Sales today", "₹11,217"], ["Net profit", "₹3,163"]].map(([k, v], i) => (
              <div key={k} className={`rounded-xl border p-3 ${i === 2 ? "border-brand-soft/40 bg-brand/10" : "border-hair bg-tint"}`}>
                <span className="block truncate">{k}</span>
                <b className="mt-1 block font-display text-lg font-medium tabular-nums text-ink">{v}</b>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-2xl border border-hair bg-tint p-3">
            <p className="flex justify-between px-1 text-[11px] font-medium text-muted"><span>Needs reordering</span><span>In stock / min</span></p>
            <ul className="mt-2 grid gap-1.5">
              {reorder.map(([n, have, min], i) => (
                <li key={n} className={`grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl px-2.5 py-2 text-[12px] ${i === 0 ? "bg-tint-strong" : ""}`}>
                  <span className="truncate font-medium text-ink">{n}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] tabular-nums ${have === "0" ? "bg-brand text-[#12081a]" : "border border-hair text-muted"}`}>
                    {have} / {min}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="absolute -bottom-10 -left-3 w-[210px] rounded-2xl border border-hair-strong bg-card p-4 shadow-[0_30px_60px_-24px_rgb(0_0_0/0.6)] sm:-left-10 lg:[transform:translateZ(70px)]">
          <p className="text-[11px] text-muted">POS &middot; INV-1075</p>
          <div className="mt-2 space-y-1 text-[12px]">
            <p className="flex justify-between"><span>Kanchi pattu saree</span><span className="tabular-nums">₹1,523</span></p>
            <p className="flex justify-between text-muted"><span>GST 5%</span><span className="tabular-nums">₹76</span></p>
            <p className="flex justify-between border-t border-hair pt-1 font-medium"><span>Paid</span><span className="tabular-nums">₹1,599</span></p>
          </div>
        </div>

        <div className="absolute -right-2 -top-16 w-[200px] rounded-2xl border border-hair-strong bg-card p-3.5 shadow-[0_30px_60px_-24px_rgb(0_0_0/0.6)] sm:-right-8 lg:[transform:translateZ(110px)]">
          <p className="flex items-center gap-2 text-[11px] text-muted">
            <span className="size-2 rounded-full bg-[#f5a524]" /> Low stock
          </p>
          <p className="mt-1.5 text-[12px] leading-snug">4 products are at or below their minimum. 2 already ordered.</p>
        </div>
      </div>
    </div>
  );
}

const mocks: Record<string, () => React.ReactElement> = { "clinic-management": ClinicMock, "retail-erp": RetailMock };

function CtaButton({ link, variant }: { link: ProductLink; variant?: "ghost" }) {
  return (
    <Button href={link.href} variant={variant} {...(link.external ? { target: "_blank", rel: "noopener" } : {})}>
      {link.label}
    </Button>
  );
}

/** The big glass panel for one product: copy and buttons on the left, the app picture on the right. */
export function ProductPanel({ product: p, level, detailsLink = false }: { product: Product; level: "h1" | "h2"; detailsLink?: boolean }) {
  const Heading = level;
  const Mock = mocks[p.slug];
  return (
    <div id={p.slug} className="glass relative overflow-hidden rounded-[32px] px-6 py-12 sm:px-12 sm:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-[640px] bg-[radial-gradient(closest-side,rgb(168_112_184/0.28),transparent)]"
      />
      <div className="relative grid items-center gap-16 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <p data-reveal className="text-sm font-medium text-brand-soft">
            {p.name} <span className="text-muted">&middot; {p.kind}</span>
          </p>
          <Heading
            id={`${p.slug}-title`}
            data-reveal
            style={d(60)}
            className={`mt-4 font-display font-medium tracking-[-0.03em] text-balance ${
              level === "h1" ? "text-[clamp(40px,5.4vw,68px)] leading-[1.02]" : "text-[clamp(34px,4.4vw,56px)] leading-[1.04]"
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
                <Button href={`/products/${p.slug}`}>
                  See {p.name}
                </Button>
                <CtaButton link={p.primary} variant="ghost" />
              </>
            ) : (
              <>
                <CtaButton link={p.primary} />
                <CtaButton link={p.secondary} variant="ghost" />
              </>
            )}
          </div>
          {!detailsLink && p.secondary.href !== "/contact" && (
            <p data-reveal style={d(280)} className="mt-5 text-sm text-muted">
              {p.note}{" "}
              <Link href="/contact" className="text-brand-soft underline underline-offset-4">
                Book a free demo
              </Link>
              .
            </p>
          )}
        </div>
        <div data-reveal style={d(160)} className="pb-10 pt-16">
          <Mock />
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
      <section aria-labelledby="journey-title" className={section}>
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

      <section aria-labelledby="features-title" className={`${section} pt-0`}>
        <div className={container}>
          <SectionHeading id="features-title" label="What's inside" title={p.groupsTitle} />
          <ul className="mt-12 grid gap-4 lg:grid-cols-3">
            {p.groups.map((g, i) => (
              <li key={g.title} data-reveal style={d(70 * i)} className="glass flex flex-col rounded-3xl p-8">
                <h3 className="font-display text-2xl font-medium tracking-[-0.02em]">{g.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{g.body}</p>
                <ul className="mt-8 grid gap-3 border-t border-hair pt-6 text-[15px]">
                  {g.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <Check />
                      {pt}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.extras.map((x, i) => (
              <li key={x.title} data-reveal style={d(50 * i)} className="rounded-3xl border border-hair p-6">
                <h3 className="font-display text-lg font-medium tracking-[-0.01em]">{x.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{x.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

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

      <section aria-labelledby="product-faq-title" className={section}>
        <div className={`${container} grid gap-10 lg:gap-14 lg:grid-cols-[1fr_1.4fr]`}>
          <SectionHeading id="product-faq-title" label="FAQ" title="Questions we hear a lot." />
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
