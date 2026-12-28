import type { Metadata } from "next";
import { Kristi, Marcellus } from "next/font/google";
import { Faq, container } from "@/components/blocks";
import { PhotoStrip } from "@/components/motion-blocks";
import { ContactCta } from "@/components/sections";
import { Arrow, TextLink } from "@/components/ui";
import { WhyUs } from "@/components/why-us";
import { about, clients, googleReviews, stats, stripPhotos } from "@/content/site";
import "./about.css";

export const metadata: Metadata = {
  title: "About us",
  description: "Rookiezz Solutions is an MSME and GST registered IT company in Chennai building websites, apps and custom software since 2024.",
};

// This page has its own pair: a flared serif for headlines and a handwritten script for one accent phrase in each.
const serif = Marcellus({ variable: "--font-ab-serif", subsets: ["latin"], weight: "400" });
const script = Kristi({ variable: "--font-ab-script", subsets: ["latin"], weight: "400" });

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

type Person = (typeof about.leaders)[number];

/** A cut-out photo standing in its frame, or a marked outline until the real photo is added. */
function Portrait({ person, priority = false }: { person: Person; priority?: boolean }) {
  if (person.photo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img className="ab-person" src={person.photo} alt={`${person.name}, ${person.role}`} loading={priority ? "eager" : "lazy"} />
    );
  }
  return (
    <div className="ab-person ab-person-empty">
      <svg aria-hidden viewBox="0 0 400 440" preserveAspectRatio="xMidYMax meet">
        <path d="M200 28c42 0 70 32 70 80 0 38-15 71-36 88v26c0 13 8 20 22 25l66 22c44 15 66 46 66 92v79H12v-79c0-46 22-77 66-92l66-22c14-5 22-12 22-25v-26c-21-17-36-50-36-88 0-48 28-80 70-80Z" />
      </svg>
      <p>Photo coming soon</p>
    </div>
  );
}

const [ceo, ...team] = about.leaders;

// Three written reviews, led by the one that mentions Ram and the team by name.
const reviews = ["Kannan Casuba (KC)", "Prince C", "Ham Orge"].flatMap((n) => googleReviews.reviews.filter((r) => r.name === n));

export default function AboutPage() {
  return (
    <div className={`ab ${serif.variable} ${script.variable}`}>
      <section className="ab-hero" aria-labelledby="about-title">
        <div className={`${container} ab-hero-grid`}>
          <div className="ab-hero-copy">
            <h1 id="about-title" className="ab-h1">
              From college freelancers to your <em>technology partner</em>
            </h1>
            <p className="ab-lede">{about.intro}</p>
            <a href="/contact" className="ab-btn">
              Connect with us today
              <Arrow />
            </a>
          </div>
          <div className="ab-ceo">
            <span aria-hidden className="ab-shape ab-shape-back" />
            <span aria-hidden className="ab-shape ab-shape-hook" />
            <Portrait person={ceo} priority />
            <p className="ab-ceo-name">
              <strong>{ceo.name}</strong>
              {ceo.role}
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Rookiezz in numbers" className={`${container} ab-stats-wrap`}>
        <dl className="ab-stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="team-title" className="ab-team">
        <span aria-hidden className="ab-shape ab-shape-pill" />
        <div className={container}>
          <h2 id="team-title" data-reveal className="ab-h2 ab-center">
            The people who plan, design, build and <em>ship</em> your work
          </h2>
          <ul className="ab-team-grid">
            {team.map((p, i) => (
              <li key={p.name} data-reveal style={d(60 * (i % 3))}>
                <div className="ab-card">
                  <Portrait person={p} />
                  <span className="ab-tag">{p.tag}</span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="growth-title" className="ab-growth">
        <div className={`${container} ab-growth-in`}>
          <span aria-hidden className="ab-shape ab-shape-left" />
          <span aria-hidden className="ab-shape ab-shape-right" />
          <span aria-hidden className="ab-outline ab-outline-top">ignite</span>
          <span aria-hidden className="ab-outline ab-outline-side">growth</span>
          <div data-reveal className="ab-panel">
            <div>
              <h2 id="growth-title" className="ab-h2">
                Ignite the <em>Growth</em>
              </h2>
              {about.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/pawn-dark.webp" alt="" loading="lazy" width={1118} height={858} />
          </div>
        </div>
        <div className={container}>
          <h2 className="ab-clients-title">Trusted by teams including</h2>
          <ul className="ab-clients">
            {clients.map((c) => (
              <li key={c.name} className="client-cell">
                {c.logo ? (
                  <span
                    role="img"
                    aria-label={c.name}
                    className="client-logo"
                    style={{ "--logo": `url(${c.logo})`, width: Math.round((c.w ?? 100) * 0.85) } as React.CSSProperties}
                  />
                ) : (
                  c.name
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="ab-strip">
          <PhotoStrip photos={stripPhotos} />
        </div>
      </section>

      <section aria-labelledby="story-title" className="ab-story">
        <div className={container}>
          <h2 id="story-title" data-reveal className="ab-h2 ab-center">
            How we got <em>here</em>
          </h2>
          <ol>
            {about.timeline.map((t, i) => (
              <li key={t.title} data-reveal style={d(60 * i)}>
                <p className="ab-date">{t.date}</p>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="hear-title" className="ab-hear">
        <div className={container}>
          <h2 id="hear-title" data-reveal className="ab-h2 ab-center">
            Hear from the <em>businesses</em> we&rsquo;ve worked with
          </h2>
          <ul>
            {reviews.map((r, i) => (
              <li key={r.name} data-reveal style={d(60 * i)}>
                <figure>
                  <blockquote>{r.text}</blockquote>
                  <figcaption>
                    <strong>{r.name}</strong>
                    {r.stars} out of 5 on Google
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="ab-center ab-hear-more">
            <TextLink href="/testimonials">Read all our reviews</TextLink>
          </p>
        </div>
      </section>

      <WhyUs />
      <Faq />
      <ContactCta />
    </div>
  );
}
