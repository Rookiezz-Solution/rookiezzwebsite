import type { Metadata } from "next";
import { PageHeader, container, section } from "@/components/blocks";
import { ContactCta } from "@/components/sections";
import { websites, websitesLaunched } from "@/content/site";
import { siteShot, siteThumb } from "@/content/solutions";

export const metadata: Metadata = {
  title: "Websites we've built",
  description:
    `A selection of the ${websitesLaunched} websites Rookiezz Solutions has launched, across fuel, food, fashion, healthcare, real estate, logistics and more.`,
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Page() {
  return (
    <>
      <PageHeader
        label="Websites gallery"
        title={`${websitesLaunched} sites launched. Here are some favourites.`}
        intro="From diesel delivery to ENT clinics. Every one designed, built and launched by our team, and every one still live."
      />
      <section aria-label="Websites" className={`${section} pt-0`}>
        <ul className={`${container} grid gap-4 sm:grid-cols-2 lg:grid-cols-3`}>
          {websites.map((w, i) => (
            <li key={w.url} data-reveal style={d(40 * (i % 4))}>
              <a
                href={w.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass group flex h-full flex-col overflow-hidden rounded-3xl transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-brand-soft/50 motion-reduce:hover:translate-y-0"
              >
                <span className="block overflow-hidden border-b border-hair">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={siteThumb(w.name)}
                    srcSet={`${siteThumb(w.name)} 600w, ${siteShot(w.name)} 1100w`}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    alt={`${w.name} home page`}
                    width={1200}
                    height={750}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                  />
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <span className="text-[13px] font-medium text-brand-soft">
                    {w.sector}
                  </span>
                  <span className="mt-4 font-display text-xl font-medium tracking-[-0.02em]">
                    {w.name}
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-muted">
                    {w.body}
                  </span>
                  <span className="mt-auto pt-6 text-sm">
                    Visit site <span aria-hidden>&#8599;</span>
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
