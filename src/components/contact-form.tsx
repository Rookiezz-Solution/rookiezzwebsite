"use client";

import { useState } from "react";
import { contact, serviceOptions } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3.5 text-base text-ink placeholder:text-muted/70 transition-colors duration-150 hover:border-[#3d3346] focus:border-brand focus:outline-none focus-visible:outline-none";
const label = "text-sm font-medium";

/** Where enquiries are emailed. FormSubmit (free) forwards each one to this inbox. */
const ENDPOINT = `https://formsubmit.co/ajax/${contact.emails[0]}`;

/**
 * Enquiry form. Submissions are emailed to the sales inbox through FormSubmit, which works on any host.
 * The first ever submission makes FormSubmit send a one-time "activate" email to that inbox.
 * If sending fails, visitors are shown the email address and phone number instead.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const data = Object.fromEntries(new FormData(form));
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: `New website enquiry from ${data.name}`, _template: "table" }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (!res.ok || String(json.success) !== "true") throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-3xl border border-brand/50 bg-surface p-10">
        <p className="font-display text-3xl font-semibold tracking-[-0.03em]">Thanks, we&rsquo;ve got it.</p>
        <p className="mt-3 text-muted">We&rsquo;ll get back to you within one working day.</p>
      </div>
    );
  }

  return (
    <form name="enquiry" onSubmit={onSubmit} className="rounded-3xl border border-line bg-surface p-6 sm:p-10">
      <p hidden>
        <label>
          Leave this empty: <input name="_honey" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className={label}>
          Company <span className="font-normal text-muted">(optional)</span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
        <label className={label}>
          Email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className={label}>
          Phone or WhatsApp
          <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={field} />
        </label>
        <label className={`${label} sm:col-span-2`}>
          What do you need?
          <select name="service" required defaultValue="" className={`${field} appearance-none`}>
            <option value="" disabled>
              Choose a service
            </option>
            {serviceOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label className={`${label} sm:col-span-2`}>
          Tell us about your project
          <textarea name="message" required rows={5} className={`${field} resize-y`} />
        </label>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-6 rounded-2xl border border-line bg-bg p-4 text-sm">
          Sorry, that didn&rsquo;t send. Please email{" "}
          <a className="text-brand-soft underline" href={`mailto:${contact.emails[0]}`}>
            {contact.emails[0]}
          </a>{" "}
          or call {contact.phones[0]}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand px-6 text-[15px] font-semibold text-[#12081a] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.18),0_8px_32px_-8px_rgb(168_112_184/0.9)] transition-[background-color,transform] duration-200 hover:bg-brand-soft active:scale-[0.97] disabled:opacity-60 motion-reduce:active:scale-100 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
