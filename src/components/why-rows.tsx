"use client";

import { whyUs } from "@/content/site";
import { PlusMinus, glowItem, glowSummary } from "./accordion";
import "./why-rows.css";

/** "Why Rookiezz" rows. One is open at a time: a mouse opens a row by passing over it, a keyboard by reaching it, a finger by tapping. */
export function WhyRows() {
  return (
    <div data-reveal>
      {whyUs.map((w, i) => (
        <details
          key={w.title}
          name="why"
          open={i === 0}
          className={`${glowItem} why-row`}
          onPointerMove={(e) => {
            // Only when the mouse itself moves, not when a row slides or scrolls under it.
            if (e.pointerType === "mouse" && (e.movementX || e.movementY) && !e.currentTarget.open) e.currentTarget.open = true;
          }}
        >
          <summary
            className={glowSummary}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) e.currentTarget.parentElement!.setAttribute("open", "");
            }}
            onClick={(e) => {
              // The mouse has already opened it, so a click shouldn't shut it again.
              if ((e.nativeEvent as PointerEvent).pointerType === "mouse") e.preventDefault();
            }}
          >
            {w.title}
            <PlusMinus />
          </summary>
          <p className="max-w-xl pb-7 text-lg leading-relaxed text-muted">{w.body}</p>
        </details>
      ))}
    </div>
  );
}
