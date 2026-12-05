"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

/** Runs in <head> before the page paints, so there is no flash of the wrong theme. */
export const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="dark"){t="light"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}})()`;

const current = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

// Read the theme straight from <html data-theme>, and re-render whenever it changes.
const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
};

/**
 * Sun/moon button. The site opens in the light theme (owner decision, 5 Dec 2026)
 * until the visitor picks one, then remembers their pick on this device.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore<Theme | null>(subscribe, current, () => null);

  const toggle = () => {
    const next: Theme = current() === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "light" ? "Switch to dark theme" : theme === "dark" ? "Switch to light theme" : "Switch colour theme"}
      className={`grid size-10 place-items-center rounded-full border border-hair text-ink transition-colors duration-200 hover:bg-tint-strong ${className}`}
    >
      {/* Moon shows in dark mode, sun in light mode. */}
      <svg aria-hidden viewBox="0 0 24 24" className="theme-moon size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
      <svg aria-hidden viewBox="0 0 24 24" className="theme-sun size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
