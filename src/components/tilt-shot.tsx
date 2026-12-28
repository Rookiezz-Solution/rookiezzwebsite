"use client";

import { useRef } from "react";

/**
 * A real screenshot in a slim browser frame. On a mouse or trackpad it tilts towards the pointer
 * and a soft light follows it. Touch and reduced-motion users get a still frame.
 */
export function TiltShot({
  src,
  alt,
  label,
  href,
  className = "",
  priority = false,
  small,
  whole = false,
}: {
  src: string;
  alt: string;
  label?: string;
  href?: string;
  className?: string;
  priority?: boolean;
  /** Optional 600px copy, picked by the browser for small cards. */
  small?: string;
  /** A 4:3 project mockup shown in full, instead of the top of a 16:10 site screenshot. */
  whole?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
    el.style.setProperty("--lx", `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--ly", `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  const frame = (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group/shot relative [perspective:1200px] ${className}`}
    >
      <div className="relative overflow-hidden rounded-2xl border border-hair-strong bg-card shadow-[0_30px_80px_-30px_rgb(84_22_181/0.55)] transition-transform duration-300 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] motion-reduce:transition-none">
        <div aria-hidden className="flex h-7 items-center gap-1.5 border-b border-hair bg-tint px-3">
          <span className="size-2 rounded-full bg-hair-strong" />
          <span className="size-2 rounded-full bg-hair-strong" />
          <span className="size-2 rounded-full bg-hair-strong" />
          {label && <span className="ml-3 truncate text-[11px] text-muted">{label}</span>}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          srcSet={small ? `${small} 600w, ${src} 1100w` : undefined}
          sizes={small ? "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" : undefined}
          alt={alt}
          width={1200}
          height={750}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={`block w-full object-cover ${whole ? "aspect-[4/3] object-center" : "aspect-[16/10] object-top"}`}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/shot:opacity-100 bg-[radial-gradient(40%_50%_at_var(--lx,50%)_var(--ly,50%),rgb(255_255_255/0.16),transparent_70%)]"
        />
      </div>
    </div>
  );

  if (!href) return frame;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block rounded-2xl">
      {frame}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
