/**
 * Where the site lives. Works at soldomingo.net/ and in previews,
 * because it is worked out from where the built script was loaded.
 */
export const ROOT = import.meta.env.DEV ? new URL("/", location.href) : new URL("../", import.meta.url);

/** Full URL for a file in /public, e.g. asset("projects/x.webp"). */
export const asset = (p: string) => (p ? new URL(p, ROOT).href : p);

/** Page addresses. */
export const homeHref = (hash = "") => ROOT.pathname + hash;
export const experienceHref = (id: string) => `${ROOT.pathname}experience/${id}`;

/** Which page the current address points to. */
export function readRoute(pathname: string): { page: "home" } | { page: "experience"; id: string } | { page: "missing" } {
  const rel = pathname.startsWith(ROOT.pathname) ? pathname.slice(ROOT.pathname.length) : pathname.replace(/^\//, "");
  if (rel === "" || rel === "index.html") return { page: "home" };
  const m = rel.match(/^experience\/([\w-]+)\/?$/);
  if (m) return { page: "experience", id: m[1] };
  return { page: "missing" };
}

/** Move to another page of the site without a full reload. */
export function go(href: string) {
  const url = new URL(href, location.href);
  history.pushState(null, "", url.pathname + url.hash);
  window.dispatchEvent(new Event("sol:navigate"));
}
