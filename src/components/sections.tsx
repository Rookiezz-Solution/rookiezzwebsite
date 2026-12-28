import { serviceList } from "@/content/pages";
import { clients, contact, footerCompany, footerWork, legal, services, tagline, testimonials } from "@/content/site";
import { Arrow, Button, SectionHeading, SplitLetters, SplitWords, TextLink } from "./ui";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const container = "mx-auto max-w-[1280px] px-6";
const section = "py-[clamp(56px,6.5vw,96px)]";

export function ClientStrip() {
  return (
    <section aria-labelledby="clients-strip-title" className={section}>
      <div className={container}>
        <p id="clients-strip-title" data-reveal className="text-[15px] text-muted">
          Trusted by teams at
        </p>
        <ul className="mt-8 grid grid-cols-2 border-l border-t border-hair sm:grid-cols-4">
          {clients.map((c, i) => (
            <li
              key={c.name}
              data-reveal
              style={d(40 * i)}
              className="client-cell grid min-h-28 place-items-center border-b border-r border-hair px-4 text-center font-display text-[clamp(16px,1.6vw,20px)] font-semibold tracking-[-0.01em] text-muted transition-colors duration-200 hover:text-ink sm:min-h-36"
            >
              {c.logo ? (
                <span
                  role="img"
                  aria-label={c.name}
                  className="client-logo"
                  style={{ "--logo": `url(${c.logo})`, width: `clamp(${Math.round((c.w ?? 100) * 0.75)}px, ${((c.w ?? 100) / 12).toFixed(1)}vw, ${c.w ?? 100}px)` } as React.CSSProperties}
                />
              ) : (
                c.name
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A full-width dark band that points to one thing, Clay-style: small label, big headline, one text link. */
export function FeatureBand({
  label,
  title,
  body,
  link,
}: {
  label: string;
  title: string;
  body?: string;
  link: { label: string; href: string };
}) {
  return (
    <section aria-label={label} className={`${section} pt-0`}>
      <div className={container}>
        <a
          href={link.href}
          data-reveal
          className="feature-band group relative flex min-h-[clamp(360px,36vw,500px)] flex-col justify-between overflow-hidden rounded-3xl bg-[#0f083b] p-[clamp(28px,5vw,72px)] text-[#f3f1f8]"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-1/3 -right-[10%] h-[120%] w-[60%] bg-[radial-gradient(closest-side,rgb(127_58_161/0.55),transparent)] transition-transform duration-[1.2s] ease-out-soft group-hover:scale-110 motion-reduce:transition-none"
          />
          <div className="relative">
            <p className="text-[15px] text-[#b8aec9]">{label}</p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(36px,5.4vw,76px)] font-medium leading-[1.02] tracking-[-0.04em] text-balance">
              {title}
            </h2>
            {body && <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#b8aec9]">{body}</p>}
          </div>
          <span className="ulink relative mt-12 self-start !text-[#f3f1f8] text-lg">
            <span>{link.label}</span>
            <Arrow />
          </span>
        </a>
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

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <article
            data-reveal
            className="relative overflow-hidden rounded-3xl border border-brand/40 bg-[radial-gradient(120%_120%_at_0%_0%,rgb(127_58_161/0.22),rgb(84_22_181/0.08)_45%,var(--color-surface)_75%)] p-8 md:col-span-2 lg:row-span-2 lg:col-span-1 flex flex-col"
          >
            <p className="text-[13px] font-medium text-brand-soft">Our speciality</p>
            <h3 className="mt-4 font-display text-[clamp(28px,3vw,40px)] font-medium leading-[1.05] tracking-[-0.03em]">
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
              className="group rounded-3xl md:last:col-span-2 lg:last:col-span-3 glass p-8 transition-[transform,border-color] duration-200 ease-out-soft hover:-translate-y-1 hover:border-hair-strong motion-reduce:hover:translate-y-0"
            >
              <p className="font-display text-sm font-semibold text-muted tabular-nums">0{i + 2}</p>
              <h3 className="mt-8 font-display text-2xl font-medium tracking-[-0.02em]">{sv.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{sv.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export { Process } from "./process-carousel";

export function Testimonials({ limit = 3 }: { limit?: number }) {
  return (
    <section id="clients" aria-labelledby="clients-title" className={`${section} pt-0`}>
      <div className={container}>
        <SectionHeading
          id="clients-title"
          label="Client feedback"
          title="In our clients' own words."
          intro="Businesses across Tamil Nadu, from NGOs to jewellers, on what changed after working with us."
        />
        <ul className="mt-10 columns-1 gap-4 md:columns-2 lg:columns-3">
          {testimonials.slice(0, limit).map((t, i) => (
            <li key={t.name} data-reveal style={d(60 * (i % 3))} className="mb-4 break-inside-avoid">
              <figure className="rounded-3xl glass p-7">
                <p className="text-[13px] font-medium text-brand-soft">{t.project}</p>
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
    <section id="contact" aria-labelledby="contact-title" className={`${section} border-t border-hair`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:items-end`}>
        <h2
          id="contact-title"
          data-words
          className="font-display text-[clamp(40px,5.6vw,84px)] font-medium leading-[0.98] tracking-[-0.035em] text-balance"
        >
          <SplitWords text="Let’s build something exceptional." />
        </h2>
        <div data-reveal>
          <p className="max-w-md text-lg leading-relaxed text-muted">
            Tell us what you&rsquo;re working on. We reply within one working day.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href="/contact">Start a project</Button>
            <TextLink href={`tel:${contact.phones[0].replace(/\s/g, "")}`}>Call {contact.phones[0]}</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}

const bigLink =
  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-[position:0_100%] bg-no-repeat pb-0.5 transition-[background-size,color] duration-300 ease-out-soft hover:bg-[length:0%_1px] hover:bg-[position:100%_100%]";

/** Clay-style footer: a huge "Let's talk" with big email and phone, big underlined links, then the office. */
export function SiteFooter() {
  const links = [...footerCompany.filter((l) => l.href !== "/contact"), ...footerWork.slice(0, 2), { label: "Contact", href: "/contact" }];
  return (
    <footer className="bg-[#0c0516] text-[#f3f1f8] in-data-[theme=light]:bg-[#0f083b]">
      <div className={`${container} grid gap-14 pb-12 pt-[clamp(64px,8vw,120px)] lg:grid-cols-2`}>
        <div>
          <p data-letters className="font-display text-[clamp(52px,7vw,104px)] font-medium leading-none tracking-[-0.035em]">
            <SplitLetters text="Let’s talk" />
          </p>
          <ul className="mt-8 space-y-2 text-[clamp(20px,2vw,28px)] tracking-[-0.01em]">
            <li>
              <a href={`mailto:${contact.emails[0]}`} className={bigLink}>
                {contact.emails[0]}
              </a>
            </li>
            <li>
              <a href={`tel:${contact.phones[0].replace(/\s/g, "")}`} className={bigLink}>
                {contact.phones[0]}
              </a>
            </li>
          </ul>
          <p className="mt-10 font-display text-lg font-medium text-[#c99ae0]">{tagline}</p>
        </div>
        <div className="grid gap-12">
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5 whitespace-nowrap text-[clamp(18px,1.5vw,22px)] sm:grid-cols-3">
              {links.map((it) => (
                <li key={it.label}>
                  <a href={it.href} className={bigLink}>
                    {it.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-8 sm:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="font-medium">Chennai office</p>
              <a
                href={contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-2 inline text-[15px] leading-relaxed text-[#b8aec9] ${bigLink}`}
              >
                {contact.address}
                <span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
              <p className="mt-3">
                <a href={contact.directionsUrl} target="_blank" rel="noopener noreferrer" className={`text-[15px] text-[#c99ae0] ${bigLink}`}>
                  Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </p>
            </div>
            <FooterList title="Services" items={serviceList.slice(0, 5).map((sv) => ({ label: sv.title, href: `/services/${sv.slug}` }))} />
          </div>
        </div>
      </div>
      <div className={`${container} grid gap-6 border-t border-white/10 py-8 text-[14px] text-[#b8aec9] lg:grid-cols-2 lg:items-center`}>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {contact.socials.map((it) => (
            <li key={it.href}>
              <a href={it.href} target="_blank" rel="noopener noreferrer" className="text-[#f3f1f8] transition-colors hover:text-brand-soft">
                {it.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <p>© 2026 Rookiezz Solutions. MSME &amp; GST registered.</p>
          {legal.map((l) => (
            <a key={l.href} href={l.href} className={bigLink}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, items }: { title: string; items: readonly { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <p className="font-medium">{title}</p>
      <ul className="mt-2 space-y-1.5 text-[15px] text-[#b8aec9]">
        {items.map((it) => (
          <li key={it.href}>
            <a href={it.href} className="transition-colors duration-150 hover:text-[#f3f1f8]">
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
