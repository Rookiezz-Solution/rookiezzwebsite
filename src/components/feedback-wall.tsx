/* eslint-disable @next/next/no-img-element -- static export, the pictures are already sized */
import { googleReviews, testimonials } from "@/content/site";
import { GoogleG, Stars } from "./google-reviews";
import "./feedback-wall.css";

/** Google reviews shown in the wall, by name. The Google reviews section below leaves these out. */
export const wallReviews = ["Joseph Stalin", "Hari Prasad Ketha", "Ham Orge"];

const client = (name: string) => testimonials.find((t) => t.name === name)!;
const review = (name: string) => googleReviews.reviews.find((r) => r.name === name)!;
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

function Name({ name, role }: { name: string; role: string }) {
  return (
    <figcaption className="fw-name">
      {name}
      <small>{role}</small>
    </figcaption>
  );
}

/** Real Google reviews carry their stars and a link; clients who wrote to us directly gave no rating, so they show none. */
function Rating({ name }: { name: string }) {
  const { stars, url } = review(name);
  return (
    <a className="fw-stars" href={url} target="_blank" rel="noopener">
      <Stars value={stars} size={19} />
      <GoogleG className="size-4" />
      <span className="sr-only"> {name}&rsquo;s review on Google (opens in a new tab)</span>
    </a>
  );
}

/** Home page client feedback: a wall of glass cards in mixed sizes; on a phone, a row to swipe. */
export function FeedbackWall() {
  const [nwwa, k2v, kavin, uolo, nadar, blessings] = ["NWWA Team", "Bala", "Kavin Movers", "Prashant", "Kamal", "Praveena"].map(client);
  const [before, result, ...rest] = kavin.quote.split(/(?<=\.) /);
  const slimora = "Their team delivered excellent service with great professionalism and attention to detail.";

  return (
    <section id="clients" aria-labelledby="clients-title" className="fw">
      <div className="fw-head" data-reveal>
        <p>Client feedback</p>
        <h2 id="clients-title">
          In our clients&rsquo; <span>own words.</span>
        </h2>
      </div>
      <span aria-hidden className="fw-orb" />
      <span aria-hidden className="fw-orb is-blue" />

      <div className="fw-wall">
        <div className="fw-left">
          <div className="fw-stack">
            <figure className="fw-card fw-side" data-reveal>
              <span aria-hidden className="fw-mark">&ldquo;</span>
              <blockquote>{blessings.quote}</blockquote>
              <Name {...blessings} />
              <span aria-hidden className="fw-face">P</span>
            </figure>
            <figure className="fw-card fw-corner" data-reveal style={d(60)}>
              <blockquote>{nadar.quote}</blockquote>
              <Name {...nadar} />
              <span aria-hidden className="fw-face">K</span>
            </figure>
          </div>
          <figure className="fw-card fw-tall" data-reveal style={d(80)}>
            <span aria-hidden className="fw-face">K</span>
            <blockquote>
              {before} <strong>{result}</strong> {rest.join(" ")}
            </blockquote>
            <Name {...kavin} />
            <span aria-hidden className="fw-mark">&rdquo;</span>
          </figure>
          <figure className="fw-card fw-speech" data-reveal style={d(120)}>
            <blockquote>{nwwa.quote}</blockquote>
            <Name {...nwwa} />
            <span aria-hidden className="fw-bubbles">
              <i />
              <span className="fw-face">
                <img src="/clients/logos/nwwa.png" alt="" loading="lazy" />
              </span>
              <i />
            </span>
          </figure>
        </div>

        <div className="fw-col">
          <figure className="fw-card fw-photo" data-reveal style={d(120)}>
            <img src="/work/k2v-mockup.jpg" alt="The K2V online store on a computer, tablet and phone" loading="lazy" />
            <blockquote>{k2v.quote}</blockquote>
            <Name {...k2v} />
          </figure>
          <figure className="fw-card fw-mid" data-reveal style={d(160)}>
            <Rating name="Ham Orge" />
            <blockquote>{review("Ham Orge").text}</blockquote>
            <Name name="Ham Orge" role="Google review" />
          </figure>
        </div>

        <div className="fw-col is-low">
          <figure className="fw-card fw-mid is-topped" data-reveal style={d(180)}>
            <span aria-hidden className="fw-face">J</span>
            <Rating name="Joseph Stalin" />
            <blockquote>{review("Joseph Stalin").text}</blockquote>
            <Name name="Joseph Stalin" role="Google review" />
          </figure>
          <figure className="fw-card fw-photo" data-reveal style={d(220)}>
            <img src="/work/slimora-sm.webp" alt="The Slimora Wellness website" loading="lazy" />
            <Rating name="Hari Prasad Ketha" />
            <blockquote>{slimora}</blockquote>
            <Name name="Hari Prasad Ketha" role="Director, Slimora Wellness" />
          </figure>
          <figure className="fw-card fw-split" data-reveal style={d(260)}>
            <blockquote>{uolo.quote}</blockquote>
            <div>
              <span aria-hidden className="fw-face is-picture">
                <img src="/apps/uolo-user.webp" alt="" loading="lazy" />
              </span>
              <Name {...uolo} />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
