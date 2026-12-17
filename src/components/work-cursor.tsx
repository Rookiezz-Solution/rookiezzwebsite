"use client";

import { useEffect } from "react";

/** Moves the "View case study" label of whichever .work-card is under the mouse to the cursor. */
export function WorkCursorRoot() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const card = (e.target as HTMLElement).closest?.<HTMLElement>(".work-card");
      const label = card?.querySelector<HTMLElement>(".work-cursor");
      if (!card || !label) return;
      const b = card.getBoundingClientRect();
      label.style.translate = `${e.clientX - b.left + 14}px ${e.clientY - b.top + 14}px`;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
