import type { ComponentProps } from "react";

type Variant = "primary" | "ghost";

const base =
  "inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full px-6 text-[15px] font-semibold leading-none transition-[background-color,box-shadow,border-color,transform] duration-200 ease-out-soft active:scale-[0.97] motion-reduce:active:scale-100";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-[#12081a] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.18),0_8px_32px_-8px_rgb(168_112_184/0.9)] hover:bg-brand-soft hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.22),0_10px_44px_-6px_rgb(168_112_184/1)]",
  ghost: "border border-line text-ink hover:border-[#4a3f55] hover:bg-white/[0.03]",
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  return <a className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.08em] text-muted ${className}`}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-brand shadow-[0_0_10px_var(--color-brand)]" />
      {children}
    </p>
  );
}

export function SectionHeading({
  label,
  title,
  intro,
  id,
}: {
  label: string;
  title: string;
  intro?: string;
  id: string;
}) {
  return (
    <div className="max-w-2xl">
      <p data-reveal className="text-xs font-medium uppercase tracking-[0.08em] text-brand-soft">
        {label}
      </p>
      <h2
        id={id}
        data-reveal
        style={{ "--d": "60ms" } as React.CSSProperties}
        className="mt-4 font-display text-[clamp(34px,4.6vw,52px)] font-semibold leading-[1.06] tracking-[-0.03em] text-balance"
      >
        {title}
      </h2>
      {intro && (
        <p
          data-reveal
          style={{ "--d": "120ms" } as React.CSSProperties}
          className="mt-5 text-lg leading-relaxed text-muted text-pretty"
        >
          {intro}
        </p>
      )}
    </div>
  );
}
