"use client";

import { useEffect, useRef, useState } from "react";
import { websites } from "@/content/site";
import { siteThumb } from "@/content/solutions";
import { Button } from "./ui";

const GAP = 340; // depth between cards, in px
const DEPTH = websites.length * GAP + 600;

/**
 * "Card tunnel": the websites we built line the walls of a tunnel, and scrolling flies you through it.
 * Every card is a real link in normal reading order. Focusing a card with the keyboard scrolls it into view.
 * With reduced motion it becomes a plain grid.
 */
export function CardTunnel() {
  const section = useRef<HTMLElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (still) return;
    const root = section.current,
      w = world.current;
    if (!root || !w) return;
    const cards = Array.from(w.querySelectorAll<HTMLElement>("[data-z]"));
    const end = root.querySelector<HTMLElement>("[data-end]");
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const span = root.offsetHeight - vh;
      const p = Math.min(
        1,
        Math.max(0, -root.getBoundingClientRect().top / span),
      );
      const cam = p * DEPTH;
      const narrow = window.innerWidth < 760;
      // Phones show fewer cards at once so they never stack on top of each other.
      const reach = narrow ? 1700 : 3200;
      w.style.transform = `translateZ(${cam.toFixed(1)}px)`;
      for (const c of cards) {
        const dist = Number(c.dataset.z) + cam; // 0 = at the camera, negative = ahead
        const fadeIn = Math.min(
          1,
          Math.max(0, (dist + reach) / (reach * 0.55)),
        );
        const fadeOut = Math.min(
          1,
          Math.max(0, (narrow ? 120 : 220) - dist) / 260,
        );
        const o = fadeIn * fadeOut;
        c.style.opacity = o.toFixed(3);
        c.style.visibility = o < 0.02 ? "hidden" : "visible";
      }
      if (end) {
        const o = Math.min(1, Math.max(0, (p - 0.82) / 0.12));
        end.style.opacity = o.toFixed(3);
        end.style.translate = `0 ${((1 - o) * 24).toFixed(1)}px`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [still]);

  // Keyboard users: bring the focused card up close.
  const focusCard = (z: number) => {
    const root = section.current;
    if (!root || still) return;
    const span = root.offsetHeight - window.innerHeight;
    const p = Math.min(1, (-z - 500) / DEPTH);
    window.scrollTo({
      top: root.offsetTop + p * span,
      behavior: "instant" as ScrollBehavior,
    });
  };

  if (still) {
    return (
      <section aria-labelledby="tunnel-title" className="py-[clamp(56px,6.5vw,96px)]">
        <div className="mx-auto max-w-[1280px] px-6">
          <TunnelHeading />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {websites.map((s) => (
              <li key={s.name}>
                <SiteCard site={s} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={section}
      aria-labelledby="tunnel-title"
      className="relative h-[var(--tunnel)] max-sm:h-[440vh]"
      // About 4 to 5 screens of scrolling for all the cards (it was 13, which felt like empty space).
      style={{ "--tunnel": `${Math.round(DEPTH / 16 + 100)}vh` } as React.CSSProperties}
    >
      <div className="sticky top-0 h-dvh overflow-hidden [perspective:900px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_40%_at_50%_50%,rgb(127_58_161/0.22),transparent_70%)]"
        />
        <div className="absolute inset-x-0 top-[14vh] z-10 px-6 text-center">
          <TunnelHeading center />
        </div>
        <div
          ref={world}
          className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]"
        >
          <ul className="[transform-style:preserve-3d]">
            {websites.map((s, i) => {
              const side = i % 2 === 0 ? -1 : 1;
              const z = -(i * GAP + 500);
              const y = [-150, 90, -30, 170][i % 4];
              return (
                <li
                  key={s.name}
                  data-z={z}
                  className="absolute left-0 top-0 w-[min(300px,62vw)] [--x:min(36vw,500px)] max-sm:[--x:28vw]"
                  style={{
                    transform: `translate(-50%, -50%) translate3d(calc(var(--x) * ${side}), ${y}px, ${z}px) rotateY(${side * -28}deg)`,
                    opacity: 0,
                  }}
                >
                  <SiteCard site={s} onFocus={() => focusCard(z)} />
                </li>
              );
            })}
          </ul>
        </div>
        <div
          data-end
          className="absolute inset-x-0 bottom-[12vh] z-10 flex justify-center opacity-0"
        >
          <Button href="/work" variant="ghost">
            See all our work
          </Button>
        </div>
      </div>
    </section>
  );
}

function TunnelHeading({ center = false }: { center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-xl" : "max-w-2xl"}>
      <p className="text-sm font-medium text-brand-soft">
        Websites we&rsquo;ve launched
      </p>
      <h2
        id="tunnel-title"
        className="mt-3 font-display text-[clamp(32px,4.4vw,54px)] font-medium leading-[1.05] tracking-[-0.03em] text-balance"
      >
        50+ websites launched. Scroll through a few.
      </h2>
    </div>
  );
}

function SiteCard({
  site,
  onFocus,
}: {
  site: (typeof websites)[number];
  onFocus?: () => void;
}) {
  return (
    <a
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      onFocus={onFocus}
      className="site-card group block border border-hair bg-card shadow-[0_24px_60px_-28px_rgb(0_0_0/0.6)] overflow-hidden rounded-3xl transition-[border-color] duration-200 hover:border-brand-soft/50"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={siteThumb(site.name)}
        alt=""
        width={1200}
        height={750}
        loading="lazy"
        className="aspect-[16/9] w-full border-b border-hair object-cover object-top"
      />
      <span className="block p-5">
        <span className="text-[13px] text-brand-soft">{site.sector}</span>
        <span className="mt-3 block font-display text-xl font-medium tracking-[-0.02em] text-ink">
          {site.name}
        </span>
        <span className="mt-2 block text-sm leading-relaxed text-muted">
          {site.body}
        </span>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-ink">
          Visit site<span className="sr-only"> (opens in a new tab)</span>
          <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            <path
              d="M5 11 11 5M6 5h5v5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
        </span>
      </span>
    </a>
  );
}
