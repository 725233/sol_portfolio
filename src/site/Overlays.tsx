import { useEffect, useRef, useState, type ReactNode } from "react";
import { room, type Project } from "../data";
import { asset } from "./paths";

/* ───────────── Room viewer: the room full screen, on this page ───────────── */

export const openRoom = () => window.dispatchEvent(new Event("sol:open-room"));

export function RoomViewer() {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("sol:open-room", onOpen);
    return () => window.removeEventListener("sol:open-room", onOpen);
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.body.classList.toggle("locked", open);
  }, [open]);

  return (
    <dialog ref={ref} className="room-viewer" aria-label={room.title} onClose={() => setOpen(false)}>
      {open && (
        <>
          <iframe
            src={room.url}
            title={room.title}
            allow="fullscreen; autoplay; xr-spatial-tracking; accelerometer; gyroscope"
            allowFullScreen
          />
          <div className="room-viewer-bar">
            <a className="btn btn-ghost btn-sm" href={room.url} target="_blank" rel="noopener noreferrer">
              Open in a new tab
            </a>
            <button className="btn btn-light btn-sm" type="button" onClick={() => setOpen(false)} autoFocus>
              Close the room
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}

/* ───────────── Case study dialog ───────────── */

export const openProject = (id: string) =>
  window.dispatchEvent(new CustomEvent("sol:open-project", { detail: id }));

function List({ items }: { items: string[] }) {
  if (items.length === 1) return <p>{items[0]}</p>;
  return (
    <ul className="cs-list">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

function Walkthrough({ slides, title, note }: NonNullable<Project["caseStudy"]["walkthrough"]>) {
  const [i, setI] = useState(0);
  const s = slides[i];
  return (
    <section className="cs-block">
      <h3>{title}</h3>
      {note && <p className="muted small">{note}</p>}
      <figure className="slide">
        <img src={asset(s.src)} alt={s.caption} loading="lazy" />
        <figcaption>
          <span>{s.caption}</span>
          <span className="muted">
            {i + 1} of {slides.length}
          </span>
        </figcaption>
      </figure>
      <div className="slide-nav">
        <button type="button" className="btn btn-ghost btn-sm" disabled={i === 0} onClick={() => setI(i - 1)}>
          Previous slide
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          disabled={i === slides.length - 1}
          onClick={() => setI(i + 1)}
        >
          Next slide
        </button>
      </div>
    </section>
  );
}

export function ProjectDialog({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [p, setP] = useState<Project | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => setP(projects.find((x) => x.id === (e as CustomEvent<string>).detail) ?? null);
    window.addEventListener("sol:open-project", onOpen);
    return () => window.removeEventListener("sol:open-project", onOpen);
  }, [projects]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (p && !d.open) d.showModal();
    if (!p && d.open) d.close();
    document.body.classList.toggle("locked", !!p);
    if (p) d.scrollTop = 0;
  }, [p]);

  const cs = p?.caseStudy;
  const responsibilities = cs?.responsibilities;

  return (
    <dialog
      ref={ref}
      className="case-study"
      aria-labelledby="cs-title"
      onClose={() => setP(null)}
      onClick={(e) => e.target === ref.current && setP(null)}
    >
      {p && cs && (
        <article>
          <header className="cs-head">
            <div>
              <p className="muted small">{[p.status ?? p.badge, p.aiAssisted ? "Built with AI assistance" : ""].filter(Boolean).join(", ")}</p>
              <h2 id="cs-title">{p.title}</h2>
              <p className="cs-result">{p.result}</p>
            </div>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setP(null)}>
              Close
            </button>
          </header>
          {p.image && <img className="cs-image" src={asset(p.image)} alt={p.imageAlt ?? ""} />}
          <div className="cs-body">
            <p className="cs-summary">{p.summary}</p>
            {cs.context && <Block title="Context">{cs.context}</Block>}
            {cs.purpose && <Block title="Purpose">{cs.purpose}</Block>}
            {cs.problem && <Block title="The problem">{cs.problem}</Block>}
            {cs.role && cs.role.length > 0 && (
              <Block title="My role">
                <List items={cs.role} />
              </Block>
            )}
            {responsibilities?.map((r) => (
              <Block key={r.title} title={r.title}>
                <List items={r.items} />
              </Block>
            ))}
            {cs.approach && <Block title="Approach">{cs.approach}</Block>}
            {cs.features && cs.features.length > 0 && (
              <Block title={cs.featuresLabel === "capabilities" ? "What it does" : "Features"}>
                <List items={cs.features} />
              </Block>
            )}
            {cs.outcome && <Block title="Outcome">{cs.outcome}</Block>}
            {cs.tools && cs.tools.length > 0 && (
              <Block title="Tools">
                <Tags items={cs.tools} />
              </Block>
            )}
            {cs.note && <p className="muted small">{cs.note}</p>}
            {cs.walkthrough && <Walkthrough {...cs.walkthrough} />}
          </div>
        </article>
      )}
    </dialog>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="cs-block">
      <h3>{title}</h3>
      {typeof children === "string" ? <p>{children}</p> : children}
    </section>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="Tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
