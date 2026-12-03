import { useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";

type Theme = "dark" | "light";
const current = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

function setTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t === "light" ? "#eceef5" : "#0e1126");
  try {
    localStorage.setItem("theme", t);
  } catch {
    /* storage blocked: the choice just won't be remembered */
  }
}

/** Sun/moon switch. The new theme spreads out from the button in a circle where the browser supports it. */
export default function ThemeToggle() {
  const [theme, setState] = useState<Theme>(current);
  const next: Theme = theme === "dark" ? "light" : "dark";

  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    const apply = () => {
      setTheme(next);
      setState(next);
    };
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduced) {
      apply();
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const t = doc.startViewTransition(() => flushSync(apply));
    t.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  return (
    <button
      type="button"
      className={`theme-toggle is-${theme}`}
      onClick={onClick}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      <span className="tt-track" aria-hidden="true">
        <span className="tt-stars" />
        <span className="tt-knob">
          <svg className="tt-moon" viewBox="0 0 24 24">
            <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="currentColor" />
          </svg>
          <svg className="tt-sun" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="4.5" fill="currentColor" />
            <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
            </g>
          </svg>
        </span>
      </span>
    </button>
  );
}
