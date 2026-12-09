import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { posters, workId, type Poster } from "./posters";
import { asset } from "./paths";
import { openRoom } from "./Overlays";

/* ───────────── Sample artwork (only until real posters are added) ───────────── */

function SampleArt({ p }: { p: Poster }) {
  const h = Math.round(200 / (p.ratio ?? 2 / 3));
  const t = (
    <>
      <text x="16" y={h - 34} className="pa-title">{p.title}</text>
      <text x="16" y={h - 16} className="pa-small">{`${p.client} · ${p.year}`}</text>
    </>
  );
  return (
    <svg viewBox={`0 0 200 ${h}`} className="poster-art" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      {p.art === "lantern" && (
        <>
          <rect width="200" height={h} fill="#7d0f22" />
          <circle cx="100" cy={h * 0.38} r="70" fill="#b5142e" />
          <line x1="100" y1="0" x2="100" y2={h * 0.38 - 52} stroke="#ffcf6b" strokeWidth="2" />
          <ellipse cx="100" cy={h * 0.38} rx="36" ry="46" fill="#ff4d4d" />
          <path d={`M64 ${h * 0.38} h72 M100 ${h * 0.38 - 46} v92`} stroke="#ffcf6b" strokeWidth="2" />
          <rect x="86" y={h * 0.38 - 52} width="28" height="8" fill="#ffcf6b" />
          <rect x="86" y={h * 0.38 + 44} width="28" height="8" fill="#ffcf6b" />
          <text x="100" y={h * 0.38 + 14} textAnchor="middle" className="pa-han">福</text>
          {t}
        </>
      )}
      {p.art === "gold" && (
        <>
          <rect width="200" height={h} fill="#0b0b10" />
          <radialGradient id="pg-gold" cx="50%" cy="40%" r="60%">
            <stop offset="0" stopColor="#ffdf8a" />
            <stop offset="1" stopColor="#ffb547" stopOpacity="0" />
          </radialGradient>
          <circle cx="100" cy={h * 0.4} r="90" fill="url(#pg-gold)" opacity="0.5" />
          <text x="100" y={h * 0.46} textAnchor="middle" className="pa-big gold">JSS</text>
          <line x1="40" y1={h * 0.52} x2="160" y2={h * 0.52} stroke="#ffb547" />
          {t}
        </>
      )}
      {p.art === "grid" && (
        <>
          <rect width="200" height={h} fill="#e9e6dc" />
          {Array.from({ length: 6 }, (_, r) =>
            Array.from({ length: 5 }, (_, c) => (
              <circle
                key={`${r}${c}`}
                cx={28 + c * 36}
                cy={30 + r * 36}
                r={6 + ((r + c) % 4) * 4}
                fill={(r * 5 + c) % 7 === 0 ? "#e0365a" : "#14172e"}
              />
            )),
          )}
          {t}
        </>
      )}
      {p.art === "sun" && (
        <>
          <rect width="200" height={h} fill="#ff8a3d" />
          <rect y={h * 0.55} width="200" height={h * 0.45} fill="#c2410c" />
          <circle cx="100" cy={h * 0.55} r="58" fill="#ffd36b" />
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x="0" y={h * 0.55 - 10 - k * 14} width="200" height="4" fill="#ff8a3d" />
          ))}
          <path d={`M0 ${h * 0.66} q50 -18 100 0 t100 0 V${h} H0z`} fill="#7c2d12" />
          {t}
        </>
      )}
      {p.art === "wave" && (
        <>
          <rect width="200" height={h} fill="#0e1126" />
          {Array.from({ length: 22 }, (_, k) => {
            const y = 26 + k * 9;
            return (
              <path
                key={k}
                d={`M10 ${y} Q55 ${y - 18 * Math.sin(k / 2.4)} 100 ${y} T190 ${y}`}
                fill="none"
                stroke={k % 5 === 0 ? "#ffb547" : "#5de0e6"}
                strokeWidth="1.3"
                opacity={0.4 + (k % 3) * 0.2}
              />
            );
          })}
          {t}
        </>
      )}
      {p.art === "type" && (
        <>
          <rect width="200" height={h} fill="#ffb547" />
          <text x="14" y="64" className="pa-big ink">MAKE</text>
          <text x="14" y="112" className="pa-big ink">IT</text>
          <text x="14" y="160" className="pa-big ink outline">NICER</text>
          <rect x="14" y="176" width="40" height="6" fill="#14172e" />
          {t}
        </>
      )}
    </svg>
  );
}

function PosterImage({ p, big = false, side = 0 }: { p: Poster; big?: boolean; side?: number }) {
  const src = p.sides?.[side] ?? p.src;
  if (src) {
    const which = p.sides ? `, ${(p.sideLabel ?? "side").toLowerCase()} ${side + 1} of ${p.sides.length}` : "";
    return (
      <img
        key={src}
        src={asset(src)}
        alt={`${p.title} for ${p.client}${which}`}
        loading={big ? "eager" : "lazy"}
        draggable={false}
      />
    );
  }
  return <SampleArt p={p} />;
}

const meta = (p: Poster) => [p.client, p.year].filter(Boolean).join(", ");

/* ───────────── One framed poster on the wall ───────────── */

