"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { whatsappLink } from "@/content/chatbot";
import { serviceList } from "@/content/pages";
import { contact, homeFooter, legal, tagline } from "@/content/site";
import type { LandingScene } from "./landing-scene";
import { Logo } from "./logo";
import { SplitWords } from "./ui";
import "./closing.css";

const tel = (p: string) => `tel:${p.replace(/\s/g, "")}`;
const isLight = () => document.documentElement.dataset.theme === "light";

const icons = {
  arrow: <path d="M6 18 18 6M8.5 6H18v9.5" strokeWidth="2.6" />,
  up: <path d="M12 19V5M6 11l6-6 6 6" strokeWidth="2.2" />,
  whatsapp: (
    <>
      <path d="M12 3.2a8.7 8.7 0 0 0-7.5 13.1L3.3 20.7l4.5-1.2A8.7 8.7 0 1 0 12 3.2Z" />
      <path d="M8.8 8.1c.5-.5 1-.3 1.2.2l.6 1.4c.1.3 0 .6-.6 1.2.7 1.4 1.7 2.3 3.1 3 .6-.7.9-.8 1.2-.7l1.4.7c.4.2.5.6.3 1.1-.5 1.2-1.7 1.5-2.9 1.1-2.6-.9-4.5-2.8-5.2-5.3-.3-1 .1-1.9.9-2.7Z" fill="currentColor" stroke="none" />
    </>
  ),
  phone: <path d="M6 3.5h3l1.6 4.2-2 1.5a12 12 0 0 0 6.2 6.2l1.5-2 4.2 1.6v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 5.7a2 2 0 0 1 2-2.2Z" />,
  Instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="16.6" cy="7.4" r=".8" fill="currentColor" />
    </>
  ),
  LinkedIn: <path d="M6.5 10v8M6.5 6.3v.1M10.8 18v-8M10.8 13.5c0-4.6 6.7-4.7 6.7 0V18" strokeWidth="2.3" />,
  Facebook: <path d="M14.8 4.5h-1.6c-1.9 0-2.9 1.2-2.9 3v12M7.5 11.5h6.6" strokeWidth="2.3" />,
};
export const Icon = ({ name }: { name: keyof typeof icons }) => (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {icons[name]}
  </svg>
);

/**
 * The end of the home page: the hero's rocket lands on the ice under northern lights, and its window lights up.
 * The scene runs on behind the home footer below. With reduced motion, or without WebGL, it is the same scene, still.
 */
