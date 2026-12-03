import { useEffect, useRef, useState } from "react";
import { education, experience, site } from "../data";
import { SegText } from "./Segments";
import { asset } from "./paths";

const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Runs once when the element first scrolls into view. */
function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, seen };
}

/* ───────────── Terminal on a CRT: types out who Sol is ───────────── */

const job = experience[0];
const school = education[0];
const SCRIPT: { cmd: string; out: string }[] = [
  { cmd: "whoami", out: site.name },
  { cmd: "role", out: job.role },
  { cmd: "work", out: `Besomi Electronics, Dubai, since ${job.dates.split(/\s[–-]\s/)[0]}` },
  { cmd: "studied", out: `${school.qualification.replace("Bachelor of Science in", "BSc")}, Bath Spa` },
  { cmd: "focus", out: "AI and automation" },
];

function Terminal() {
  const { ref, seen } = useSeen<HTMLDivElement>();
  const full = SCRIPT.flatMap((l) => [`> ${l.cmd}`, l.out]);
  const total = full.join("\n").length;
  const [typed, setTyped] = useState(reduced ? total : 0);

  useEffect(() => {
    if (!seen || reduced) return;
    const iv = window.setInterval(() => {
      setTyped((n) => {
        if (n >= total) {
          window.clearInterval(iv);
          return n;
        }
        return n + 2;
      });
    }, 22);
    return () => window.clearInterval(iv);
  }, [seen, total]);

  // Cut the script at how much has been typed so far.
  let left = typed;
  const lines = full.map((line) => {
    const part = line.slice(0, Math.max(0, left));
    left -= line.length + 1;
    return part;
  });
  const done = typed >= total;

  return (
    <div ref={ref} className="term-monitor">
      <img src={asset("experience/crt-monitor.webp")} alt="" width={493} height={497} draggable={false} />
      <div className="term-screen" aria-hidden="true">
        {lines.map((l, i) =>
          l || (i === 0 && !done) ? (
            <p key={i} className={i % 2 === 0 ? "term-cmd" : "term-out"}>
              {l}
              {!done && lines[i + 1] === "" && l.length > 0 && <span className="term-cursor" />}
            </p>
          ) : null,
        )}
        {done && (
          <p className="term-cmd">
            &gt; <span className="term-cursor" />
          </p>
        )}
      </div>
      <span className="term-led" aria-hidden="true" />
      {/* the same facts for screen readers */}
      <dl className="sr-only">
        {SCRIPT.map((l) => (
          <div key={l.cmd}>
            <dt>{l.cmd}</dt>
            <dd>{l.out}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ───────────── LED fact panels ───────────── */

const FACTS = [
  { led: "3YRS", label: "IT, e-commerce and support at Besomi" },
  { led: "BSC", label: "Creative Computing, Bath Spa University" },
  { led: "UAE", label: "Based in Dubai" },
];

function Facts() {
  const { ref, seen } = useSeen<HTMLUListElement>();
  return (
    <ul ref={ref} className="led-facts">
      {FACTS.map((f, i) => (
        <li key={f.led}>
          <span className="led-panel">
            <SegText text={seen ? f.led : ""} length={f.led.length} delay={i * 180} />
          </span>
          <span className="led-label">{f.label}</span>
        </li>
      ))}
    </ul>
  );
}

/* ───────────── Path: degree, Besomi, now ───────────── */

function Path() {
  const stops = [
    {
      when: "Degree",
      title: school.qualification.replace("Bachelor of Science in", "BSc"),
      where: `${school.institution}, ${school.location}`,
      body: <p>{school.description}</p>,
    },
    {
      when: job.dates.replace("–", "to"),
      title: job.role,
      where: `${job.organisation}, ${job.location}`,
      body: (
        <ul className="cs-list">
          {job.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      ),
      current: true,
    },
    {
      when: "Next",
      title: "AI and automation",
      where: "Learning by building",
      body: <p>Tools that cut repetitive work, improve customer experiences and keep information organised.</p>,
    },
  ];
  return (
    <ol className="path">
      {stops.map((s) => (
        <li key={s.title} className={s.current ? "is-current" : ""}>
          <span className="path-node" aria-hidden="true" />
          <p className="path-when">{s.when}</p>
          <h3>{s.title}</h3>
          <p className="path-where">{s.where}</p>
          <div className="path-body">{s.body}</div>
        </li>
      ))}
    </ol>
  );
}

/* ───────────── The About section ───────────── */

export default function AboutIntro() {
  return (
    <>
      <div className="about2">
        <div className="about2-text">
          <h2 id="about-title">About</h2>
          <p className="about2-lead">{site.about[0]}</p>
          <p className="muted about2-body">{site.about[1]}</p>
          <Facts />
        </div>
        <Terminal />
      </div>
      <h3 className="sub-head">My path</h3>
      <Path />
    </>
  );
}
