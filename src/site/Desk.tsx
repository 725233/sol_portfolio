import { useState, type ReactNode } from "react";
import { openProject, openRoom } from "./Overlays";
import { experienceHref, go } from "./paths";

/**
 * Sol's desk from above. Every object is a hotspot: point at it (or tab to it)
 * to read what it stands for; some open a case study or the room.
 */
interface Item {
  id: string;
  title: string;
  note: string;
  x: number; // tooltip anchor, % of the desk
  y: number;
  action?: { label: string; run: () => void };
  art: ReactNode;
}

const ITEMS: Item[] = [
  {
    id: "laptop",
    title: "The online shop",
    note: "Magento and WooCommerce: product uploads, stock and product SEO, every day.",
    x: 42,
    y: 42,
    action: { label: "Read about it", run: () => openProject("ecommerce-platform-management") },
    art: (
      <>
        {/* screen */}
        <rect x="138" y="52" width="236" height="140" rx="10" className="d-shell" />
        <rect x="148" y="62" width="216" height="120" rx="4" className="d-screen" />
        <rect x="158" y="72" width="80" height="8" rx="2" className="d-gold" />
        {[0, 1, 2, 3, 4].map((r) => (
          <g key={r}>
            <rect x="158" y={90 + r * 17} width="22" height="11" rx="2" className="d-thumb" />
            <rect x="186" y={92 + r * 17} width={110 - r * 9} height="4" rx="2" className="d-line" />
            <rect x="186" y={99 + r * 17} width="50" height="3" rx="1.5" className="d-line dim" />
            <rect x="320" y={92 + r * 17} width="34" height="7" rx="3.5" className={r === 1 ? "d-pill warn" : "d-pill"} />
          </g>
        ))}
        {/* keyboard half */}
        <rect x="138" y="196" width="236" height="132" rx="10" className="d-shell" />
        {Array.from({ length: 5 }, (_, r) =>
          Array.from({ length: 12 }, (_, c) => (
            <rect key={`${r}-${c}`} x={152 + c * 17.5} y={208 + r * 15} width="14" height="11" rx="2" className="d-key" />
          )),
        )}
        <rect x="216" y="290" width="80" height="28" rx="5" className="d-pad" />
      </>
    ),
  },
  {
    id: "orders",
    title: "Order Tracking System",
    note: "The tool I built so sales, procurement, accounts and logistics follow every order in one place.",
    x: 80,
    y: 22,
    action: { label: "Open the case study", run: () => openProject("order-tracking-system") },
    art: (
      <>
        <rect x="404" y="30" width="172" height="112" rx="9" className="d-shell dark" />
        <rect x="412" y="38" width="156" height="94" rx="3" className="d-screen" />
        {[0, 1, 2].map((c) => (
          <g key={c}>
            <rect x={418 + c * 50} y="45" width="44" height="6" rx="2" className={c === 2 ? "d-green" : "d-gold"} />
            {[0, 1, 2].slice(0, 3 - c).map((r) => (
              <rect key={r} x={418 + c * 50} y={57 + r * 22} width="44" height="17" rx="3" className="d-card" />
            ))}
          </g>
        ))}
        <rect x="478" y="142" width="24" height="16" className="d-stand" />
        <rect x="458" y="156" width="64" height="9" rx="4" className="d-stand" />
      </>
    ),
  },
  {
    id: "cctv",
    title: "CCTV and attendance",
    note: "Installing CCTV systems and setting up biometric attendance across the office.",
    x: 84,
    y: 47,
    art: (
      <>
        <rect x="432" y="182" width="132" height="86" rx="8" className="d-shell dark" />
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            <rect x={440 + (k % 2) * 59} y={190 + Math.floor(k / 2) * 36} width="56" height="33" rx="2" className="d-cam" />
            <circle cx={446 + (k % 2) * 59} cy={196 + Math.floor(k / 2) * 36} r="2" className="d-rec" />
          </g>
        ))}
      </>
    ),
  },
  {
    id: "tickets",
    title: "IT tickets",
    note: "Spiceworks ticketing, so every department can log an issue and see it handled.",
    x: 12,
    y: 30,
    action: { label: "Open the case study", run: () => openProject("it-ticketing-system") },
    art: (
      <>
        <g transform="rotate(-8 60 80)">
          <rect x="24" y="44" width="72" height="68" rx="3" className="d-sticky gold" />
          <rect x="34" y="58" width="44" height="4" rx="2" className="d-ink" />
          <rect x="34" y="68" width="36" height="4" rx="2" className="d-ink" />
          <rect x="34" y="78" width="40" height="4" rx="2" className="d-ink" />
        </g>
        <g transform="rotate(6 80 160)">
          <rect x="44" y="124" width="66" height="62" rx="3" className="d-sticky cyan" />
          <rect x="54" y="138" width="40" height="4" rx="2" className="d-ink" />
          <rect x="54" y="148" width="30" height="4" rx="2" className="d-ink" />
          <path d="M56 164 l6 6 l12 -12" className="d-tick" />
        </g>
        <g transform="rotate(-3 50 230)">
          <rect x="16" y="200" width="64" height="58" rx="3" className="d-sticky pink" />
          <rect x="26" y="214" width="38" height="4" rx="2" className="d-ink" />
          <rect x="26" y="224" width="28" height="4" rx="2" className="d-ink" />
        </g>
      </>
    ),
  },
  {
    id: "sketchbook",
    title: "RC Corner sketches",
    note: "Where the Chinese New Year immersive room started: lanterns, gold and red light on three walls.",
    x: 79,
    y: 78,
    action: { label: "Enter the room", run: openRoom },
    art: (
      <>
        <g transform="rotate(4 480 360)">
          <rect x="398" y="296" width="170" height="122" rx="4" className="d-paper" />
          <line x1="483" y1="296" x2="483" y2="418" className="d-spine" />
          {/* lantern doodle */}
          <ellipse cx="440" cy="356" rx="22" ry="27" className="d-lantern" />
          <line x1="440" y1="322" x2="440" y2="329" className="d-doodle" />
          <line x1="440" y1="383" x2="440" y2="396" className="d-doodle" />
          <path d="M424 356 h32 M440 331 v50" className="d-doodle thin" />
          {/* three-wall room doodle */}
          <path d="M500 330 l20 12 v44 l-20 -12 z M520 342 l26 -12 v44 l-26 12 M500 330 l26 -12 l20 12" className="d-doodle" />
          <text x="500" y="404" className="d-hand">福</text>
        </g>
      </>
    ),
  },
  {
    id: "coffee",
    title: "Building with AI",
    note: "Most of my tools start here: an idea, a coffee, and Claude, ChatGPT or Gemini as a pair programmer.",
    x: 15,
    y: 76,
    action: { label: "See my AI solutions", run: () => go(experienceHref("ai-solutions")) },
    art: (
      <>
        <circle cx="92" cy="350" r="44" className="d-saucer" />
        <circle cx="92" cy="350" r="31" className="d-cup" />
        <circle cx="92" cy="350" r="24" className="d-coffee" />
        <path d="M80 344 q12 -8 24 0" className="d-foam" />
        <rect x="120" y="344" width="20" height="12" rx="6" className="d-cup" />
      </>
    ),
  },
  {
    id: "phone",
    title: "Customer follow-ups",
    note: "Answering inquiries and order updates; my Gmail add-on reminds me which orders need a follow-up.",
    x: 41,
    y: 82,
    action: { label: "Open the case study", run: () => openProject("gmail-order-followup") },
    art: (
      <>
        <g transform="rotate(-10 250 390)">
          <rect x="216" y="340" width="64" height="112" rx="12" className="d-phone" />
          <rect x="222" y="350" width="52" height="92" rx="6" className="d-screen" />
          <rect x="228" y="358" width="40" height="18" rx="4" className="d-notif" />
          <rect x="228" y="381" width="40" height="18" rx="4" className="d-card" />
          <rect x="228" y="404" width="40" height="18" rx="4" className="d-card" />
        </g>
      </>
    ),
  },
  {
    id: "mouse",
    title: "Hourline",
    note: "My time-tracking app for remote teams: agreed hours, tracked time and approved pay in one place.",
    x: 60,
    y: 80,
    action: { label: "Open the case study", run: () => openProject("hourline") },
    art: (
      <>
        <rect x="318" y="350" width="52" height="78" rx="26" className="d-mouse" />
        <line x1="344" y1="352" x2="344" y2="378" className="d-mouse-line" />
        <circle cx="344" cy="368" r="3" className="d-gold" />
      </>
    ),
  },
];

