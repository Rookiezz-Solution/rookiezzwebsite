import { Fragment, type ComponentProps } from "react";

type Variant = "primary" | "ghost";

const base =
  "inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full px-6 text-[15px] font-medium leading-none transition-[background-color,border-color,color,transform] duration-200 ease-out-soft active:scale-[0.97] motion-reduce:active:scale-100";

// Clay-style: one solid pill for the main action, no glow. The secondary pill is a plain outline.
const variants: Record<Variant, string> = {
  primary: "bg-brand text-[#12081a] hover:bg-brand-soft in-data-[theme=light]:bg-[#1b1430] in-data-[theme=light]:text-white in-data-[theme=light]:hover:bg-[#3a2a55]",
  ghost: "border border-hair-strong text-ink hover:border-ink",
};

/** Button look for links that aren't plain <Button>s, such as client-side ones. */
export const buttonClass = (variant: Variant = "primary") => `${base} ${variants[variant]}`;

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  const { children, ...rest } = props;
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {typeof children === "string" ? <RollText>{children}</RollText> : children}
    </a>
  );
}

export function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Underlined text link with an arrow: the quiet "see more" action used across the site. */
export function TextLink({ children, className = "", ...props }: ComponentProps<"a">) {
  return (
    <a className={`ulink ${className}`} {...props}>
      <span>{children}</span>
      <Arrow />
    </a>
  );
}

/** Small plain label above a headline. */
export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-[15px] text-muted ${className}`}>{children}</p>;
}

/** A headline whose words rise in one after another as it scrolls into view. */
export function SplitWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w" style={{ "--i": i } as React.CSSProperties}>
            <span className="wi">{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

/** Splits a short heading into letters that drop in one by one (pair with data-letters on the parent). */
export function SplitLetters({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {Array.from(text).map((ch, i) =>
          ch === " " ? (
            " "
          ) : (
            <span key={i} className="l" style={{ "--i": i } as React.CSSProperties}>
              {ch}
            </span>
          ),
        )}
      </span>
    </>
  );
}

/** A label that rolls up on hover and is replaced by a copy rolling in from below (Clay and Instrument both do this). */
export function RollText({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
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
    <div className="max-w-3xl">
      <p data-reveal className="text-[15px] text-muted">
        {label}
      </p>
      <h2
        id={id}
        data-words
        className="mt-4 font-display text-[clamp(36px,4.8vw,64px)] font-medium leading-[1.02] tracking-[-0.035em] text-balance"
      >
        <SplitWords text={title} />
      </h2>
      {intro && (
        <p
          data-reveal
          style={{ "--d": "120ms" } as React.CSSProperties}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty"
        >
          {intro}
        </p>
      )}
    </div>
  );
}
