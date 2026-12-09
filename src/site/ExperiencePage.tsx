import { useEffect } from "react";
import { experienceAreas, projects } from "../data";
import { Monitor } from "./Experience";
import Desk from "./Desk";
import PosterGallery from "./PosterGallery";
import { workId } from "./posters";
import { Tags } from "./Overlays";
import { ProjectRow } from "./Sections";
import { experienceHref, homeHref } from "./paths";

/** A page of its own for one experience area, at /experience/<id>. */
export default function ExperiencePage({ id }: { id: string }) {
  const i = experienceAreas.findIndex((a) => a.id === id);
  const area = experienceAreas[i];
  const next = experienceAreas[(i + 1) % experienceAreas.length];

  useEffect(() => {
    if (area) document.title = `${area.label} | Sol Andrew Domingo Jr.`;
  }, [area]);

  if (!area) return <Missing />;
  const related = area.projects.map((pid) => projects.find((p) => p.id === pid)).filter((p) => !!p);

  return (
    <article className="xp-page" aria-labelledby="xp-page-title">
      <header className="xp-hero wrap">
        <div className="xp-hero-text">
          <a className="back-link" href={homeHref("#experience")}>
            Back to my experience
          </a>
          <h1
            id="xp-page-title"
            tabIndex={-1}
            style={{ ["--len" as string]: Math.max(...area.label.split(" ").map((w) => w.length)) }}
          >
            {area.label.replace("-", "\u2011")}
          </h1>
          <p className="muted">{area.where}</p>
          <p className="xp-lead">{area.summary}</p>
          <Tags items={area.tools} />
        </div>
        <div className="xp-hero-monitor" aria-hidden="true">
          <Monitor label={area.label} on big />
        </div>
      </header>

      <section className="section wrap xp-section" aria-labelledby="xp-do">
        <h2 id="xp-do" className="xp-h2">
          What I do
        </h2>
        <ul className="xp-points">
          {area.points.map((p) =>
            typeof p === "string" ? (
              <li key={p}>{p}</li>
            ) : (
              <li key={p.title} className="has-title">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                {p.to && (
                  <a href={`#${workId(p.to)}`} onClick={(e) => jumpTo(e, workId(p.to!))}>
                    See it on the wall
                  </a>
                )}
              </li>
            ),
          )}
        </ul>
      </section>

      {area.id === "ai-solutions" && (
        <section className="section wrap xp-section desk-section" aria-labelledby="xp-desk">
          <div className="desk-intro">
            <h2 id="xp-desk" className="xp-h2">
              At my desk
            </h2>
          </div>
          <Desk />
        </section>
      )}

      {related.length > 0 && (
        <section className="section wrap xp-section" aria-labelledby="xp-work">
          <h2 id="xp-work" className="xp-h2">
            Related work
          </h2>
          <div className="rows">
            {related.map((p, n) => (
              <ProjectRow key={p.id} p={p} flip={n % 2 === 1} />
            ))}
          </div>
        </section>
      )}

      {area.id === "graphic-design" && <PosterGallery />}

      <nav className="section wrap xp-next" aria-label="Next experience">
        <a className="next-card" href={experienceHref(next.id)}>
          <span className="next-text">
            <span className="next-label">
              Next experience <span className="next-count">{((i + 1) % experienceAreas.length) + 1} of {experienceAreas.length}</span>
            </span>
            <span className="next-title">{next.label}</span>
            <span className="next-summary">{next.summary}</span>
            <span className="next-go">
              Go to {next.label}
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
          <span className="next-monitor" aria-hidden="true">
            <Monitor label={next.label} on />
          </span>
        </a>
        <a className="back-link next-all" href={homeHref("#experience")}>
          See all experience
        </a>
      </nav>
    </article>
  );
}

export function Missing() {
  return (
    <section className="section wrap xp-missing">
      <h1 className="xp-h2" tabIndex={-1}>
        This page doesn’t exist
      </h1>
      <p className="muted">The link may be old or mistyped.</p>
      <a className="btn btn-gold" href={homeHref()}>
        Go to the home page
      </a>
    </section>
  );
}

/** Scrolls to a piece on the Work wall without touching the page's route. */
function jumpTo(e: React.MouseEvent, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  el.querySelector<HTMLElement>(".gw-frame")?.focus({ preventScroll: true });
}
