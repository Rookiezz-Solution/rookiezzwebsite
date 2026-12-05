import type { Metadata } from "next";
import { PageHeader, PlusMinus, container, glowItem, glowSummary, section } from "@/components/blocks";
import { ContactCta } from "@/components/sections";
import { Button, SectionHeading } from "@/components/ui";
import { clinic, productsPage } from "@/content/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Clinic Management by Rookiezz Solutions: appointments, case sheets, prescriptions, GST bills and WhatsApp reminders for Indian clinics, in one place.",
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

function Check() {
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

export default function ProductsPage() {
  return (
    <>
      <PageHeader label={productsPage.label} title={productsPage.title} intro={productsPage.intro} />

      <section id="clinic-management" aria-labelledby="clinic-title" className={`${section} pt-0`}>
        <div className={container}>
          <div className="glass relative overflow-hidden rounded-[32px] px-6 py-12 sm:px-12 sm:py-16">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-40 -top-40 size-[640px] bg-[radial-gradient(closest-side,rgb(168_112_184/0.28),transparent)]"
            />
            <div className="relative grid items-center gap-16 lg:grid-cols-[1fr_1.05fr]">
              <div>
                <p data-reveal className="text-sm font-medium text-brand-soft">
                  {clinic.name}
                </p>
                <h2
                  id="clinic-title"
                  data-reveal
                  style={d(60)}
                  className="mt-4 font-display text-[clamp(34px,4.4vw,56px)] font-medium leading-[1.04] tracking-[-0.03em] text-balance"
                >
                  {clinic.title}
                </h2>
                <p data-reveal style={d(120)} className="mt-5 max-w-xl text-lg leading-relaxed text-muted text-pretty">
                  {clinic.sub}
                </p>
                <ul data-reveal style={d(180)} className="mt-8 grid gap-3">
                  {clinic.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <Check />
                      {h}
                    </li>
                  ))}
                </ul>
                <div data-reveal style={d(240)} className="mt-10 flex flex-wrap gap-3">
                  <Button href={clinic.signUp} target="_blank" rel="noopener">
                    Create a clinic account
                  </Button>
                  <Button href={clinic.signIn} target="_blank" rel="noopener" variant="ghost">
                    Sign in
                  </Button>
                </div>
                <p data-reveal style={d(280)} className="mt-5 text-sm text-muted">
                  Prefer a walkthrough?{" "}
                  <a href="/contact" className="text-brand-soft underline underline-offset-4">
                    Book a free demo
                  </a>
                  .
                </p>
              </div>
              <div data-reveal style={d(160)} className="pb-10 pt-16">
                <ClinicMock />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="journey-title" className={section}>
        <div className={container}>
          <SectionHeading
            id="journey-title"
            label="How a clinic day runs"
            title="From the first appointment to the follow-up."
          />
          <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {clinic.journey.map((s, i) => (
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
          <SectionHeading id="features-title" label="What's inside" title="Three desks, one system." />
          <ul className="mt-12 grid gap-4 lg:grid-cols-3">
            {clinic.groups.map((g, i) => (
              <li key={g.title} data-reveal style={d(70 * i)} className="glass flex flex-col rounded-3xl p-8">
                <h3 className="font-display text-2xl font-medium tracking-[-0.02em]">{g.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{g.body}</p>
                <ul className="mt-8 grid gap-3 border-t border-hair pt-6 text-[15px]">
                  {g.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <Check />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {clinic.extras.map((x, i) => (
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
          <SectionHeading id="fits-title" label="Made for" title="Small clinics and growing ones." />
          <ul data-reveal className="flex flex-wrap gap-2.5 lg:justify-end">
            {clinic.fitsFor.map((f) => (
              <li key={f} className="glass rounded-full px-4 py-2 text-[15px]">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="product-faq-title" className={section}>
        <div className={`${container} grid gap-10 lg:gap-14 lg:grid-cols-[1fr_1.4fr]`}>
          <SectionHeading id="product-faq-title" label="FAQ" title="Questions clinics ask us." />
          <div className="grid gap-3">
            {clinic.faq.map((f, i) => (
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

      <ContactCta />
    </>
  );
}
