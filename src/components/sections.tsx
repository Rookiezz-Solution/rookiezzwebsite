import { clientNames, contact, legal, nav, process, services, testimonials } from "@/content/site";
import { Logo } from "./logo";
import { Button, SectionHeading } from "./ui";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const container = "mx-auto max-w-[1280px] px-6";
const section = "py-[clamp(88px,11vw,152px)]";

export function ClientStrip() {
  return (
    <section aria-label="Some of our clients" className="border-y border-line/70">
      <div className={`${container} flex flex-col gap-5 py-10 md:flex-row md:items-center md:gap-12`}>
        <p className="shrink-0 text-xs font-medium uppercase tracking-[0.08em] text-muted">Trusted by teams at</p>
        <ul className="flex flex-wrap gap-x-10 gap-y-3 font-display text-[17px] font-semibold tracking-[-0.01em] text-[#6a6072]">
          {clientNames.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Services() {
  const [featured, ...rest] = services;
  return (
    <section id="services" aria-labelledby="services-title" className={section}>
      <div className={container}>
        <SectionHeading
          id="services-title"
          label="What we do"
          title="One team for your software, your site and your growth."
          intro="From ERP to apps to marketing, we build the systems that run your business and the channels that grow it."
        />
        <div data-reveal style={d(160)} className="mt-8">
          <Button href="/services" variant="ghost">
            All services
          </Button>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <article
            data-reveal
            className="relative overflow-hidden rounded-3xl border border-brand/40 bg-[radial-gradient(120%_120%_at_0%_0%,rgb(168_112_184/0.22),rgb(78_47_92/0.08)_45%,var(--color-surface)_75%)] p-8 md:col-span-2 lg:row-span-2 lg:col-span-1 flex flex-col"
          >
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-brand-soft">Our speciality</p>
            <h3 className="mt-4 font-display text-[clamp(28px,3vw,40px)] font-semibold leading-[1.05] tracking-[-0.03em]">
              {featured.title}
            </h3>
            <p className="mt-4 max-w-md leading-relaxed text-muted">{featured.body}</p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-10">
              {featured.tags?.map((t) => (
                <li key={t} className="rounded-full border border-line bg-bg/40 px-3.5 py-1.5 text-sm">
                  {t}
                </li>
              ))}
            </ul>
          </article>

          {rest.map((sv, i) => (
            <article
              key={sv.title}
              data-reveal
              style={d(70 * (i + 1))}
              className="group rounded-3xl md:last:col-span-2 lg:last:col-span-3 border border-line bg-surface p-8 transition-[transform,border-color] duration-200 ease-out-soft hover:-translate-y-1 hover:border-[#3d3346] motion-reduce:hover:translate-y-0"
            >
              <p className="font-display text-sm font-semibold text-muted tabular-nums">0{i + 2}</p>
              <h3 className="mt-8 font-display text-2xl font-semibold tracking-[-0.02em]">{sv.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{sv.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className={section}>
      <div className={`${container} grid gap-14 lg:grid-cols-[1fr_1.2fr]`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="process-title"
            label="How we work"
            title="The Ignite Framework."
            intro="Four stages, every project: Plan, Prepare, Produce, Publish. Clear milestones and no surprises."
          />
        </div>
        <ol className="relative">
          <span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-px bg-gradient-to-b from-brand via-line to-line" />
          {process.map((p, i) => (
            <li key={p.title} data-reveal style={d(80 * i)} className="relative flex gap-6 pb-12 last:pb-0">
              <span
                className={`relative z-10 grid size-10 shrink-0 place-items-center rounded-full border font-display text-sm font-semibold tabular-nums ${
                  i === 0 ? "border-brand bg-brand text-[#12081a]" : "border-line bg-surface text-ink"
                }`}
              >
                {i + 1}
              </span>
              <div className="pt-1.5">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-muted">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section id="clients" aria-labelledby="clients-title" className={`${section} pt-0`}>
      <div className={container}>
        <SectionHeading
          id="clients-title"
          label="Client feedback"
          title="In our clients' own words."
          intro="Businesses across Tamil Nadu, from NGOs to jewellers, on what changed after working with us."
        />
        <ul className="mt-14 columns-1 gap-4 md:columns-2 lg:columns-3">
          {testimonials.slice(0, 3).map((t, i) => (
            <li key={t.name} data-reveal style={d(60 * (i % 3))} className="mb-4 break-inside-avoid">
              <figure className="rounded-3xl border border-line bg-surface p-7">
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-brand-soft">{t.project}</p>
                <blockquote className="mt-4 leading-relaxed text-ink/90">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span
                    aria-hidden
                    className="grid size-10 place-items-center rounded-full bg-raised font-display text-sm font-semibold"
                  >
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-medium">{t.name}</span>
                    <span className="block text-sm text-muted">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ContactCta() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-3 pb-[clamp(72px,9vw,120px)] sm:px-6">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] border border-line bg-surface px-6 py-[clamp(72px,9vw,128px)] text-center sm:px-12">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 bg-[radial-gradient(50%_60%_at_50%_0%,rgb(168_112_184/0.28),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-2xl">
          <h2
            id="contact-title"
            data-reveal
            className="font-display text-[clamp(38px,5.4vw,64px)] font-semibold leading-[1.02] tracking-[-0.035em] text-balance"
          >
            Let&rsquo;s build something exceptional.
          </h2>
          <p data-reveal style={d(80)} className="mt-5 text-lg leading-relaxed text-muted">
            Tell us what you&rsquo;re working on. We reply within one working day.
          </p>
          <div data-reveal style={d(160)} className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href="/contact">Start a project</Button>
            <Button href={`tel:${contact.phones[0].replace(/\s/g, "")}`} variant="ghost">
              Call {contact.phones[0]}
            </Button>
          </div>
        </div>
        <dl className="relative mx-auto mt-16 grid max-w-4xl gap-px overflow-hidden rounded-2xl border border-line bg-line text-left sm:grid-cols-3">
          <div className="bg-bg/80 p-6">
            <dt className="text-xs font-medium uppercase tracking-[0.08em] text-muted">Phone</dt>
            <dd className="mt-2 space-y-1">
              {contact.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block hover:text-brand-soft">
                  {p}
                </a>
              ))}
            </dd>
          </div>
          <div className="bg-bg/80 p-6">
            <dt className="text-xs font-medium uppercase tracking-[0.08em] text-muted">Email</dt>
            <dd className="mt-2 space-y-1">
              {contact.emails.map((e) => (
                <a key={e} href={`mailto:${e}`} className="block break-all hover:text-brand-soft">
                  {e}
                </a>
              ))}
            </dd>
          </div>
          <div className="bg-bg/80 p-6">
            <dt className="text-xs font-medium uppercase tracking-[0.08em] text-muted">Office</dt>
            <dd className="mt-2 leading-relaxed">{contact.address}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className={`${container} grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]`}>
        <div>
          <Logo className="h-10 w-auto" />
          <p className="mt-4 max-w-xs leading-relaxed text-muted">
            We&rsquo;re not just an IT company. We&rsquo;re your technology partner in progress.
          </p>
        </div>
        <FooterList title="Explore" items={nav} />
        <FooterList title="Legal" items={legal} />
        <FooterList title="Follow" items={contact.socials} external />
      </div>
      <div className={`${container} flex flex-col gap-2 border-t border-line py-6 text-sm text-muted sm:flex-row sm:justify-between`}>
        <p>© 2026 Rookiezz Solutions. Chennai, India.</p>
        <p>MSME &amp; GST registered · Made in India</p>
      </div>
    </footer>
  );
}

function FooterList({
  title,
  items,
  external,
}: {
  title: string;
  items: readonly { label: string; href: string }[];
  external?: boolean;
}) {
  return (
    <nav aria-label={title}>
      <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted">{title}</p>
      <ul className="mt-4 space-y-3">
        {items.map((it) => (
          <li key={it.href}>
            <a
              href={it.href}
              className="transition-colors duration-150 hover:text-brand-soft"
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