export default function Desk() {
  const [active, setActive] = useState<string | null>(null);
  const item = ITEMS.find((i) => i.id === active);

  return (
    <div className="desk-wrap">
      <div className="desk" onPointerLeave={() => setActive(null)}>
        <svg viewBox="0 0 600 470" className="desk-svg" role="group" aria-label="My desk. Each object opens a note about my work.">
          <defs>
            <pattern id="grain" width="600" height="14" patternUnits="userSpaceOnUse">
              <path d="M0 7 Q150 3 300 7 T600 7" className="d-grain" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="600" height="470" rx="26" className="d-top" />
          <rect x="0" y="0" width="600" height="470" rx="26" fill="url(#grain)" />
          {ITEMS.map((i) => (
            <g
              key={i.id}
              className={`d-item ${active === i.id ? "is-active" : ""} ${active && active !== i.id ? "is-dim" : ""}`}
              tabIndex={0}
              role="button"
              aria-label={`${i.title}. ${i.note}`}
              onPointerEnter={() => setActive(i.id)}
              onFocus={() => setActive(i.id)}
              onClick={() => (active === i.id && i.action ? i.action.run() : setActive(i.id))}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && i.action) {
                  e.preventDefault();
                  i.action.run();
                }
              }}
            >
              {i.art}
            </g>
          ))}
          {ITEMS.map((i) => (
            <circle
              key={`p-${i.id}`}
              className={`d-ping ${active ? "is-hidden" : ""}`}
              cx={(i.x / 100) * 600}
              cy={(i.y / 100) * 470}
              r="6"
              aria-hidden="true"
            />
          ))}
        </svg>

        {item && (
          <div
            className={`desk-tip ${item.x > 60 ? "is-left" : ""} ${item.y > 60 ? "is-up" : ""}`}
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
            role="status"
          >
            <p className="desk-tip-title">{item.title}</p>
            <p className="desk-tip-note">{item.note}</p>
            {item.action && (
              <button type="button" className="desk-tip-go" onClick={item.action.run}>
                {item.action.label}
              </button>
            )}
          </div>
        )}
      </div>
      <p className="desk-hint" aria-hidden="true">
        {item ? "Click or tap again to open it" : "Point at or tap anything on my desk"}
      </p>
    </div>
  );
}
