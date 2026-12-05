import type { Metadata } from "next";
import { PageHeader, container, section } from "@/components/blocks";
import { ContactCta } from "@/components/sections";
import { apps } from "@/content/site";
import { appIcons } from "@/content/solutions";

export const metadata: Metadata = {
  title: "Mobile apps",
  description: "Android apps built by Rookiezz Solutions: My Box, My Box Delivery, MyBox Store and Uolo Delivery.",
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Page() {
  return (
    <>
      <PageHeader
        label="Mobile apps"
        title="From idea to Play Store."
        intro="Customer, store and delivery-partner apps that work together, live on Google Play and used every day."
      />
      <section aria-label="Apps" className={`${section} pt-0`}>
        <ul className={`${container} grid gap-4 sm:grid-cols-2`}>
          {apps.map((a, i) => (
            <li key={a.url} data-reveal style={d(60 * (i % 2))}>
              <a
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass group relative flex h-full items-start gap-6 overflow-hidden rounded-3xl p-8 transition-[border-color] duration-200 hover:border-brand-soft/50"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={appIcons.find((x) => x.name === a.name)?.src} alt="" width={72} height={72} loading="lazy" className="size-[72px] shrink-0 rounded-2xl shadow-[0_18px_40px_-12px_rgb(0_0_0/0.5)] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 motion-reduce:transition-none" />
                <span>
                  <span className="text-[13px] font-medium text-brand-soft">Android</span>
                  <span className="mt-2 block font-display text-2xl font-medium tracking-[-0.02em]">{a.name}</span>
                  <span className="mt-2 block leading-relaxed text-muted">{a.body}</span>
                  <span className="mt-5 block text-sm">
                    View on Google Play <span aria-hidden>&#8599;</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <ContactCta />
    </>
  );
}
