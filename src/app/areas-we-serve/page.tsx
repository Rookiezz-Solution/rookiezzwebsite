import type { Metadata } from "next";
import { PageHeader, container, section } from "@/components/blocks";
import { ContactCta } from "@/components/sections";
import { areas } from "@/content/pages";
import { contact } from "@/content/site";

export const metadata: Metadata = {
  title: "Areas we serve",
  description: "Websites, apps, ERP and digital marketing for businesses in Chennai, Coimbatore, Madurai, Trichy, Salem and Nagercoil.",
};

export default function Page() {
  return (
    <>
      <PageHeader
        label="Areas we serve"
        title="Across Tamil Nadu, and beyond."
        intro="We're based in Chennai and work with businesses all over Tamil Nadu, plus clients across India and in the UAE. Most projects run smoothly online, and we travel when it helps."
      />
      <section aria-label="Cities" className={`${section} pt-0`}>
        <ul className={`${container} grid gap-4 sm:grid-cols-2 lg:grid-cols-3`}>
          {areas.map((a, i) => (
            <li key={a.city} data-reveal className="glass relative overflow-hidden rounded-3xl p-8">
              {i === 0 && <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(80%_100%_at_50%_100%,rgb(168_112_184/0.35),transparent)]" />}
              <h2 className="relative font-display text-3xl font-medium tracking-[-0.03em]">{a.city}</h2>
              <p className="relative mt-3 leading-relaxed text-muted">{a.body}</p>
            </li>
          ))}
        </ul>
        <p className={`${container} mt-10 text-muted`}>
          Office: {contact.address}.
        </p>
      </section>
      <ContactCta />
    </>
  );
}
