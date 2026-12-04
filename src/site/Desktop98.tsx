import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { certifications, education } from "../data";
import { aboutMe, interests, lifePhotos, notes } from "./desktopContent";
import { asset } from "./paths";

/* ───────────── Little pixel icons ───────────── */

type IconKind = "txt" | "jpg" | "edu" | "star" | "note";

function Icon({ kind, size = 32 }: { kind: IconKind; size?: number }) {
  return (
    <svg className="w98-icon" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" shapeRendering="crispEdges">
      {kind === "txt" && (
        <>
          <path d="M6 2h14l6 6v22H6z" fill="#fff" stroke="#000" />
          <path d="M20 2v6h6" fill="#c0c0c0" stroke="#000" />
          {[12, 16, 20, 24].map((y) => (
            <rect key={y} x="9" y={y} width={y === 24 ? 9 : 14} height="2" fill="#16357a" />
          ))}
        </>
      )}
      {kind === "jpg" && (
        <>
          <path d="M6 2h14l6 6v22H6z" fill="#fff" stroke="#000" />
          <path d="M20 2v6h6" fill="#c0c0c0" stroke="#000" />
          <rect x="8" y="11" width="16" height="15" fill="#5de0e6" stroke="#000" />
          <circle cx="19" cy="15" r="2.4" fill="#ffb547" />
          <path d="M8 26l6-8 4 5 3-3 3 6z" fill="#1d6b3a" />
        </>
      )}
      {kind === "edu" && (
        <>
          <rect x="3" y="6" width="26" height="22" fill="#c0c0c0" stroke="#000" />
          <rect x="4" y="7" width="24" height="4" fill="#16357a" />
          <path d="M16 13l10 4-10 4-10-4z" fill="#14172e" />
          <path d="M10 19v4c3 2 9 2 12 0v-4l-6 2.4z" fill="#14172e" />
          <path d="M26 17v6" stroke="#ffb547" strokeWidth="1.5" />
        </>
      )}
      {kind === "star" && (
        <>
          <rect x="3" y="6" width="26" height="22" fill="#c0c0c0" stroke="#000" />
          <rect x="4" y="7" width="24" height="4" fill="#16357a" />
          <path d="M16 12.5l2.3 4.6 5 .7-3.6 3.5.9 5-4.6-2.4-4.6 2.4.9-5-3.6-3.5 5-.7z" fill="#ffb547" stroke="#8a4b00" />
        </>
      )}
      {kind === "note" && (
        <>
          <rect x="6" y="4" width="20" height="26" fill="#fff" stroke="#000" />
          <rect x="6" y="4" width="20" height="5" fill="#16357a" />
          {[8, 12, 16, 20].map((x) => (
            <rect key={x} x={x} y="2" width="2" height="5" fill="#808080" stroke="#000" strokeWidth=".5" />
          ))}
          {[13, 17, 21, 25].map((y) => (
            <rect key={y} x="9" y={y} width={y === 25 ? 8 : 14} height="1.6" fill="#555" />
          ))}
        </>
      )}
    </svg>
  );
}

/* ───────────── Window contents ───────────── */

function MenuBar({ items }: { items: string[] }) {
  return (
    <div className="w98-menu" aria-hidden="true">
      {items.map((m) => (
        <span key={m}>
          <u>{m[0]}</u>
          {m.slice(1)}
        </span>
      ))}
    </div>
  );
}

function AboutMeBody() {
  return (
    <>
      <MenuBar items={["File", "Edit", "Search", "Help"]} />
      <div className="w98-field w98-doc">
        <p className="doc-hello">{aboutMe.hello}</p>
        {aboutMe.lines.map((l) => (
          <p key={l}>{l}</p>
        ))}
        <p className="doc-sign">{aboutMe.signOff}</p>
      </div>
    </>
  );
}

