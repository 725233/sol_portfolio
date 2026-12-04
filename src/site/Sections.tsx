import { useEffect, useRef, useState } from "react";
import { openProject, openRoom, Tags } from "./Overlays";
import { asset, experienceHref, homeHref } from "./paths";
import AboutIntro from "./AboutCreative";
import Toolkit from "./Toolkit";
import ThemeToggle from "./ThemeToggle";
import {
  certifications,
  graphicDesign,
  mailto,
  room,
  site,
  type Project,
} from "../data";

const links: { hash: string; href?: string; label: string }[] = [
  { hash: "", href: experienceHref("ai-solutions"), label: "AI Solutions" },
  { hash: "#experience", label: "Experience" },
  { hash: "", href: experienceHref("graphic-design"), label: "Design" },
  { hash: "#about", label: "About" },
  { hash: "#contact", label: "Contact" },
];

/* ───────────── Navigation ───────────── */

export function Nav({ solidAlways = false }: { solidAlways?: boolean }) {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`nav ${solid || solidAlways ? "is-solid" : ""} ${menu ? "is-open" : ""}`}>
      <a href={homeHref()} className="wordmark" onClick={() => setMenu(false)}>
        Sol Domingo
      </a>
      <ThemeToggle />
      <button
        type="button"
        className="menu-btn"
        aria-expanded={menu}
        aria-controls="nav-links"
        onClick={() => setMenu(!menu)}
      >
        {menu ? "Close" : "Menu"}
      </button>
      <nav id="nav-links" aria-label="Main">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href ?? (l.hash === "#contact" ? "#contact" : homeHref(l.hash))}
            onClick={() => setMenu(false)}
          >
            {l.label}
          </a>
        ))}
        <a className="nav-cv" href={asset(site.cvPath)} target="_blank" rel="noopener">
          CV
        </a>
      </nav>
    </header>
  );
}

/* ───────────── Work ───────────── */

export function ProjectRow({ p, flip }: { p: Project; flip: boolean }) {
  return (
    <article className={`row ${flip ? "row-flip" : ""}`}>
      <button
        type="button"
        className="row-visual"
        onClick={() => openProject(p.id)}
        aria-label={`Read the ${p.title} case study`}
      >
        {p.image ? (
          <img src={asset(p.image)} alt={p.imageAlt ?? ""} loading="lazy" width={1672} height={941} />
        ) : (
          <span className="row-placeholder" aria-hidden="true">
            {p.title}
          </span>
        )}
      </button>
      <div className="row-text">
        <p className="status">
          <span className={`dot ${p.status === "Live" ? "dot-live" : ""}`} aria-hidden="true" />
          {p.status ?? p.badge}
        </p>
        <h3>{p.title}</h3>
        <p className="row-result">{p.result}</p>
        <p className="muted">{p.summary}</p>
        <Tags items={p.tags} />
        <button type="button" className="link-btn" onClick={() => openProject(p.id)}>
          Read the case study
        </button>
      </div>
    </article>
  );
}

/* ───────────── Graphic design: the room and motion work ───────────── */

function RoomStage() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Unload the room when it scrolls away so the rest of the page stays fast.
  useEffect(() => {
    if (!on || !ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) {
          setOn(false);
          setLoaded(false);
        }
      },
      { rootMargin: "50% 0px" },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [on]);

  return (
    <div id="room" ref={ref} className="stage">
      {on ? (
        <>
          {!loaded && <p className="stage-loading">Turning the lights on…</p>}
          <iframe
            src={room.url}
            title={room.title}
            allow="fullscreen; autoplay; xr-spatial-tracking; accelerometer; gyroscope"
            allowFullScreen
            onLoad={() => setLoaded(true)}
          />
          <div className="stage-bar">
            <button type="button" className="btn btn-light btn-sm" onClick={openRoom}>
              Full screen
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOn(false)}>
              Stop
            </button>
          </div>
        </>
      ) : (
        <div className="stage-cover">
          <span className="stage-glyph" aria-hidden="true">
            福
          </span>
          <div className="stage-copy">
            <h3>{room.title}</h3>
            <p>{room.summary}</p>
            <div className="hero-actions">
              <button type="button" className="btn btn-gold" onClick={() => setOn(true)}>
                Start the room here
              </button>
              <button type="button" className="btn btn-ghost" onClick={openRoom}>
                Full screen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** The room and the motion work, shown on the Graphic Design page. */
export function DesignWork() {
  return (
    <section className="section wrap xp-section" aria-labelledby="design-work-title">
      <h2 id="design-work-title" className="xp-h2">
        The work
      </h2>
      <DesignBody />
    </section>
  );
}

function DesignBody() {
  return (
    <>
      <RoomStage />
      <Tags items={room.tags} />
      {graphicDesign.map((g) => (
        <figure key={g.title} className="motion">
          <video
            src={asset(g.video)}
            poster={asset(g.poster)}
            controls
            playsInline
            preload="none"
            aria-label={`${g.title}, ${g.tags[g.tags.length - 1]}`}
          />
          <figcaption>
            <p className="status">{g.kind}</p>
            <h3>{g.title}</h3>
            <p className="muted">{g.summary}</p>
            <Tags items={g.tags} />
          </figcaption>
        </figure>
      ))}
    </>
  );
}

/* ───────────── About, experience, toolkit, certificates ───────────── */

export function About() {
  return (
    <section id="about" className="section wrap" aria-labelledby="about-title">
      <AboutIntro />

      <Toolkit />

      <h3 className="sub-head" id="certifications">
        Certificates
      </h3>
      <ul className="certs">
        {certifications.map((c) => (
          <li key={c.title}>
            <div>
              <h4>{c.title}</h4>
              <p className="muted small">
                {[c.issuer, (c as { via?: string }).via, c.date].filter(Boolean).join(", ")}
              </p>
            </div>
            <div className="cert-links">
              <a href={asset(c.file)} target="_blank" rel="noopener">
                View certificate
              </a>
              {c.verifyUrl && (
                <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer">
                  Verify
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────────── Contact ───────────── */

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the mail link still works */
    }
  };
  return (
    <section id="contact" className="section contact wrap" aria-labelledby="contact-title">
      <div className="contact-card">
      <span className="contact-glow" aria-hidden="true" />
      <h2 id="contact-title">Let’s build something</h2>
      <p className="muted">
        Open to roles and projects in IT, e-commerce, automation and immersive design. Based in {site.location}.
      </p>
      <a className="contact-email" href={mailto()}>
        {site.contact.email.split("@")[0]}
        <wbr />@{site.contact.email.split("@")[1]}
      </a>
      <div className="contact-actions">
        <button type="button" className="btn btn-ghost btn-sm" onClick={copy} aria-live="polite">
          {copied ? "Email copied" : "Copy email"}
        </button>
        {site.contact.phoneDial && (
          <a className="btn btn-ghost btn-sm" href={`tel:${site.contact.phoneDial}`}>
            {site.contact.phoneDisplay}
          </a>
        )}
        {site.social.linkedin && (
          <a className="btn btn-ghost btn-sm" href={site.social.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        )}
        {site.social.github && (
          <a className="btn btn-ghost btn-sm" href={site.social.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        )}
        <a className="btn btn-gold btn-sm" href={asset(site.cvPath)} download>
          Download CV
        </a>
      </div>
      </div>
      <footer className="footer">
        <p className="available">
          <span className="available-dot" aria-hidden="true" />
          Available to work
        </p>
        <a className="muted small" href="#main">
          Back to the top
        </a>
      </footer>
    </section>
  );
}
