import { useEffect } from "react";
import { experienceAreas, projects } from "../data";
import { Monitor } from "./Experience";
import { Tags } from "./Overlays";
import { DesignWork, ProjectRow } from "./Sections";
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
          {area.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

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

      {area.id === "graphic-design" && <DesignWork />}

      <nav className="section wrap xp-next" aria-label="Next experience">
        <a className="xp-next-link" href={experienceHref(next.id)}>
          <span className="muted">Next</span>
          <span className="xp-next-title">{next.label}</span>
        </a>
        <a className="btn btn-ghost" href={homeHref("#experience")}>
          All experience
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
