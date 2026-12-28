import { clients, stats, stripPhotos, team } from "@/content/site";
import { ArrowButton } from "./story-parts";
import "./team-numbers.css";

/** A row that drifts sideways forever: the list twice, the second copy hidden from screen readers. */
function Drift({ className, children }: { className: string; children: (copy: boolean) => React.ReactNode }) {
  return (
    <div className={`tn-drift ${className}`}>
      <ul>
        {children(false)}
        {children(true)}
      </ul>
    </div>
  );
}

/** Home page, after "All under one roof": who we are, the numbers, client logos and pictures of the work. */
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
            </div>
          ))}
        </dl>
      </div>

      <div className="tn-clients">
        <p>Trusted by</p>
        <Drift className="tn-logos">
          {(copy) =>
            clients.map((c) => (
              <li key={`${copy}-${c.name}`} aria-hidden={copy || undefined}>
                {c.logo ? (
                  <span role="img" aria-label={c.name} className="client-logo" style={{ "--logo": `url(${c.logo})`, width: c.w } as React.CSSProperties} />
                ) : (
                  c.name
                )}
              </li>
            ))
          }
        </Drift>
      </div>

      <Drift className="tn-work">
        {(copy) =>
          stripPhotos.map((p) => (
            <li key={`${copy}-${p.src}`} aria-hidden={copy || undefined}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={copy ? "" : p.alt} loading="lazy" />
              <span aria-hidden>{p.name}</span>
            </li>
          ))
        }
      </Drift>
    </section>
  );
}
