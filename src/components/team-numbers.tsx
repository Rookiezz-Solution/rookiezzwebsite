import { clients, stats, team } from "@/content/site";
import { GlassBall } from "./glass-ball";
import { ArrowButton } from "./story-parts";
import "./team-numbers.css";

/** The client logos: a row that drifts sideways forever: the list twice, the second copy hidden from screen readers. */
function Drift({ children }: { children: (copy: boolean) => React.ReactNode }) {
  return (
    <div className="tn-logos">
      <ul>
        {children(false)}
        {children(true)}
      </ul>
    </div>
  );
}

/** Home page, after "All under one roof": who we are, the numbers and client logos. */
export function TeamNumbers() {
  return (
    <section aria-labelledby="team-title" className="tn">
      <div className="tn-in">
        <p className="st-eye" data-reveal>
          {team.label}
        </p>
        <div className="tn-top">
          <h2 id="team-title" data-reveal>
            {team.title[0]} <span>{team.title[1]}</span>
          </h2>
          <div data-reveal>
            <p>{team.body}</p>
            <ArrowButton href={team.link.href}>{team.link.label}</ArrowButton>
          </div>
        </div>
        <dl className="tn-stats">
          {stats.map((s, i) => (
            <div key={s.label} data-reveal style={{ "--d": `${60 * i}ms` } as React.CSSProperties}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
              {i === stats.length - 1 && <GlassBall size={200} corner="tr" out={[48, 62]} wide />}
            </div>
          ))}
        </dl>
      </div>

      <div className="tn-clients">
        <GlassBall size={150} corner="bl" out={[42, 58]} blue />
        <p>Trusted by</p>
        <Drift>
          {(copy) =>
            clients.map((c) => (
              <li key={`${copy}-${c.name}`} aria-hidden={copy || undefined}>
                {c.logo ? (
                  <span role="img" aria-label={c.name} className={`client-logo ${c.tall ? "is-tall" : ""}`} style={{ "--logo": `url(${c.logo})`, width: c.w } as React.CSSProperties} />
                ) : (
                  c.name
                )}
              </li>
            ))
          }
        </Drift>
      </div>
    </section>
  );
}
