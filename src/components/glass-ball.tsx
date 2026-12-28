type Corner = "tl" | "tr" | "bl" | "br";

/**
 * A glossy ball half behind a corner of a glass panel: sharp outside it, a soft glow through it.
 * Browsers can blur what is behind a panel for real, but doing that on every frame makes scrolling lag. So the part
 * under the panel is cut away from the sharp ball, and drawn again inside the panel already blurred.
 * It goes straight inside the panel. `out` is how far it sticks out past the corner, sideways and up or down.
 * Only shown on the home page (home-glass.css).
 */
export function GlassBall({ size, corner, out, radius = 28, blue, wide }: { size: number; corner: Corner; out: [number, number]; radius?: number; blue?: boolean; wide?: boolean }) {
  const left = corner[1] === "l", low = corner[0] === "b";
  const x = (n: number) => (left ? size - n : n), y = (n: number) => (low ? size - n : n);
  const edge = size - out[0], top = out[1]; // the panel's corner, as if it were the top right one
  const cut = `M0 0H${size}V${size}H0ZM${x(-1)} ${y(top)}H${x(edge - radius)}A${radius} ${radius} 0 0 ${left === low ? 1 : 0} ${x(edge)} ${y(top + radius)}V${y(size + 1)}H${x(-1)}Z`;
  const place = { width: size, [left ? "left" : "right"]: -out[0], [low ? "bottom" : "top"]: -out[1], transformOrigin: `${x(edge)}px ${y(top)}px` };
  const kind = `gb${blue ? " is-blue" : ""}${wide ? " is-wide" : ""}`;
  return (
    <>
      <span aria-hidden className={kind} style={{ ...place, clipPath: `path(evenodd, "${cut}")` }} />
      <span aria-hidden className="gb-in">
        <span className={`${kind} is-soft`} style={place} />
      </span>
    </>
  );
}

/** A ball on its own, with nothing in front of it. `className` places it. */
export function LooseBall({ className, blue }: { className: string; blue?: boolean }) {
  return <span aria-hidden className={`gb is-loose ${className}${blue ? " is-blue" : ""}`} />;
}
