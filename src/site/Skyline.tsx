import { useEffect, useMemo, useRef, useState } from "react";
import { education, experience } from "../data";

/**
 * Dubai at night in glowing lines. Window lights switch on as you scroll.
 * Three landmarks carry Sol's path: degree, Besomi (now), and what's next.
 */

const W = 800;
const H = 440;
const GROUND = 340;

// Plain towers: x, width, height (from the ground).
const TOWERS: [number, number, number][] = [
  [20, 46, 120], [70, 34, 170], [108, 52, 140], [196, 40, 190], [240, 30, 130],
  [276, 44, 210], [452, 42, 200], [498, 36, 150], [538, 48, 230], [590, 30, 120],
  [730, 40, 150], [774, 26, 100],
];

// Seeded random so the windows are the same on every visit.
function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const job = experience[0];
const school = education[0];
const STOPS = [
  {
    id: "degree",
    x: 298,
    y: GROUND - 222,
    when: "Degree",
    title: school.qualification.replace("Bachelor of Science in", "BSc"),
    where: "Bath Spa University, Ras Al Khaimah",
  },
  {
    id: "now",
    x: 400,
    y: 40,
    when: `${job.dates.split(/\s[–-]\s/)[0]} to now`,
    title: "IT, E-Commerce & Support",
    where: "Besomi Electronics, Dubai",
  },
  {
    id: "next",
    x: 668,
    y: GROUND - 168,
    when: "Next",
    title: "AI and automation",
    where: "Learning by building",
  },
];