/** Small previews of every side or design. Clicking (or hovering, on a computer) picks one. */
function Thumbs({ p, current, pick, hover = false }: { p: Poster; current: number; pick: (k: number) => void; hover?: boolean }) {
  if (!p.sides || p.sides.length < 2) return null;
  const label = p.sideLabel ?? "Side";
  return (
    <div className="gw-thumbs" role="group" aria-label={`${p.title}: ${p.sides.length} ${label.toLowerCase()}s`}>
      {p.sides.map((src, k) => (
        <button
          key={src}
          type="button"
          className={`gw-thumb ${current === k ? "is-on" : ""}`}
          style={{ ["--ratio" as string]: p.ratio ?? 2 / 3 }}
          onClick={() => pick(k)}
          onPointerEnter={(e) => hover && e.pointerType === "mouse" && pick(k)}
          aria-pressed={current === k}
          aria-label={`${label} ${k + 1}`}
        >
          <img src={asset(src)} alt="" loading="lazy" draggable={false} />
          <span>
            {label} {k + 1}
          </span>
        </button>
      ))}
    </div>
  );
}

function Frame({ p, index, onOpen }: { p: Poster; index: number; onOpen: (side: number) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [side, setSide] = useState(0);
  const tilt = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--rx", `${(((e.clientY - r.top) / r.height - 0.5) * -8).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 10).toFixed(2)}deg`);
  };
  const reset = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };
  return (
    <li id={workId(p.title)} className={`gw-item ${p.wide ? "is-wide" : ""} ${p.half ? "is-half" : ""}`} style={{ ["--i" as string]: index, ["--ratio" as string]: p.ratio ?? 2 / 3 }}>
      <span className="gw-spot" aria-hidden="true" />
      <button
        ref={ref}
        type="button"
        className="gw-frame"
        onClick={() => (p.opensRoom ? openRoom() : onOpen(side))}
        onPointerMove={tilt}
        onPointerLeave={reset}
        aria-label={`${p.opensRoom ? "Enter" : p.video ? "Play" : "Open"} ${p.title}, ${meta(p)}`}
      >
        <span className="gw-mat">
          <PosterImage p={p} side={side} />
          {p.sample && <span className="gw-sample">Sample</span>}
          {(p.video || p.opensRoom) && (
            <span className="gw-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
              {p.opensRoom ? "Enter the room" : "Play"}
            </span>
          )}
        </span>
      </button>
      <Thumbs p={p} current={side} pick={setSide} hover />
      <p className="gw-label">
        <span className="gw-title">{p.title}</span>
        <span className="gw-meta">{meta(p)}</span>
      </p>
    </li>
  );
}

/* ───────────── The wall + full-screen viewer ───────────── */

export default function PosterGallery() {
  const wall = useRef<HTMLUListElement>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const [lit, setLit] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [side, setSide] = useState(0);
  const [startSide, setStartSide] = useState(0);
  useEffect(() => setSide(startSide), [open, startSide]);

  // Spotlights switch on one after another when the wall scrolls into view.
  useEffect(() => {
    const el = wall.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLit(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
    document.body.classList.toggle("locked", open !== null);
  }, [open]);

  const step = useCallback((dir: number) => setOpen((o) => (o === null ? o : (o + dir + posters.length) % posters.length)), []);

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key.toLowerCase() === "f") setSide((x) => x + 1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, step]);

  const p = open !== null ? posters[open] : null;

  return (
    <section className="section wrap xp-section" aria-labelledby="posters-title">
      <div className="gw-head">
        <h2 id="posters-title" className="xp-h2">
          Work
        </h2>
      </div>

      <div className={`gw-wall ${lit ? "is-lit" : ""}`}>
        <ul ref={wall} className="gw-list">
          {posters.map((x, i) => (
            <Frame
              key={x.title}
              p={x}
              index={i}
              onOpen={(sd) => {
                setOpen(i);
                setStartSide(sd);
              }}
            />
          ))}
        </ul>
        <span className="gw-floor" aria-hidden="true" />
      </div>

      <dialog
        ref={dlg}
        className="gw-viewer"
        aria-label={p ? `${p.title} poster` : "Poster"}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dlg.current && setOpen(null)}
      >
        {p && (
          <div className={`gw-view ${p.wide ? "is-wide" : ""}`}>
            <figure className="gw-view-art" style={{ ["--ratio" as string]: p.ratio ?? 2 / 3 }}>
              {p.video ? (
                <video
                  key={p.video}
                  src={asset(p.video)}
                  poster={p.src ? asset(p.src) : undefined}
                  controls
                  autoPlay
                  playsInline
                  aria-label={p.title}
                />
              ) : (
                <PosterImage p={p} big side={p.sides ? side % p.sides.length : 0} />
              )}
              {p.sides && (
                <figcaption className="gw-sides">
                  <Thumbs p={p} current={side % p.sides.length} pick={setSide} />
                </figcaption>
              )}
            </figure>
            <div className="gw-view-text">
              <p className="gw-view-count">
                {(open ?? 0) + 1} of {posters.length}
              </p>
              <h3>{p.title.replace(/-/g, "\u2011")}</h3>
              <p className="gw-view-meta">{[p.kind, meta(p)].filter(Boolean).join(" · ")}</p>
              <p className="gw-view-note">{p.note}</p>
              {p.tools.length > 0 && <ul className="tags">
                {p.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>}
              <div className="gw-view-nav">
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => step(-1)}>
                  Previous
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => step(1)}>
                  Next
                </button>
                <button type="button" className="btn btn-light btn-sm" onClick={() => setOpen(null)} autoFocus>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