export function Closing() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current!, stage = el.querySelector<HTMLElement>(".cl-scene")!, spot = el.querySelector<HTMLElement>(".cl-spot")!;
    const [sky, ship, snow] = Array.from(stage.querySelectorAll("canvas"));
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let scene: LandingScene | null = null;
    let raf = 0, last = 0, clock = 0, t = 0, asked = false, seen = false, landing = false, gone = false;
    el.classList.add("is-waiting"); // the rocket isn't there yet; it is still far below the screen now

    const frame = (now: number) => {
      raf = 0;
      if (!scene || !seen || gone) return;
      raf = requestAnimationFrame(frame);
      const step = (now - last) / 1000;
      // Once the rocket is down only the slow lights move, and 30 frames a second is plenty for them.
      if (step < (landing && t < 6.5 ? 0.005 : 0.03)) return;
      last = now;
      clock += Math.min(step, 0.1);
      if (landing) t += Math.min(step, 0.05);
      const on = scene.render(clock, t);
      stage.style.setProperty("--snow", on.snow.toFixed(3));
      stage.style.setProperty("--flame", on.flame.toFixed(3));
      stage.style.setProperty("--window", on.window.toFixed(3));
    };
    const kick = () => {
      if (!raf && seen && scene) raf = requestAnimationFrame(frame);
    };
    const size = () => {
      if (!scene) return;
      const css = getComputedStyle(stage), px = (name: string) => parseFloat(css.getPropertyValue(name));
      scene.resize({
        w: sky.clientWidth,
        skyH: sky.clientHeight,
        sceneH: stage.clientHeight,
        horizon: px("--horizon"),
        zoom: px("--zoom"),
        tall: px("--tall"),
        base: px("--base"),
        phone: px("--tall") < 300,
      });
      if (landing && t > 6) t = 6; // draw the standing rocket again at its new size
      kick();
    };
    const load = async () => {
      try {
        const { createLandingScene } = await import("./landing-scene");
        if (gone) return;
        scene = createLandingScene(sky, ship, snow, coarse, isLight());
        size();
        el.classList.add("is-live");
      } catch {
        el.classList.remove("is-waiting"); // no WebGL: the still scene, with the rocket already standing
      }
    };

    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || asked) return;
        asked = true;
        void load();
      },
      { rootMargin: "120% 0px" },
    );
    const onScreen = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      kick();
    });
    // It comes in once the place where it lands can be seen.
    const ground = new IntersectionObserver(([e]) => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) landing = true;
    });
    near.observe(el);
    onScreen.observe(stage);
    ground.observe(spot);
    const ro = new ResizeObserver(size);
    ro.observe(stage);
    const theme = new MutationObserver(() => {
      scene?.setTheme(isLight());
      if (landing && t > 6) t = 6;
      kick();
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      for (const o of [near, onScreen, ground, ro, theme]) o.disconnect();
      scene?.dispose();
    };
  }, []);

  return (
    <section ref={root} id="contact" aria-labelledby="contact-title" className="cl">
      <div aria-hidden className="cl-scene">
        <div className="cl-sky">
          <canvas />
        </div>
        <div className="cl-ice" />
        <div className="cl-lit" />
        <div className="cl-air">
          <canvas />
          <div className="cl-rocket" />
        </div>
        <i className="cl-bank" />
        <i className="cl-glow" />
        <i className="cl-window" />
        <canvas className="cl-snow" />
        <i className="cl-spot" />
      </div>
      <div className="cl-copy">
        <p className="cl-eye">Contact</p>
        <h2 id="contact-title" data-words>
          <SplitWords text="Let’s build something" /> <br />
          <SplitWords text="exceptional." />
          <Link href="/contact" className="cl-go" aria-hidden tabIndex={-1}>
            <Icon name="arrow" />
          </Link>
        </h2>
        <p data-reveal className="cl-lede">
          Tell us what you’re working on. We reply within one working day.
        </p>
        <div data-reveal className="cl-actions" style={{ "--d": "90ms" } as React.CSSProperties}>
          <Link href="/contact" className="is-main">
            Start a project
          </Link>
          <a href={whatsappLink("Hi Rookiezz, I'd like to talk about a project.")} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />
            WhatsApp us
          </a>
          <a href={tel(contact.phones[0])} aria-label={`Call ${contact.phones[0]}`}>
            <Icon name="phone" />
            {contact.phones[0]}
          </a>
        </div>
      </div>
    </section>
  );
}

/** The home page has its own footer, a panel standing on the ice; every other page keeps the shared one. */
export function FooterSwitch({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? <HomeFooter /> : children;
}

function HomeFooter() {
  const [street, city] = contact.address.split(/, (?=Chennai)/);
  const [days, hours] = contact.hours.split(/, /);
  // The first five services, without the notes in brackets.
  const services = serviceList.slice(0, 5).map((s) => ({ label: s.title.replace(/ \(.*\)/, ""), href: `/services/${s.slug}` }));
  const lists = [...homeFooter, { title: "Services", links: services }];
  return (
    <footer className="cl-foot">
      <div data-reveal className="cl-panel">
        <div className="cl-cols">
          <div className="cl-brand">
            <Logo className="" />
            <p>{tagline}</p>
            <a href={`mailto:${contact.emails[0]}`}>{contact.emails[0]}</a>
            {contact.phones.slice(0, 2).map((p) => (
              <a key={p} href={tel(p)}>
                {p}
              </a>
            ))}
          </div>
          {lists.map((l) => (
            <nav key={l.title} aria-label={l.title} className={l.title === "Services" ? "is-wide" : undefined}>
              <h3>{l.title}</h3>
              <ul>
                {l.links.map((it) => (
                  <li key={it.href}>
                    <Link href={it.href}>{it.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="cl-office">
            <h3>Chennai office</h3>
            <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer">
              {street}, <span>{city}</span>
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
            <p>
              {days}, <span>{hours}</span>
            </p>
            <a href={contact.directionsUrl} target="_blank" rel="noopener noreferrer" className="cl-way">
              Get directions
              <Icon name="arrow" />
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
          </div>
        </div>
        <div className="cl-end">
          <ul className="cl-social">
            {contact.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
                  <Icon name={s.label as "Instagram" | "LinkedIn" | "Facebook"} />
                </a>
              </li>
            ))}
          </ul>
          <p>© 2026 Rookiezz Solutions. MSME &amp; GST registered.</p>
          <ul className="cl-legal">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.short}</Link>
              </li>
            ))}
          </ul>
          <a href="#top" className="cl-up">
            Back to top
            <Icon name="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
