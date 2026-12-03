import { useState } from "react";
import { experienceAreas } from "../data";
import { SegText } from "./Segments";
import { asset, experienceHref } from "./paths";

const SCREEN = 10;
/** Splits a label over two lines of LED characters, centred: "IT Support" becomes IT / SUPPORT. */
function screenLines(label: string) {
  const at = label.indexOf(" ");
  const lines = at < 0 ? [label, ""] : [label.slice(0, at), label.slice(at + 1)];
  return lines.map((l) => {
    const pad = Math.max(0, Math.floor((SCREEN - l.length) / 2));
    return " ".repeat(pad) + l;
  });
}

/** One monitor with green LED letters on its screen. */
export function Monitor({ label, on = false, big = false, seed = 0 }: { label: string; on?: boolean; big?: boolean; seed?: number }) {
  const [l1, l2] = screenLines(label);
  return (
    <span className={`crt-frame ${on ? "is-on" : ""} ${big ? "is-big" : ""}`}>
      <img src={asset("experience/crt-monitor.webp")} alt="" width={493} height={497} draggable={false} />
      <span className="crt-screen">
        <span className="crt-flaps">
          <SegText text={l1} length={SCREEN} seed={seed} delay={big ? 300 : 200} />
          <SegText text={l2} length={SCREEN} seed={seed} delay={big ? 420 : 320} />
        </span>
      </span>
      <span className="crt-led" aria-hidden="true" />
    </span>
  );
}

/** A monitor on the home page: a link that scrambles its letters when you point at it. */
function MonitorLink({ id, label }: { id: string; label: string }) {
  const [seed, setSeed] = useState(0);
  const flip = () => setSeed((n) => n + 1);
  return (
    <a className="crt" href={experienceHref(id)} aria-label={`${label}: see my experience`} onMouseEnter={flip} onFocus={flip}>
      <Monitor label={label} seed={seed} />
    </a>
  );
}

/** "My experience": four CRT monitors, each opening its own page. */
export default function Experience() {
  return (
    <section id="experience" className="section wrap" aria-labelledby="experience-title">
      <h2 id="experience-title" className="xp-title">
        My experience
      </h2>
      <p className="muted xp-hint">Pick a screen to see what I do.</p>
      <ul className="monitors" aria-label="Experience areas">
        {experienceAreas.map((a) => (
          <li key={a.id}>
            <MonitorLink id={a.id} label={a.label} />
          </li>
        ))}
      </ul>
    </section>
  );
}
