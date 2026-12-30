"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { appIcons, problems, type Problem } from "@/content/solutions";
import { EnquireButtons } from "./enquire";
import { LooseBall } from "./glass-ball";
import "./problem-solver.css";

/** Room to leave above an opened row, for the floating menu. */
const MENU = 110;

/**
 * "How we solve your business problems": a numbered list of problems. Opening one shows how we fix it,
 * which services do the work, and real work that proves it. One row is open at a time.
 */
export function ProblemSolver() {
  const [open, setOpen] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  const toggle = (i: number) => {
    setOpen(i === open ? -1 : i);
    if (i === open) return;
    // The open row above closes at the same time, which would pull this one up and off the screen.
    const above = open >= 0 && open < i ? (rows.current[open]?.querySelector(".pp-fold")?.clientHeight ?? 0) : 0;
    const top = (rows.current[i]?.getBoundingClientRect().top ?? MENU) - above;
    if (top >= MENU) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollBy({ top: top - MENU, behavior: still ? "instant" : "smooth" });
  };

  return (
    <section aria-labelledby="solve-title" className="pp">
      <LooseBall className="pp-ball" blue />
      <div className="pp-top">
        <div>
          <p className="st-eye" data-reveal>
            How we solve your business problems
          </p>
          <h2 id="solve-title" data-reveal>
            Tell us what&rsquo;s holding you back. <span>We&rsquo;ll show you the fix.</span>
          </h2>
        </div>
        <p data-reveal>Pick the problem that sounds most like your business.</p>
      </div>

      <ol className="pp-list">
        {problems.map((p, i) => {
          const on = i === open;
          return (
            <li
              key={p.id}
              ref={(el) => {
                rows.current[i] = el;
              }}
              data-open={on || undefined}
            >
              <h3>
                <button type="button" id={`problem-${p.id}`} aria-expanded={on} aria-controls={`fix-${p.id}`} onClick={() => toggle(i)}>
                  <span aria-hidden className="pp-no">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="pp-name">{p.problem}</span>
                  <span aria-hidden className="pp-sign" />
                </button>
              </h3>
              <div id={`fix-${p.id}`} role="region" aria-labelledby={`problem-${p.id}`} className="pp-fold" inert={!on}>
                <div>
                  <Fix p={p} />
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Fix({ p }: { p: Problem }) {
  // A number sits on the picture only when both are about the same client.
  const client = p.image?.caption?.split(",")[0];
  const onPicture = !!client && !!p.result?.label.includes(client);
  return (
    <div className="pp-fix">
      <div>
        <p className="pp-pain">{p.pain}</p>
        <ul className="pp-steps" aria-label="How we fix it">
          {p.fix.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <ul className="pp-services" aria-label="Services that do this">
          {p.services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`}>{s.label}</Link>
            </li>
          ))}
        </ul>
        {p.result && !onPicture && <Result r={p.result} />}
        <EnquireButtons label="Talk to us about this" message={`Hi Rookiezz, this sounds like my business: "${p.problem}". Can we talk?`} />
      </div>
      <Picture p={p}>{p.result && onPicture ? <Result r={p.result} /> : <p>{p.image?.caption}</p>}</Picture>
    </div>
  );
}

function Result({ r }: { r: NonNullable<Problem["result"]> }) {
  return (
    <p className="pp-result">
      <b>{r.value}</b> {r.href ? <Link href={r.href}>{r.label}</Link> : r.label}
    </p>
  );
}

function Picture({ p, children }: { p: Problem; children: React.ReactNode }) {
  if (p.image)
    return (
      <figure className={p.image.uncropped ? "pp-pic pp-uncropped" : "pp-pic"}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image.src} alt={p.image.alt} loading="lazy" decoding="async" className={p.image.url ? undefined : p.image.caption ? "pp-whole" : "pp-drawn"} />
        {p.image.caption && <figcaption>{children}</figcaption>}
      </figure>
    );
  if (p.mock === "apps")
    return (
      <figure className="pp-pic pp-apps">
        <ul>
          {appIcons.map((a) => (
            <li key={a.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.src} alt="" width={96} height={96} loading="lazy" />
              {a.name}
            </li>
          ))}
        </ul>
        <figcaption>Four of our apps, live on Google Play</figcaption>
      </figure>
    );
  return (
    <figure className="pp-pic pp-chat" aria-label="Example: a chatbot answering a customer">
      <p>Do you deliver to Navalur on Sunday?</p>
      <p>Yes! Sunday slots are 9 am to 1 pm. Shall I book one for you?</p>
      <p>11 am please</p>
      <p>Booked for 11 am Sunday. You&rsquo;ll get a WhatsApp reminder.</p>
      <figcaption>An example of the kind of assistant we build</figcaption>
    </figure>
  );
}
