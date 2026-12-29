/** Smooth 0 to 1 ramp between two moments. */
export const ramp = (a: number, b: number, t: number) => {
  const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return x * x * x * (x * (6 * x - 15) + 10);
};

/** Fade an element, with an optional nudge. Fully faded elements can't be clicked, but keep keyboard focus. */
export const show = (n: HTMLElement, o: number, dy = 0) => {
  n.style.opacity = o.toFixed(3);
  n.style.translate = `0 ${dy.toFixed(1)}px`;
  n.style.visibility = o < 0.01 && !n.contains(document.activeElement) ? "hidden" : "visible";
};

/** A 3D scene that draws one moment of a story, t from 0 to 1. */
export type StoryScene = {
  resize: (w: number, h: number) => void;
  dispose: () => void;
};

/** Where the hero's gate card is on the screen, in pixels, and how it leans. The hero writes it, the next section reads it. */
export type Gate = { x: number; y: number; w: number; tilt: number };
export const heroGate: { now: Gate | null } = { now: null };

/** Drift the coloured ribbons behind a story as it plays. */
export const drift = (flow: HTMLElement, t: number) => {
  flow.style.transform = `translate3d(${(Math.sin(t * 5) * 60).toFixed(1)}px, ${(-t * 90).toFixed(1)}px, 0) rotate(${(t * 8).toFixed(2)}deg) scale(1.15)`;
};

/**
 * Plays a scroll story: a tall section whose stage sticks to the screen while the scroll moves t from 0 to 1.
 * The words are painted straight away; the 3D joins in when it has loaded (the section gets "is-live").
 * It draws only while something is moving. Without WebGL the section gets "is-still"; with reduced motion
 * nothing starts and the CSS shows the still version.
 */
export function startStory<S extends StoryScene>(opts: {
  root: HTMLElement;
  canvas: HTMLCanvasElement;
  /** The part that sticks to the screen, when it is more than the canvas's own box. */
  sticky?: HTMLElement;
  /** Loads the 3D code and builds the scene. `coarse` is true on touch screens, which get lighter settings. */
  load: (canvas: HTMLCanvasElement, coarse: boolean) => Promise<S>;
  /** Near the top of the page: hold the 3D back until the page has opened and is "idle", or for a few seconds, or the first scroll ("later"). */
  waitFor?: "idle" | "later";
  /** Pixels of scrolling, after the stage has stuck, during which it only makes its entrance. */
  lead?: () => number;
  /** Paint one moment. `enter` goes 0 to 1 over the lead. Return true to be painted again next frame. */
  paint: (t: number, w: number, h: number, scene: S | null, enter: number) => boolean | void;
}) {
  const { root, canvas, paint } = opts;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return { kick: () => {}, scene: () => null, stop: () => {} };

  const stage = canvas.parentElement!;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  let scene: S | null = null;
  let top = 0, span = 0, lead = 0, then = 0; // where the section is on the page; measured on resize, never while scrolling
  let raf = 0, near = false, gone = false, loading = false, settling = 0, t = NaN, w = 0, h = 0;

  const frame = () => {
    raf = 0;
    if (!near || gone) return;
    const y = window.scrollY - top, now = performance.now(), step = Math.min(60, now - then);
    then = now;
    // -1 to 0 over the lead, then 0 to 1 over the story.
    const goal = span > lead ? Math.min(1, Math.max(lead ? -1 : 0, y < lead ? y / lead - 1 : (y - lead) / (span - lead))) : 0;
    // Follow the scroll with a little glide, so a mouse wheel's steps don't show.
    t = Number.isNaN(t) || Math.abs(goal - t) < 0.0004 ? goal : t + (goal - t) * (1 - Math.exp(-step / 75));
    if (!root.classList.contains("is-still")) {
      if (paint(Math.max(0, t), w, h, scene, Math.min(1, t + 1))) settling = Math.max(settling, 1);
    }
    if (t !== goal || settling-- > 0) raf = requestAnimationFrame(frame);
  };
  const kick = () => {
    settling = 40; // long enough for a highlighted piece to finish glowing
    if (!raf && near) raf = requestAnimationFrame(frame);
  };
  const measure = () => {
    top = root.getBoundingClientRect().top + window.scrollY;
    span = root.offsetHeight - (opts.sticky ?? stage).offsetHeight;
    lead = Math.max(0, opts.lead?.() ?? 0);
  };
  const size = () => {
    measure();
    w = stage.clientWidth;
    h = stage.clientHeight;
    scene?.resize(w, h);
    kick();
  };

  const load = async () => {
    if (loading || gone) return;
    loading = true;
    try {
      const made = await opts.load(canvas, coarse);
      if (gone) return made.dispose();
      scene = made;
      size();
      requestAnimationFrame(() => root.classList.add("is-live"));
    } catch {
      root.classList.add("is-still"); // no WebGL: keep the picture, drop the long scroll
      root.querySelectorAll<HTMLElement>("[style]").forEach((n) => n.removeAttribute("style"));
    }
  };
  const idle = () => ("requestIdleCallback" in window ? window.requestIdleCallback(load, { timeout: 1500 }) : setTimeout(load, 300));
  let later = 0;
  const ready = () => {
    if (opts.waitFor === "later") {
      later = window.setTimeout(idle, 3000);
      for (const e of ["touchstart", "scroll"] as const) window.addEventListener(e, load, { once: true, passive: true });
    } else if (!opts.waitFor) void load();
    else if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
  };

  // Loads when the visitor is about a screen and a half away, and rests when the section is off screen.
  let asked = false;
  const io = new IntersectionObserver(
    ([e]) => {
      near = e.isIntersecting;
      if (near && !asked) {
        asked = true;
        ready();
      }
      kick();
    },
    { rootMargin: "150% 0px" },
  );
  io.observe(root);
  const ro = new ResizeObserver(size);
  ro.observe(stage);
  ro.observe(document.body); // something above may have changed height
  window.addEventListener("scroll", kick, { passive: true });

  return {
    kick,
    scene: () => scene,
    stop() {
      gone = true;
      clearTimeout(later);
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", kick);
      window.removeEventListener("load", idle);
      window.removeEventListener("touchstart", load);
      window.removeEventListener("scroll", load);
      scene?.dispose();
    },
  };
}

