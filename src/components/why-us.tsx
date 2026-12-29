"use client";

import { useState } from "react";
import { whyUs } from "@/content/site";
import { GlassBall } from "./glass-ball";
import { drawings } from "./why-drawings";
import "./why-us.css";

/**
 * Why Rookiezz: numbered rows beside a drawing that changes with the open row. One row is open at a time:
 * a mouse opens it by passing over it, a keyboard by reaching it, a finger by tapping.
 */
export function WhyUs() {
  const [on, setOn] = useState(0);

  return (
    <section aria-labelledby="why-title" className="wy">
      <p className="wy-eye">Why Rookiezz</p>
      <h2 id="why-title">
        The people who plan it <span>are the people who build it.</span>
      </h2>
      <div className="wy-grid">
        <div aria-hidden className="wy-card">
          <svg width="0" height="0">
            <filter id="why-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feDropShadow dx="0" dy="0" stdDeviation="12" floodColor="#e7c8ff" floodOpacity="0.75" />
            </filter>
          </svg>
          {drawings.map((d, i) => (
            <svg key={i} viewBox="0 0 520 400" className={i === on ? "is-on" : undefined}>
              {d}
            </svg>
          ))}
        </div>
        <div className="wy-list">
          <GlassBall size={290} corner="tr" out={[40, 112]} wide />
          {whyUs.map((w, i) => (
            <details
              key={w.title}
              name="why"
              open={i === 0}
              className="why-row"
              onToggle={(e) => {
                if (e.currentTarget.open) setOn(i);
              }}
              onPointerMove={(e) => {
                // Only when the mouse itself moves, not when a row slides or scrolls under it.
                if (e.pointerType === "mouse" && (e.movementX || e.movementY) && !e.currentTarget.open) e.currentTarget.open = true;
              }}
            >
              <summary
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) e.currentTarget.parentElement!.setAttribute("open", "");
                }}
                onClick={(e) => {
                  // The mouse has already opened it, so a click shouldn't shut it again.
                  if ((e.nativeEvent as PointerEvent).pointerType === "mouse") e.preventDefault();
                }}
              >
                <i aria-hidden>0{i + 1}</i>
                <span>{w.title}</span>
                <b aria-hidden />
              </summary>
              <p>{w.body}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
