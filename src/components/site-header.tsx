"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <div
        className={`mx-auto flex h-16 max-w-[1180px] items-center justify-between rounded-2xl border px-4 transition-[background-color,border-color] duration-300 sm:px-5 ${
          scrolled || open
            ? "border-hair bg-bg/75 backdrop-blur-xl backdrop-saturate-150"
            : "border-hair bg-tint backdrop-blur-md"
        }`}
      >
        <Link href="/" aria-label="Rookiezz Solutions, home" className="-my-1">
          <Logo className="h-10 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-8 text-sm text-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                  className="transition-colors duration-150 hover:text-ink aria-[current=page]:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <span className="hidden md:block">
            <Button href="/contact" className="!min-h-10 !px-5 !text-sm">
              Let&rsquo;s talk
            </Button>
          </span>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-ink transition-transform duration-200 ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-ink transition-transform duration-200 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="glass mx-auto mt-2 max-w-[1180px] rounded-2xl md:hidden">
        <nav aria-label="Mobile" className="px-6 pb-6 pt-2">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-hair py-4 font-display text-2xl font-medium tracking-[-0.02em]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button href="/contact" onClick={() => setOpen(false)} className="mt-6 w-full">
            Let&rsquo;s talk
          </Button>
        </nav>
      </div>
    </header>
  );
}
