import { useEffect, useState } from "react";
import { site } from "../data";
import { asset } from "./paths";

/* ───────────── Split-flap letters ───────────── */

// No vowels, so the letters flipping past never spell real words.
const CHARS = "BCDFGHJKLMNPQRSTVWXZ0123456789#/-";
const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One flap. When its letter changes it flips through a few random letters first. */
function Flap({ char, delay, seed = 0 }: { char: string; delay: number; seed?: number }) {
  const [shown, setShown] = useState(reduced ? char : " ");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduced) {
      setShown(char);
      return;
    }
    let steps = char === " " ? 2 : 5 + Math.floor(Math.random() * 7);
    let iv = 0;
    const start = window.setTimeout(() => {
      iv = window.setInterval(() => {
        steps -= 1;
        setShown(steps <= 0 ? char : CHARS[Math.floor(Math.random() * CHARS.length)]);
        setTick((t) => t + 1);
        if (steps <= 0) window.clearInterval(iv);
      }, 60);
    }, delay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(iv);
    };
  }, [char, delay, seed]);

  return (
    <span className="flap">
      <span key={tick} className="flap-char">
        {shown}
      </span>
    </span>
  );
}

/** A run of flaps, padded to a fixed length so columns line up. */
export function FlapText({
  text,
  length,
  delay = 0,
  className = "",
  seed = 0,
}: {
  text: string;
  length?: number;
  delay?: number;
  className?: string;
  /** Change this number to make the letters flip again. */
  seed?: number;
}) {
  const chars = (length ? text.toUpperCase().padEnd(length, " ").slice(0, length) : text.toUpperCase()).split("");
  return (
    <span className={`flaps ${className}`} aria-hidden="true">
      {chars.map((c, i) => (
        <Flap key={i} char={c} delay={delay + i * 22} seed={seed} />
      ))}
    </span>
  );
}

/* ───────────── Home intro ───────────── */

/** Each word gets its own run of tiles, so there are never empty tiles. */
function FlapWords({ text, className, delay }: { text: string; className: string; delay: number }) {
  return (
    <span className="flap-words">
      {text.split(" ").map((w, i) => (
        <FlapText key={i} text={w} className={className} delay={delay + i * 120} />
      ))}
    </span>
  );
}

/** "Hi, I'm Sol Andrew" and, on one centred line, "I'm a/an <role>" with the role flipping. */
function Intro() {
  const [n, setN] = useState(0);
  const [first, setFirst] = useState(true);
  useEffect(() => {
    const iv = window.setInterval(() => {
      setFirst(false);
      setN((x) => (x + 1) % site.roles.length);
    }, reduced ? 4500 : 3200);
    return () => window.clearInterval(iv);
  }, []);
  const role = site.roles[n];
  const d = (ms: number) => (first ? ms : 0);
  const all = site.roles.map((r) => r.lines.join(" ").toLowerCase()).join(", ");

  return (
    <h1 id="hero-name" tabIndex={-1} className="intro">
      <span className="sr-only">
        Hi, I’m {site.greetingName}. I work in {all}.
      </span>
      <span className="intro-hi" aria-hidden="true">
        Hi, I’m
      </span>
      <span className="sign-name" aria-hidden="true">
        {site.greetingName.split("").map((ch, i) =>
          ch === " " ? (
            <span key={i} className="sign-space" />
          ) : (
            <span key={i} className="sign-letter" style={{ ["--i" as string]: i }}>
              {ch}
            </span>
          ),
        )}
      </span>
      <span className="intro-line" aria-hidden="true">
        <span className="intro-im">I’m</span>
        <FlapText text={role.article} className="article-flaps" delay={d(500)} />
        <FlapWords text={role.lines.join(" ")} className="role-flaps" delay={d(650)} />
      </span>
    </h1>
  );
}

export function IntroHero() {
  return (
    <section id="top" className="dep-hero intro-hero" aria-labelledby="hero-name">
      <img className="hero-figure" src={asset(site.heroFigure)} alt="" width={343} height={972} decoding="async" />
      <div className="wrap hero-center">
        <Intro />
        <p className="hero-intro">{site.intro}</p>
      </div>
    </section>
  );
}
