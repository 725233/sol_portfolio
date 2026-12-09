import { useEffect, useRef } from "react";

/** How far away the cursor is treated as being, in px. Smaller means the letters turn more sharply. */
const DEPTH = 420;
const MAX = 38;
/** Layers stacked behind each letter to give it thickness. */
const LAYERS = 12;
/** How the letters sit when the cursor is away, so the depth still shows. */
const REST = "rotateX(14deg) rotateY(-22deg)";

/**
 * A title whose letters each turn to face the cursor while it moves over the page,
 * and settle back when it leaves. Screen readers get the plain text.
 */
export default function FacingTitle({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const letters = [...root.querySelectorAll<HTMLElement>(".ft-l")];
    let frame = 0;
    let x = 0;
    let y = 0;

    const turn = () => {
      frame = 0;
      for (const el of letters) {
        const r = el.getBoundingClientRect();
        const dx = x - (r.left + r.width / 2);
        const dy = y - (r.top + r.height / 2);
        const ry = Math.max(-MAX, Math.min(MAX, (Math.atan2(dx, DEPTH) * 180) / Math.PI));
        const rx = Math.max(-MAX, Math.min(MAX, (-Math.atan2(dy, DEPTH) * 180) / Math.PI));
        el.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
      }
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      root.classList.add("is-facing");
      if (!frame) frame = requestAnimationFrame(turn);
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      root.classList.remove("is-facing");
      for (const el of letters) el.style.transform = REST;
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, [text]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} className="ft" aria-hidden="true">
        {text.split(" ").map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span className="ft-w">
              {[...word].map((ch, i) => (
                <span key={i} className="ft-l" style={{ transform: REST }}>
                  {Array.from({ length: LAYERS }, (_, k) => (
                    <span key={k} className="ft-side" style={{ ["--k" as string]: LAYERS - k }}>
                      {ch}
                    </span>
                  ))}
                  <span className="ft-face">{ch}</span>
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}
