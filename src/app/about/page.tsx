import type { Metadata } from "next";
import { Faq, PageHeader, Stats, container, section } from "@/components/blocks";
import { ContactCta } from "@/components/sections";
import { SectionHeading } from "@/components/ui";
import { PhotoStrip } from "@/components/motion-blocks";
import { about, stripPhotos, tagline } from "@/content/site";
import { WhyUs } from "@/components/why-us";

export const metadata: Metadata = {
  title: "About us",
  description: "Rookiezz Solutions is an MSME and GST registered IT company in Chennai building websites, apps and custom software since 2024.",
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function AboutPage() {
  return (
    <>
      <PageHeader label="About us" title="From college freelancers to your technology partner." intro={about.intro} />
      <div className="pb-[clamp(32px,4vw,64px)]">
        <PhotoStrip photos={stripPhotos} />
      </div>
      <Stats />

      <section aria-labelledby="story-title" className={section}>
        <div className={`${container} grid gap-10 lg:gap-14 lg:grid-cols-[1fr_1.3fr]`}>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading id="story-title" label="Our story" title={`${tagline}.`} />
            {about.body.map((p, i) => (
              <p key={i} data-reveal style={d(120 + i * 60)} className="mt-5 max-w-md leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </div>
          <ol className="relative">
            <span aria-hidden className="absolute bottom-6 left-[7px] top-2 w-px bg-gradient-to-b from-brand via-line to-line" />
            {about.timeline.map((t, i) => (
              <li key={t.title} data-reveal style={d(70 * i)} className="relative pb-12 pl-10 last:pb-0">
                <span
                  aria-hidden
                  className={`absolute left-0 top-1.5 size-[15px] rounded-full border-2 ${i === about.timeline.length - 1 ? "border-brand bg-brand" : "border-line bg-bg"}`}
                />
                <p className="text-sm text-brand-soft tabular-nums">{t.date}</p>
                <h3 className="mt-1 font-display text-2xl font-medium tracking-[-0.02em]">{t.title}</h3>
                <p className="mt-2 max-w-lg leading-relaxed text-muted">{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="leaders-title" className={`${section} pt-0`}>
        <div className={container}>
          <SectionHeading id="leaders-title" label="The team" title="The people who plan, design, build and ship your work." />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {about.leaders.map((l, i) => (
              <li key={l.name} data-reveal style={d(60 * i)} className={`group glass rounded-3xl p-7 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-brand-soft/50 motion-reduce:hover:translate-y-0 ${i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
                <span
                  aria-hidden
                  className="grid size-16 place-items-center rounded-2xl bg-[linear-gradient(145deg,#c99ae0,#7d48a0_60%,#4e2f5c)] font-display text-xl font-medium text-white shadow-[0_18px_40px_-14px_rgb(168_112_184/0.8)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transition-none"
                >
                  {l.name
                    .split(" ")
                    .filter((w) => w.length > 1)
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join("")}
                </span>
                <p className="mt-6 font-display text-xl font-medium tracking-[-0.02em]">{l.name}</p>
                <p className="mt-1 text-muted">{l.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <WhyUs />
      <Faq />
      <ContactCta />
    </>
  );
}
