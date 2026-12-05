import type { Metadata } from "next";
import { PageHeader, container, section } from "@/components/blocks";
import { ApplyButton, CareersForm } from "@/components/careers-form";
import { SectionHeading, buttonClass } from "@/components/ui";
import { careers } from "@/content/pages";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join Rookiezz Solutions in Navalur, Chennai. Developer, designer, marketing and video roles, plus internships.",
};

export default function Page() {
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
                <ApplyButton role={r.title} className={`${buttonClass("ghost")} shrink-0`} />
              </li>
            ))}
          </ul>
          <p className="mt-10 text-muted">
            Don&rsquo;t see your role? Apply anyway and pick &ldquo;Other / open application&rdquo; below.
          </p>
        </div>
      </section>
      <section aria-labelledby="apply-title" className={`${section} pt-0`}>
        <div className={container}>
          <div className="max-w-3xl">
            <SectionHeading
              id="apply-title"
              label="Apply"
              title="Send us your application."
              intro="Fill this in and attach your CV. It goes straight to our HR team, and we reply to every applicant within a week."
            />
            <div className="mt-12">
              <CareersForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
