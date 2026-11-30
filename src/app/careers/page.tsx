import type { Metadata } from "next";
import { PageHeader, container, section } from "@/components/blocks";
import { Button, SectionHeading } from "@/components/ui";
import { careers } from "@/content/pages";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join Rookiezz Solutions in Navalur, Chennai. Developer, designer, marketing and video roles, plus internships.",
};

export default function Page() {
  const mail = (role: string) => `mailto:${careers.email}?subject=${encodeURIComponent(`Application: ${role}`)}`;
  return (
    <>
      <PageHeader label="Careers" title="Build things people actually use." intro={careers.intro} />
      <section aria-label="Why join" className={`${section} pt-0`}>
        <ul className={`${container} grid gap-4 sm:grid-cols-2 lg:grid-cols-4`}>
          {careers.perks.map((p) => (
            <li key={p.title} data-reveal className="glass rounded-3xl p-7">
              <h2 className="font-display text-xl font-medium tracking-[-0.02em]">{p.title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="roles-title" className={`${section} pt-0`}>
        <div className={container}>
          <SectionHeading id="roles-title" label="Open roles" title="Where you could fit in." />
          <ul className="mt-12 grid gap-3">
            {careers.roles.map((r) => (
              <li key={r.title} data-reveal className="glass flex flex-col gap-4 rounded-3xl p-7 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-2xl font-medium tracking-[-0.02em]">{r.title}</h3>
                  <p className="mt-1 text-sm text-brand-soft">{r.type}</p>
                  <p className="mt-3 max-w-xl leading-relaxed text-muted">{r.body}</p>
                </div>
                <Button href={mail(r.title)} variant="ghost" className="shrink-0">
                  Apply by email
                </Button>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-muted">
            Don&rsquo;t see your role? Send your CV and work samples to{" "}
            <a className="text-brand-soft underline underline-offset-4" href={`mailto:${careers.email}`}>
              {careers.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