function LifeBody() {
  const [i, setI] = useState(0);
  const p = lifePhotos[i];
  const step = (d: number) => setI((n) => (n + d + lifePhotos.length) % lifePhotos.length);
  return (
    <>
      <MenuBar items={["File", "View", "Image", "Help"]} />
      <div className="w98-field life-stage">
        <img key={p.src} src={asset(p.src)} alt={p.alt} loading="lazy" draggable={false} />
        <p className="life-caption">{p.caption}</p>
      </div>
      <div className="life-tools">
        <button type="button" className="w98-btn" onClick={() => step(-1)} aria-label="Previous photo">
          ◀
        </button>
        <div className="life-thumbs">
          {lifePhotos.map((t, k) => (
            <button
              key={t.src}
              type="button"
              className={`life-thumb ${k === i ? "is-on" : ""}`}
              onClick={() => setI(k)}
              aria-label={`Show ${t.file}`}
              aria-pressed={k === i}
            >
              <img src={asset(t.src)} alt="" loading="lazy" draggable={false} />
            </button>
          ))}
        </div>
        <button type="button" className="w98-btn" onClick={() => step(1)} aria-label="Next photo">
          ▶
        </button>
      </div>
      <div className="w98-status">
        <span>{p.file}</span>
        <span>
          {i + 1} of {lifePhotos.length}
        </span>
        <span>{p.size}</span>
      </div>
    </>
  );
}

function EduBody({ onFinish }: { onFinish: () => void }) {
  const school = education[0];
  const parts = ["Creative tech", "Computing", "Digital development", "Web design", "App development", "Design thinking"];
  const addOns = ["One Million Prompters (AI)", "IBM IT Support, Core 1 & 2"].filter(() => certifications.length > 0);
  return (
    <div className="edu">
      <div className="edu-side" aria-hidden="true">
        <Icon kind="edu" size={56} />
        <span>Setup</span>
      </div>
      <div className="edu-main">
        <p className="edu-h">{school.qualification}</p>
        <p className="edu-sub">
          {school.institution}, {school.location}
        </p>
        <p className="edu-label">Components installed:</p>
        <ul className="w98-field w98-checks">
          {parts.map((t) => (
            <li key={t}>
              <span className="w98-check" aria-hidden="true">✓</span>
              {t}
            </li>
          ))}
        </ul>
        <p className="edu-addons">
          <b>Add-ons since then:</b> {addOns.join(", ")}
        </p>
        <div className="w98-progress" role="progressbar" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100} aria-label="Installation complete">
          {Array.from({ length: 18 }, (_, k) => (
            <span key={k} style={{ animationDelay: `${0.6 + k * 0.05}s` }} />
          ))}
        </div>
        <p className="edu-done">Installation complete. Still learning, so updates are always on.</p>
        <div className="edu-actions">
          <button type="button" className="w98-btn" disabled>
            &lt; Back
          </button>
          <button type="button" className="w98-btn is-default" onClick={onFinish}>
            Finish
          </button>
        </div>
      </div>
    </div>
  );
}

