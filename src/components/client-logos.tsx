import { clients } from "@/content/site";
import { container } from "./blocks";
import { SectionHeading } from "./ui";
import "./client-logos.css";

/** About page: every client at once, on a still wall. The home page shows the same logos as a moving row. */
export function ClientLogos() {
  return (
    <section aria-labelledby="clients-title" className="pb-[clamp(56px,6.5vw,96px)]">
      <div className={container}>
        <SectionHeading id="clients-title" label="Our clients" title="Businesses that trust us with their work." />
        <ul className="cl-wall" data-reveal>
          {clients.map((c) => (
            <li key={c.name}>
              {c.logo ? (
                <span
                  role="img"
                  aria-label={c.name}
                  className={`client-logo ${c.tall ? "is-tall" : ""}`}
                  style={{ "--logo": `url(${c.logo})`, width: c.w } as React.CSSProperties}
                />
              ) : (
                c.name
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
