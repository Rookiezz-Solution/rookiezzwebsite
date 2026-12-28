"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import "./site-header.css";
import { ArrowButton } from "./story-parts";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // Tuck the menu away on the way down, bring it back on the way up. It stays through the hero, until the next section fills the screen.
      if (Math.abs(y - last) > 6) {
        const hero = document.querySelector("[data-keep-menu]")?.getBoundingClientRect().bottom ?? 0;
        setHidden(y > last && y > 160 && hero < window.innerHeight * 1.85);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      data-hidden={hidden && !open}
      className="site-header fixed inset-x-0 top-0 z-50"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <div className="sh-bar">
        <Link href="/" aria-label="Rookiezz Solutions, home" className="sh-logo">
          <Logo className="h-11 w-auto" />
        </Link>

        <nav aria-label="Main" className="sh-pill">
          <ul>
            {nav
              .filter((item) => item.href !== "/contact") // "Let's talk" goes there
              .map((item) => (
                <li key={item.href}>
                  <Link href={item.href} aria-current={pathname.startsWith(item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <div className="sh-side">
          <ThemeToggle className="sh-round" />
          <ArrowButton href="/contact" className="sh-talk">
            Let&rsquo;s talk
          </ArrowButton>
          <button
            type="button"
            className="sh-round sh-menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-transform duration-200 ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-transform duration-200 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="sh-panel">
        <nav aria-label="Mobile">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="sh-link"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ArrowButton href="/contact" onClick={() => setOpen(false)} className="mt-6">
            Let&rsquo;s talk
          </ArrowButton>
        </nav>
      </div>
    </header>
  );
}
