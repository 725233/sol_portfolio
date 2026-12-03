import { useEffect, useState } from "react";

/**
 * Green 14-segment LED characters, like an old digital display.
 * Unlit segments stay faintly visible behind the lit ones.
 */

type Seg = "a" | "b" | "c" | "d" | "e" | "f" | "g1" | "g2" | "h" | "i" | "j" | "k" | "l" | "m";

// Which segments light up for each character.
const FONT: Record<string, Seg[]> = {
  "0": ["a", "b", "c", "d", "e", "f", "j", "k"],
  "1": ["b", "c", "j"],
  "2": ["a", "b", "g1", "g2", "e", "d"],
  "3": ["a", "b", "c", "d", "g2"],
  "4": ["f", "g1", "g2", "b", "c"],
  "5": ["a", "f", "g1", "g2", "c", "d"],
  "6": ["a", "f", "e", "d", "c", "g1", "g2"],
  "7": ["a", "b", "c"],
  "8": ["a", "b", "c", "d", "e", "f", "g1", "g2"],
  "9": ["a", "b", "c", "d", "f", "g1", "g2"],
  A: ["a", "b", "c", "e", "f", "g1", "g2"],
  B: ["a", "b", "c", "d", "g2", "i", "l"],
  C: ["a", "d", "e", "f"],
  D: ["a", "b", "c", "d", "i", "l"],
  E: ["a", "d", "e", "f", "g1", "g2"],
  F: ["a", "e", "f", "g1"],
  G: ["a", "c", "d", "e", "f", "g2"],
  H: ["b", "c", "e", "f", "g1", "g2"],
  I: ["a", "d", "i", "l"],
  J: ["b", "c", "d", "e"],
  K: ["e", "f", "g1", "j", "m"],
  L: ["d", "e", "f"],
  M: ["b", "c", "e", "f", "h", "j"],
  N: ["b", "c", "e", "f", "h", "m"],
  O: ["a", "b", "c", "d", "e", "f"],
  P: ["a", "b", "e", "f", "g1", "g2"],
  Q: ["a", "b", "c", "d", "e", "f", "m"],
  R: ["a", "b", "e", "f", "g1", "g2", "m"],
  S: ["a", "f", "g1", "g2", "c", "d"],
  T: ["a", "i", "l"],
  U: ["b", "c", "d", "e", "f"],
  V: ["e", "f", "k", "j"],
  W: ["b", "c", "e", "f", "k", "m"],
  X: ["h", "j", "k", "m"],
  Y: ["h", "j", "l"],
  Z: ["a", "d", "j", "k"],
  "/": ["j", "k"],
  "-": ["g1", "g2"],
  " ": [],
};

// Segment shapes: a long hexagon from one point to another.
function hex(x1: number, y1: number, x2: number, y2: number, w: number) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const nx = -uy * (w / 2);
  const ny = ux * (w / 2);
  const tx = ux * (w / 2);
  const ty = uy * (w / 2);
  const p = [
    [x1, y1],
    [x1 + tx + nx, y1 + ty + ny],
    [x2 - tx + nx, y2 - ty + ny],
    [x2, y2],
    [x2 - tx - nx, y2 - ty - ny],
    [x1 + tx - nx, y1 + ty - ny],
  ];
  return p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
}

const L = 8, R = 52, C = 30, T = 6, M = 50, B = 94, W = 7, D = 4.6;
const SHAPES: Record<Seg, string> = {
  a: hex(L + 2, T, R - 2, T, W),
  d: hex(L + 2, B, R - 2, B, W),
  f: hex(L, T + 2, L, M - 2, W),
  e: hex(L, M + 2, L, B - 2, W),
  b: hex(R, T + 2, R, M - 2, W),
  c: hex(R, M + 2, R, B - 2, W),
  g1: hex(L + 2, M, C - 2, M, W),
  g2: hex(C + 2, M, R - 2, M, W),
  i: hex(C, T + 5, C, M - 5, W * 0.85),
  l: hex(C, M + 5, C, B - 5, W * 0.85),
  h: hex(L + 6, T + 7, C - 4, M - 7, D),
  j: hex(R - 6, T + 7, C + 4, M - 7, D),
  k: hex(C - 4, M + 7, L + 6, B - 7, D),
  m: hex(C + 4, M + 7, R - 6, B - 7, D),
};
const ALL = Object.keys(SHAPES) as Seg[];

function SegChar({ char }: { char: string }) {
  const lit = new Set(FONT[char] ?? []);
  return (
    <svg className="seg" viewBox="0 0 62 100" aria-hidden="true">
      <g transform="skewX(-7) translate(7 0)">
        {ALL.map((s) => (
          <polygon key={s} points={SHAPES[s]} className={lit.has(s) ? "on" : "off"} />
        ))}
        <circle cx="58" cy="95" r="3.2" className="off" />
      </g>
    </svg>
  );
}

/* ───────────── Scramble: cycles through characters, then settles ───────────── */

const NOISE = "BCDFGHJKLMNPQRSTVWXZ0123456789/-";
const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Cell({ char, delay, seed }: { char: string; delay: number; seed: number }) {
  const [shown, setShown] = useState(reduced ? char : " ");
  useEffect(() => {
    if (reduced) {
      setShown(char);
      return;
    }
    let steps = char === " " ? 1 : 4 + Math.floor(Math.random() * 6);
    let iv = 0;
    const start = window.setTimeout(() => {
      iv = window.setInterval(() => {
        steps -= 1;
        setShown(steps <= 0 ? char : NOISE[Math.floor(Math.random() * NOISE.length)]);
        if (steps <= 0) window.clearInterval(iv);
      }, 55);
    }, delay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(iv);
    };
  }, [char, delay, seed]);
  return <SegChar char={shown} />;
}

/** A run of LED characters, padded to a fixed length. Change `seed` to scramble again. */
export function SegText({
  text,
  length,
  delay = 0,
  seed = 0,
  className = "",
}: {
  text: string;
  length: number;
  delay?: number;
  seed?: number;
  className?: string;
}) {
  const chars = text.toUpperCase().padEnd(length, " ").slice(0, length).split("");
  return (
    <span className={`segs ${className}`} aria-hidden="true">
      {chars.map((c, i) => (
        <Cell key={i} char={c} delay={delay + i * 25} seed={seed} />
      ))}
    </span>
  );
}