function InterestsBody() {
  const [on, setOn] = useState(() => interests.map(() => true));
  return (
    <>
      <p className="int-intro">Select the things that make Sol, Sol.</p>
      <ul className="w98-field int-list">
        {interests.map((t, k) => (
          <li key={t.name}>
            <label>
              <input
                type="checkbox"
                checked={on[k]}
                onChange={() => setOn((o) => o.map((v, j) => (j === k ? !v : v)))}
              />
              <span className="int-box" aria-hidden="true" />
              <span>
                <span className="int-name">{t.name}</span>
                <span className="int-note">{t.note}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <div className="w98-status">
        <span>
          {on.filter(Boolean).length} of {interests.length} selected
        </span>
        <span>{on.every(Boolean) ? "All of them, honestly" : "Hey, those count too"}</span>
      </div>
    </>
  );
}

function NotesBody() {
  return (
    <>
      <MenuBar items={["File", "Edit", "Search", "Help"]} />
      <pre className="w98-field notes-pad">
        {notes.lines.join("\n")}
        <span className="notes-caret" aria-hidden="true" />
      </pre>
    </>
  );
}

/* ───────────── The desktop ───────────── */

type WinId = "about" | "life" | "edu" | "interests" | "notes";
interface Win {
  id: WinId;
  title: string;
  icon: IconKind;
  x: number; // % of the desktop
  y: number;
  w: number; // % of the desktop width
  minW: number; // px
}
interface WinState {
  open: boolean;
  min: boolean;
  max: boolean;
  x: number;
  y: number;
  z: number;
}

const WINS: Win[] = [
  { id: "about", title: "About Me.txt", icon: "txt", x: 10.5, y: 4, w: 36, minW: 330 },
  { id: "life", title: "My Life.jpg", icon: "jpg", x: 49, y: 7, w: 22, minW: 250 },
  { id: "edu", title: "Education.exe", icon: "edu", x: 30, y: 42, w: 38, minW: 400 },
  { id: "interests", title: "Interests.exe", icon: "star", x: 72.5, y: 2.5, w: 26, minW: 290 },
  { id: "notes", title: "Notepad", icon: "note", x: 2.5, y: 47, w: 23, minW: 290 },
];

const initial = () =>
  Object.fromEntries(WINS.map((w, i) => [w.id, { open: true, min: false, max: false, x: w.x, y: w.y, z: i + 1 }])) as Record<
    WinId,
    WinState
  >;

function useDubaiClock() {
  const fmt = () =>
    new Date().toLocaleTimeString("en-US", { timeZone: "Asia/Dubai", hour: "numeric", minute: "2-digit" });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const iv = window.setInterval(() => setT(fmt()), 20000);
    return () => window.clearInterval(iv);
  }, []);
  return t;
}

export default function Desktop98() {
  const deskRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState(initial);
  const [, setTop] = useState(WINS.length);
  const [active, setActive] = useState<WinId | null>("about");
  const [selected, setSelected] = useState<WinId | null>(null);
  const [startOpen, setStartOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const clock = useDubaiClock();

  // Windows pop open one after another when the desktop scrolls into view.
  useEffect(() => {
    const el = deskRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px)");
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const patch = useCallback((id: WinId, p: Partial<WinState>) => {
    setState((s) => ({ ...s, [id]: { ...s[id], ...p } }));
  }, []);

  const focus = useCallback(
    (id: WinId) => {
      setTop((t) => {
        patch(id, { z: t + 1 });
        return t + 1;
      });
      setActive(id);
    },
    [patch],
  );

  const open = (id: WinId) => {
    patch(id, { open: true, min: false });
    focus(id);
    setStartOpen(false);
    if (mobile) {
      requestAnimationFrame(() => document.getElementById(`w98-${id}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    }
  };
  const close = (id: WinId) => {
    patch(id, { open: false, max: false });
    if (active === id) setActive(null);
  };
  const minimize = (id: WinId) => {
    patch(id, { min: true });
    if (active === id) setActive(null);
  };
  const onTask = (id: WinId) => {
    const s = state[id];
    if (s.min) open(id);
    else if (active === id) minimize(id);
    else focus(id);
  };

  // Drag a window by its title bar.
  const startDrag = (id: WinId) => (e: PointerEvent<HTMLDivElement>) => {
    if (mobile || state[id].max || e.button !== 0 || (e.target as Element).closest("button")) return;
    const desk = deskRef.current!.getBoundingClientRect();
    const win = e.currentTarget.parentElement!.getBoundingClientRect();
    const ox = e.clientX - win.left;
    const oy = e.clientY - win.top;
    focus(id);
    e.preventDefault();
    const move = (ev: globalThis.PointerEvent) => {
      const minX = -((win.width - 80) / desk.width) * 100;
      const x = Math.min(96, Math.max(minX, ((ev.clientX - desk.left - ox) / desk.width) * 100));
      const y = Math.min(88, Math.max(0, ((ev.clientY - desk.top - oy) / desk.height) * 100));
      patch(id, { x, y });
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      document.body.classList.remove("w98-dragging");
    };
    document.body.classList.add("w98-dragging");
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  // Keyboard: arrow keys on a focused title bar move the window.
  const keyMove = (id: WinId) => (e: KeyboardEvent<HTMLDivElement>) => {
    const d = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key];
    if (!d || mobile) return;
    e.preventDefault();
    const s = state[id];
    patch(id, { x: Math.min(96, Math.max(-20, s.x + d[0])), y: Math.min(88, Math.max(0, s.y + d[1])) });
  };

  const bodies: Record<WinId, ReactNode> = {
    about: <AboutMeBody />,
    life: <LifeBody />,
    edu: <EduBody onFinish={() => close("edu")} />,
    interests: <InterestsBody />,
    notes: <NotesBody />,
  };

  return (
    <div className="w98-frame">
      <div
        ref={deskRef}
        className={`w98-desk ${seen ? "is-on" : ""}`}
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) {
            setSelected(null);
            setStartOpen(false);
          }
        }}
      >
        <span className="w98-wallmark" aria-hidden="true">
          Sol<span>98</span>
        </span>

        {/* desktop icons */}
        <ul className="w98-icons" aria-label="Files on the desktop">
          {WINS.map((w) => (
            <li key={w.id}>
              <button
                type="button"
                className={`w98-deskicon ${selected === w.id ? "is-selected" : ""}`}
                onClick={() => (mobile ? open(w.id) : setSelected(w.id))}
                onDoubleClick={() => open(w.id)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), open(w.id))}
                aria-label={`Open ${w.title}`}
              >
                <Icon kind={w.icon} />
                <span>
                  {w.title.replace(/\.\w+$/, "")}
                  <span className="w98-ext">{w.title.match(/\.\w+$/)?.[0] ?? ""}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* windows */}
        {WINS.map((w, i) => {
          const s = state[w.id];
          if (!s.open) return null;
          return (
            <section
              key={w.id}
              id={`w98-${w.id}`}
              className={`w98-win w98-${w.id} ${active === w.id ? "is-active" : ""} ${s.min ? "is-min" : ""} ${s.max ? "is-max" : ""}`}
              style={{
                left: `min(${s.x}%, calc(100% - max(${w.minW}px, ${w.w}%) - 8px))`,
                top: `${s.y}%`,
                width: `max(${w.minW}px, ${w.w}%)`,
                zIndex: Math.min(10 + s.z, 790),
                animationDelay: `${0.15 + i * 0.16}s`,
              }}
              aria-labelledby={`w98-t-${w.id}`}
              onPointerDown={() => active !== w.id && focus(w.id)}
            >
              <div
                className="w98-title"
                onPointerDown={startDrag(w.id)}
                onDoubleClick={() => !mobile && patch(w.id, { max: !s.max })}
                onKeyDown={keyMove(w.id)}
                tabIndex={mobile ? -1 : 0}
                aria-label={mobile ? undefined : `${w.title} title bar. Use the arrow keys to move the window.`}
              >
                <Icon kind={w.icon} size={16} />
                <h3 id={`w98-t-${w.id}`}>{w.title}</h3>
                <div className="w98-controls">
                  <button type="button" className="w98-ctl" onClick={() => minimize(w.id)} aria-label={`Minimize ${w.title}`}>
                    <svg viewBox="0 0 8 7" aria-hidden="true">
                      <rect x="1" y="5" width="6" height="2" />
                    </svg>
                  </button>
                  {!mobile && (
                    <button
                      type="button"
                      className="w98-ctl"
                      onClick={() => patch(w.id, { max: !s.max })}
                      aria-label={s.max ? `Restore ${w.title}` : `Maximize ${w.title}`}
                    >
                      <svg viewBox="0 0 9 9" aria-hidden="true">
                        <path d="M0 0h9v9H0z M1 2v6h7V2z" fillRule="evenodd" />
                      </svg>
                    </button>
                  )}
                  <button type="button" className="w98-ctl w98-close" onClick={() => close(w.id)} aria-label={`Close ${w.title}`}>
                    <svg viewBox="0 0 8 7" aria-hidden="true">
                      <path d="M0 0h2l2 2 2-2h2L5 3.5 8 7H6L4 5 2 7H0l3-3.5z" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="w98-body">{bodies[w.id]}</div>
            </section>
          );
        })}

        {/* start menu */}
        {startOpen && (
          <div className="w98-start-menu" role="menu" aria-label="Start menu">
            <div className="w98-start-side" aria-hidden="true">
              <b>Sol</b>98
            </div>
            <ul>
              {WINS.map((w) => (
                <li key={w.id}>
                  <button type="button" role="menuitem" onClick={() => open(w.id)}>
                    <Icon kind={w.icon} size={22} />
                    {w.title}
                  </button>
                </li>
              ))}
              <li className="w98-sep" aria-hidden="true" />
              <li>
                <a role="menuitem" href="#contact" onClick={() => setStartOpen(false)}>
                  <span className="w98-shut" aria-hidden="true">⏻</span>
                  Say hi to Sol…
                </a>
              </li>
            </ul>
          </div>
        )}

        {/* taskbar */}
        <div className="w98-taskbar">
          <button
            type="button"
            className={`w98-btn w98-startbtn ${startOpen ? "is-pressed" : ""}`}
            onClick={() => setStartOpen((o) => !o)}
            aria-expanded={startOpen}
          >
            <span className="w98-flag" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            Start
          </button>
          <div className="w98-tasks">
            {WINS.filter((w) => state[w.id].open).map((w) => (
              <button
                key={w.id}
                type="button"
                className={`w98-btn w98-task ${active === w.id && !state[w.id].min ? "is-pressed" : ""}`}
                onClick={() => onTask(w.id)}
                aria-label={`${w.title}${state[w.id].min ? ", minimized" : ""}`}
              >
                <Icon kind={w.icon} size={16} />
                <span>{w.title}</span>
              </button>
            ))}
          </div>
          <div className="w98-tray">
            <span className="w98-tray-dot" aria-hidden="true" />
            <span aria-label={`Time in Dubai: ${clock}`}>{clock}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
