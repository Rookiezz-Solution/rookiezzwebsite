import Link from "next/link";
import "./story.css";

/** Flowing ribbons of colour with a little film grain, behind every Dexiko-style section. */
export function Flow() {
  return (
    <>
      <div aria-hidden className="st-flow">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div aria-hidden className="st-grain" />
    </>
  );
}

/** White pill button with a round arrow. */
export function ArrowButton({ href, children, className = "", onClick }: { href: string; children: React.ReactNode; className?: string; onClick?: () => void }) {
  return (
    <Link href={href} onClick={onClick} className={`st-btn ${className}`}>
      {children}
      <span aria-hidden>
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 16 16 4M6 4h10v10" />
        </svg>
      </span>
    </Link>
  );
}