/**
 * Follows the scroll through a tall section whose stage sticks to the screen, and calls paint with 0 to 1.
 * Only while the media query matches; otherwise `rest` puts the section back to its plain layout.
 */
export function followScroll(opts: {
  root: HTMLElement;
  stage: HTMLElement;
  query: string;
  /** Runs on resize, before painting: read sizes here, never in paint. */
  measure?: () => void;
  paint: (t: number) => void;
  rest: () => void;
}) {
  const { root, stage, paint } = opts;
  const mq = window.matchMedia(opts.query);
  let top = 0, span = 0, raf = 0, near = false, then = 0, t = NaN;

  const frame = () => {
    raf = 0;
    const now = performance.now(), step = Math.min(60, now - then);
    then = now;
    const goal = span > 0 ? Math.min(1, Math.max(0, (window.scrollY - top) / span)) : 0;
    // A little glide, so a mouse wheel's steps don't show.
    t = Number.isNaN(t) || Math.abs(goal - t) < 0.0002 ? goal : t + (goal - t) * (1 - Math.exp(-step / 75));
    paint(t);
    if (t !== goal && near) raf = requestAnimationFrame(frame);
  };
  const kick = () => {
    if (!raf && near && mq.matches) raf = requestAnimationFrame(frame);
  };
  const measure = () => {
    if (mq.matches) {
      opts.measure?.();
      top = root.getBoundingClientRect().top + window.scrollY;
      span = root.offsetHeight - stage.offsetHeight;
      t = NaN;
      kick();
    } else {
      cancelAnimationFrame(raf);
      raf = 0;
      opts.rest();
    }
  };

  const io = new IntersectionObserver(
    ([e]) => {
      near = e.isIntersecting;
      kick();
    },
    { rootMargin: "50% 0px" },
  );
  io.observe(root);
  const ro = new ResizeObserver(measure);
  ro.observe(stage);
  ro.observe(document.body); // something above may have changed height
  mq.addEventListener("change", measure);
  window.addEventListener("scroll", kick, { passive: true });

  return {
    pinned: () => mq.matches,
    /** Where on the page the story is at moment t. */
    at: (moment: number) => top + moment * span,
    stop() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("scroll", kick);
    },
  };
}
