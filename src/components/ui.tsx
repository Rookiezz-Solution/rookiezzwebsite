import type { ComponentProps } from "react";

type Variant = "primary" | "ghost";

const base =
  "inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full px-6 text-[15px] font-medium leading-none transition-[background-color,box-shadow,border-color,transform] duration-200 ease-out-soft active:scale-[0.97] motion-reduce:active:scale-100";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-[#12081a] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.18),0_8px_32px_-8px_rgb(168_112_184/0.9)] hover:bg-[#bb88cc] hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.22),0_10px_44px_-6px_rgb(168_112_184/1)]",
  ghost: "glass text-ink hover:border-hair-strong hover:bg-tint-strong",
};

/** Button look for links that aren't plain <Button>s, such as client-side ones. */
export const buttonClass = (variant: Variant = "primary") => `${base} ${variants[variant]}`;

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
      className={`inline-flex items-center gap-2.5 glass rounded-full px-4 py-1.5 text-[13px] text-muted ${className}`}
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
      <p data-reveal className="text-sm font-medium text-brand-soft">
        {label}
      </p>
      <h2
        id={id}
        data-reveal
        style={{ "--d": "60ms" } as React.CSSProperties}
        className="mt-4 font-display text-[clamp(34px,4.6vw,56px)] font-medium leading-[1.05] tracking-[-0.03em] text-balance"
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
