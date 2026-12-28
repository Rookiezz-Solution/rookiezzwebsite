import type { Metadata } from "next";
import { PageHeader, container, section } from "@/components/blocks";
import { ContactForm } from "@/components/contact-form";
import { Button } from "@/components/ui";
import { contact } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with Rookiezz Solutions. Call +91 98945 01379 or +91 98941 12826, or email sales@rookiezzsolutions.com. Office in Navalur, Chennai.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        title="Let's build something incredible."
        intro="Tell us what you're working on. We reply within one working day."
      />
      <section aria-label="Enquiry form and contact details" className={`${section} pt-0`}>
        <div className={`${container} grid gap-10 lg:grid-cols-[1.5fr_1fr]`}>
          <div data-reveal>
            <ContactForm />
          </div>
          <aside data-reveal style={{ "--d": "80ms" } as React.CSSProperties} className="space-y-8 lg:pt-4">
            <Detail title="Call">
              {contact.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block text-lg hover:text-brand-soft">
                  {p}
                </a>
              ))}
            </Detail>
            <Detail title="Email">
              {contact.emails.map((e) => (
                <a key={e} href={`mailto:${e}`} className="block break-all text-lg hover:text-brand-soft">
                  {e}
                </a>
              ))}
            </Detail>
            <Detail title="Visit">
              <p className="text-lg leading-relaxed">{contact.address}</p>
              <a
                href={contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm text-brand-soft underline-offset-4 hover:underline"
              >
                Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
            </Detail>
            <Detail title="Hours">
              <p className="text-lg">{contact.hours}</p>
            </Detail>
          </aside>
        </div>
      </section>
      <FindUs />
    </>
  );
}

/** The office on a Google map. The map only loads when it scrolls near the screen, so the page stays fast. */
function FindUs() {
  return (
    <section aria-labelledby="find-us" className={`${section} pt-0`}>
      <div className={container}>
        <div
          data-reveal
          className="relative overflow-hidden rounded-3xl border border-line bg-surface"
        >
          <iframe
            src={contact.mapEmbedUrl}
            title="Map showing the Rookiezz Solutions office in Navalur, Chennai"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="map-frame block h-[340px] w-full border-0 sm:h-[440px] lg:h-[520px]"
          />
          <div className="glass border-t border-line p-6 lg:absolute lg:bottom-6 lg:left-6 lg:max-w-sm lg:rounded-2xl lg:border">
            <h2 id="find-us" className="font-display text-2xl font-medium tracking-[-0.02em]">
              Visit our office
            </h2>
            <p className="mt-3 leading-relaxed text-muted">{contact.address}</p>
            <p className="mt-1 text-sm text-muted">{contact.hours}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href={contact.directionsUrl} target="_blank" rel="noopener noreferrer">
                Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
              </Button>
              <Button href={contact.mapUrl} target="_blank" rel="noopener noreferrer" variant="ghost">
                Open in Maps<span className="sr-only"> (opens in a new tab)</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Detail({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-6">
      <p className="text-[13px] font-medium text-muted">{title}</p>
      <div className="mt-3 space-y-1">{children}</div>
    </div>
  );
}
