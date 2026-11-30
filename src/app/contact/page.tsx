import type { Metadata } from "next";
import { PageHeader, container, section } from "@/components/blocks";
import { ContactForm } from "@/components/contact-form";
import { contact } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with Rookiezz Solutions. Call +91 98945 01379 or email sales@rookiezzsolutions.com. Office in Navalur, Chennai.",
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
                href={contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm text-brand-soft underline-offset-4 hover:underline"
              >
                Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Detail>
            <Detail title="Hours">
              <p className="text-lg">{contact.hours}</p>
            </Detail>
          </aside>
        </div>
      </section>
    </>
  );
}

function Detail({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-6">
      <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted">{title}</p>
      <div className="mt-3 space-y-1">{children}</div>
    </div>
  );
}
