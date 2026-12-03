import { useEffect, useState } from "react";
import { About, Contact, Nav } from "./Sections";
import { IntroHero } from "./Board";
import Experience from "./Experience";
import ExperiencePage, { Missing } from "./ExperiencePage";
import { ProjectDialog, RoomViewer } from "./Overlays";
import { projects } from "../data";
import { go, readRoute, ROOT } from "./paths";

const HOME_TITLE = document.title;

export default function App() {
  const [path, setPath] = useState(location.pathname);
  const route = readRoute(path);

  // Links inside the site change page without reloading.
  useEffect(() => {
    const onNav = () => setPath(location.pathname);
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest("a");
      if (!a || a.target || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !url.pathname.startsWith(ROOT.pathname)) return;
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return; // files such as the CV
      if (url.pathname === location.pathname) return; // same page: let the browser scroll
      e.preventDefault();
      go(url.href);
    };
    window.addEventListener("sol:navigate", onNav);
    window.addEventListener("popstate", onNav);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("sol:navigate", onNav);
      window.removeEventListener("popstate", onNav);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // After a page change: go to the section in the address, or the top.
  useEffect(() => {
    if (route.page === "home") document.title = HOME_TITLE;
    const hash = location.hash;
    requestAnimationFrame(() => {
      const target = hash ? document.querySelector(hash) : null;
      if (target) target.scrollIntoView();
      else window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      if (!hash) (document.querySelector("h1") as HTMLElement | null)?.focus({ preventScroll: true });
    });
  }, [path]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <a href="#main" className="skip">
        Skip to the content
      </a>
      <Nav solidAlways={route.page !== "home"} />
      <main id="main">
        {route.page === "home" && (
          <>
            <IntroHero />
            <Experience />
            <About />
          </>
        )}
        {route.page === "experience" && <ExperiencePage id={route.id} />}
        {route.page === "missing" && <Missing />}
        <Contact />
      </main>
      <ProjectDialog projects={projects} />
      <RoomViewer />
    </>
  );
}
