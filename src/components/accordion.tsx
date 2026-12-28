/** Clay-style accordion: flat rows on hairlines, big type, a chevron that turns when open. */
export const glowItem = "acc-item group border-b border-hair first:border-t";
export const glowSummary =
  "flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-[clamp(20px,2vw,26px)] font-medium leading-snug tracking-[-0.02em] transition-colors hover:text-brand-soft [&::-webkit-details-marker]:hidden";

export function PlusMinus() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className="size-5 shrink-0 text-muted transition-transform duration-300 ease-out-soft group-open:rotate-180 motion-reduce:transition-none"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
