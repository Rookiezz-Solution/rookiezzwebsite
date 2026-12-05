"use client";

import { useEffect, useRef, useState } from "react";
import { careers } from "@/content/pages";

const field =
  "mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3.5 text-base text-ink placeholder:text-muted/70 transition-colors duration-150 hover:border-hair-strong focus:border-brand focus:outline-none focus-visible:outline-none";
const label = "text-sm font-medium";

/** FormSubmit (free) emails every application, with the CV attached, to the HR inbox. */
const ENDPOINT = `https://formsubmit.co/${careers.email}`;
/** FormSubmit's limit is 10 MB per submission; we stay well under it so emails always arrive. */
const MAX_MB = 5;
const OTHER = "Other / open application";

/** Lets the "Apply" buttons in the role list pick the role in the form below. */
export function ApplyButton({
  role,
  className = "",
}: {
  role: string;
  className?: string;
}) {
  return (
    <a
      href="#apply"
      onClick={() =>
        window.dispatchEvent(new CustomEvent("careers:role", { detail: role }))
      }
      className={className}
    >
      Apply now
    </a>
  );
}

/**
 * Job application form. It is a normal form post (not a background request) because that is how
 * FormSubmit accepts file attachments. After sending, FormSubmit returns the visitor to /careers/thanks/.
 * The first ever application makes FormSubmit send a one-time "activate" email to the HR inbox.
 */
export function CareersForm() {
  const [role, setRole] = useState("");
  const [fileError, setFileError] = useState("");
  const [sending, setSending] = useState(false);
  const next = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (next.current)
      next.current.value = `${window.location.origin}/careers/thanks/`;
    const pick = (e: Event) => setRole((e as CustomEvent<string>).detail);
    // If the visitor comes back with the browser's Back button, let them send again.
    const reset = () => setSending(false);
    window.addEventListener("careers:role", pick);
    window.addEventListener("pageshow", reset);
    return () => {
      window.removeEventListener("careers:role", pick);
      window.removeEventListener("pageshow", reset);
    };
  }, []);

  function checkFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.currentTarget.files?.[0];
    const tooBig = !!file && file.size > MAX_MB * 1024 * 1024;
    const msg = tooBig
      ? `That file is over ${MAX_MB} MB. Please upload a smaller PDF, or paste a link instead.`
      : "";
    e.currentTarget.setCustomValidity(msg);
    setFileError(msg);
  }

  return (
    <form
      id="apply"
      name="application"
      action={ENDPOINT}
      method="POST"
      encType="multipart/form-data"
      onSubmit={() => setSending(true)}
      className="scroll-mt-28 rounded-3xl glass p-6 sm:p-10"
    >
      <input
        type="hidden"
        name="_subject"
        value={`New job application: ${role || "Rookiezz careers"}`}
      />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input
        ref={next}
        type="hidden"
        name="_next"
        defaultValue="https://rookiezzsolutions.com/careers/thanks/"
      />
      <p hidden>
        <label>
          Leave this empty:{" "}
          <input name="_honey" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Full name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className={label}>
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={field}
          />
        </label>
        <label className={label}>
          Phone or WhatsApp
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            className={field}
          />
        </label>
        <label className={label}>
          Role you&rsquo;re applying for
          <select
            name="role"
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className={`${field} appearance-none`}
          >
            <option value="" disabled>
              Choose a role
            </option>
            {careers.roles.map((r) => (
              <option key={r.title}>{r.title}</option>
            ))}
            <option>{OTHER}</option>
          </select>
        </label>
        <label className={`${label} sm:col-span-2`}>
          CV / resume{" "}
          <span className="font-normal text-muted">
            (PDF or Word, up to {MAX_MB} MB)
          </span>
          <input
            name="attachment"
            type="file"
            required
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={checkFile}
            aria-describedby={fileError ? "cv-error" : undefined}
            className={`${field} cursor-pointer file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand/15 file:px-4 file:py-1.5 file:text-sm file:font-medium file:text-brand-soft`}
          />
          {fileError && (
            <span
              id="cv-error"
              role="alert"
              className="mt-2 block text-sm font-normal text-brand-soft"
            >
              {fileError}
            </span>
          )}
        </label>
        <label className={`${label} sm:col-span-2`}>
          Portfolio, GitHub or LinkedIn{" "}
          <span className="font-normal text-muted">(optional)</span>
          <input
            name="portfolio"
            type="url"
            placeholder="https://"
            inputMode="url"
            className={field}
          />
        </label>
        <label className={`${label} sm:col-span-2`}>
          Tell us a little about yourself
          <textarea
            name="message"
            required
            rows={5}
            placeholder="What you've worked on, what you want to learn, and when you can start."
            className={`${field} resize-y`}
          />
        </label>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand px-6 text-[15px] font-semibold text-[#12081a] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.18),0_8px_32px_-8px_rgb(168_112_184/0.9)] transition-[background-color,transform] duration-200 hover:bg-[#bb88cc] active:scale-[0.97] disabled:opacity-60 motion-reduce:active:scale-100 sm:w-auto"
        >
          {sending ? "Sending…" : "Send application"}
        </button>
        <p className="text-sm text-muted">
          Goes straight to our HR team at{" "}
          <a
            className="text-brand-soft underline underline-offset-4"
            href={`mailto:${careers.email}`}
          >
            {careers.email}
          </a>
        </p>
      </div>
    </form>
  );
}
