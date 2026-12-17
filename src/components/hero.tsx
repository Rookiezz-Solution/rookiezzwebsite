import { Fragment } from "react";
import { hero } from "@/content/site";
import { Pawn3D } from "./pawn-3d";
import { Button, TextLink } from "./ui";
import "./hero.css";

/**
 * Home hero, Clay-style: a big left-aligned headline whose words rise in one by one, then a calm row
 * with the one-line pitch and actions on the left and the 3D pawn standing free on the right.
 */
export function Hero() {
  let n = 0;
  return (
    <section id="top" className="hx-hero" aria-labelledby="hero-title">
      <div className="hx-wrap">
        <p data-reveal className="hx-eyebrow">
          {hero.eyebrow}
        </p>
        <h1 id="hero-title" data-words className="hx-title">
          {hero.title.map((line, li) => (
            <span key={line} className="hx-line">
              {line.split(" ").map((w, wi, arr) => (
                <Fragment key={wi}>
                  <span className="w" style={{ "--i": n++ } as React.CSSProperties}>
                    {w}
                  </span>
                  {wi < arr.length - 1 || li < hero.title.length - 1 ? " " : null}
                </Fragment>
              ))}
            </span>
          ))}
        </h1>

        <div className="hx-row">
          <div className="hx-copy">
            <p data-reveal style={{ "--d": "200ms" } as React.CSSProperties} className="hx-sub">
              {hero.sub}
            </p>
            <div data-reveal style={{ "--d": "280ms" } as React.CSSProperties} className="hx-cta">
              <Button href={hero.primary.href}>{hero.primary.label}</Button>
              <TextLink href={hero.secondary.href}>{hero.secondary.label}</TextLink>
            </div>
          </div>
          <div data-reveal style={{ "--d": "160ms" } as React.CSSProperties} className="hx-stage">
            <Pawn3D className="hx-pawn" />
            <p className="hx-drag" aria-hidden>
              Drag to spin
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
