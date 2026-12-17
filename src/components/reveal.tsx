"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Arms the [data-reveal] scroll animations once JS is running, then reveals each element as it enters view.
 * It re-scans on every page change and watches for content added later, because clicking a link swaps the
 * page without a reload: new sections would otherwise stay hidden until a refresh.
 */
export function RevealRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (!("IntersectionObserver" in window)) return;
    root.classList.add("reveal-armed");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px 10% 0px", threshold: 0 },
    );
    const scan = () =>
      document.querySelectorAll("[data-reveal]:not(.is-in), [data-words]:not(.is-in), [data-img]:not(.is-in), [data-letters]:not(.is-in)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);
  return null;
}