export default function Skyline() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("now");

  // How far the skyline has scrolled through the screen, 0 to 1.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setProgress(1);
      return;
    }
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const p = (innerHeight - r.top) / (innerHeight * 0.75 + r.height * 0.4);
        setProgress(Math.max(0, Math.min(1, p)));
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  // Windows for every tower, each with the scroll point it lights up at.
  const windows = useMemo(() => {
    const r = rand(7);
    const list: { x: number; y: number; at: number; gold: boolean }[] = [];
    for (const [x, w, h] of TOWERS) {
      for (let wy = GROUND - h + 12; wy < GROUND - 8; wy += 11) {
        for (let wx = x + 6; wx < x + w - 6; wx += 9) {
          if (r() < 0.55) list.push({ x: wx, y: wy, at: r(), gold: r() < 0.75 });
        }
      }
    }
    // Burj Khalifa windows climb with the scroll.
    for (let wy = GROUND - 8; wy > 90; wy -= 9) {
      const half = 16 * ((wy - 60) / (GROUND - 60)) + 3;
      for (let wx = 400 - half + 3; wx < 400 + half - 3; wx += 7) {
        if (r() < 0.6) list.push({ x: wx, y: wy, at: (GROUND - wy) / (GROUND - 90), gold: true });
      }
    }
    return list;
  }, []);

  const stop = STOPS.find((s) => s.id === active)!;

  return (
    <div ref={ref} className="skyline" style={{ ["--p" as string]: progress }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="sky-svg" aria-hidden="true">
        <defs>
          <linearGradient id="sky-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5de0e6" stopOpacity="0.18" />
            <stop offset="1" stopColor="#5de0e6" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="sky-moon">
            <stop offset="0" stopColor="#fff6e0" />
            <stop offset="1" stopColor="#ffb547" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* moon and stars */}
        <circle cx="700" cy="70" r="40" fill="url(#sky-moon)" className="sky-moon" />
        <circle cx="700" cy="70" r="13" className="sky-moon-core" />
        {[[80, 40], [160, 90], [250, 30], [330, 70], [520, 40], [600, 100], [760, 150], [40, 140]].map(([x, y], k) => (
          <circle key={k} cx={x} cy={y} r={k % 3 ? 1.2 : 1.8} className="sky-star" style={{ animationDelay: `${k * 0.4}s` }} />
        ))}

        <g className="sky-city">
          {/* plain towers */}
          {TOWERS.map(([x, w, h], k) => (
            <rect key={k} x={x} y={GROUND - h} width={w} height={h} className="sky-tower" />
          ))}

          {/* Burj Al Arab: the sail */}
          <path d="M150 340 L150 150 Q196 200 186 340 Z M150 150 L150 128" className="sky-tower sky-icon" />
          <path d="M156 200 Q176 230 178 300 M156 250 Q172 270 174 320" className="sky-detail" />

          {/* Burj Khalifa: stepped spire */}
          <path
            d="M380 340 L380 230 L386 230 L386 170 L391 170 L391 120 L395 120 L395 80 L398 80 L398 30 L400 8 L402 30 L402 80 L405 80 L405 120 L409 120 L409 170 L414 170 L414 230 L420 230 L420 340 Z"
            className="sky-tower sky-icon khalifa"
          />

          {/* Cayan-style twisted tower */}
          <path d="M330 340 L336 150 L364 150 L370 340 Z" className="sky-tower" />
          <path d="M336 180 L364 200 M334 230 L366 250 M332 280 L368 300" className="sky-detail" />

          {/* Museum of the Future: the ring */}
          <ellipse cx="668" cy={GROUND - 78} rx="44" ry="70" className="sky-tower sky-icon future" />
          <ellipse cx="668" cy={GROUND - 78} rx="20" ry="44" className="sky-hole" />
          <path d="M640 300 q10 -20 4 -50 M690 300 q-6 -24 4 -60 M652 200 q16 -10 34 4" className="sky-detail script" />

          {/* windows */}
          {windows.map((w, k) => (
            <rect
              key={k}
              x={w.x}
              y={w.y}
              width="4"
              height="5"
              className={`sky-win ${w.gold ? "" : "cool"} ${progress > w.at ? "on" : ""}`}
            />
          ))}
        </g>

        {/* ground line and water reflection */}
        <line x1="0" y1={GROUND} x2={W} y2={GROUND} className="sky-ground" />
        <rect x="0" y={GROUND} width={W} height={H - GROUND} fill="url(#sky-water)" />
        <g className="sky-reflect" transform={`translate(0 ${GROUND * 2}) scale(1 -1)`}>
          {TOWERS.map(([x, w, h], k) => (
            <rect key={k} x={x} y={GROUND - h} width={w} height={h} className="sky-tower" />
          ))}
          <path d="M380 340 L380 230 L420 230 L420 340 Z M386 230 L386 120 L414 120 L414 230 Z" className="sky-tower" />
        </g>
        {[0, 1, 2, 3].map((k) => (
          <line key={k} x1={120 + k * 160} y1={360 + k * 14} x2={220 + k * 160} y2={360 + k * 14} className="sky-ripple" />
        ))}

        {/* path markers */}
        {STOPS.map((s) => (
          <g
            key={s.id}
            className={`sky-stop ${active === s.id ? "is-active" : ""}`}
            transform={`translate(${s.x} ${s.y})`}
          >
            <circle r="16" className="sky-stop-ring" />
            <circle r="5" className="sky-stop-dot" />
          </g>
        ))}
      </svg>

      {/* clickable markers over the drawing */}
      {STOPS.map((s) => (
        <button
          key={s.id}
          type="button"
          className={`sky-hit ${active === s.id ? "is-active" : ""}`}
          style={{ left: `${(s.x / W) * 100}%`, top: `${(s.y / H) * 100}%` }}
          onMouseEnter={() => setActive(s.id)}
          onFocus={() => setActive(s.id)}
          onClick={() => setActive(s.id)}
          aria-pressed={active === s.id}
          aria-label={`${s.when}: ${s.title}, ${s.where}`}
        />
      ))}

      <div className="sky-card" aria-live="polite">
        <p className="sky-when">{stop.when}</p>
        <p className="sky-title">{stop.title}</p>
        <p className="sky-where">{stop.where}</p>
        <div className="sky-steps" aria-hidden="true">
          {STOPS.map((s) => (
            <span key={s.id} className={s.id === active ? "on" : ""} />
          ))}
        </div>
      </div>
    </div>
  );
}
