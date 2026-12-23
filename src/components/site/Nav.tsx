import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/practice-management", label: "Practice Management" },
  { to: "/house-of-therapists", label: "House of Therapists" },
  { to: "/clinical-supervision", label: "Professional Development" },
  { to: "/about", label: "About" },
] as const;

/** Header menu. Workshops & Events opens that section of the Learning page; Contact opens an email. */
type HeaderLink =
  | { to: "/" | "/practice-management" | "/house-of-therapists" | "/clinical-supervision" | "/about"; label: string; hash?: string }
  | { href: string; label: string };
const headerLinks: HeaderLink[] = [
  { to: "/", label: "Home" },
  { to: "/practice-management", label: "Practice Management" },
  { to: "/house-of-therapists", label: "House of Therapists" },
  { to: "/clinical-supervision", label: "Professional Development" },
  { to: "/about", label: "About" },
];

const requestAccess = "https://app.getauradeck.com/request-access";
const signIn = "https://app.getauradeck.com/sign-in";

const themeFor = (p: string) =>
  p.startsWith("/practice") ? "theme-community" : p.startsWith("/house") ? "theme-practice" : p.startsWith("/clinical") ? "theme-practice" : p.startsWith("/about") ? "theme-about" : "theme-home";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div className={cn("auradeck-scope", themeFor(path))}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-linen focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <header className={cn("site-header", scrolled && "is-solid", open && "is-open")}>
        <div className="site-header-bar page-width">
          <Link to="/" className="brand" aria-label="Auradeck home">
            <img src="/images/lovable/logo-mark.webp" width={168} height={124} alt="" />
            <span>Auradeck</span>
          </Link>
          <nav aria-label="Main" className="desktop-nav">
            {headerLinks.map((l) =>
              "href" in l ? (
                <a key={l.label} href={l.href}>
                  {l.label}
                </a>
              ) : (
                <Link
                  key={l.label}
                  to={l.to}
                  {...(l.hash ? { hash: l.hash } : {})}
                  activeOptions={{ includeHash: Boolean(l.hash), exact: l.to === "/" }}
                  activeProps={{ className: "active", "aria-current": "page" }}
                >
                  {l.label}
                </Link>
              ),
            )}
          </nav>
          <div className="header-actions">
            <a className="pill pill-light header-beta" href={requestAccess}>
              Get early access
            </a>
            <a className="pill pill-glass sign-in" href={signIn}>
              Sign in
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-menu" aria-label="Mobile navigation" className="mobile-nav page-width">
            {headerLinks.map((l) =>
              "href" in l ? (
                <a key={l.label} href={l.href} className="mobile-link" onClick={() => setOpen(false)}>
                  {l.label}
                  <ArrowUpRight aria-hidden="true" size={20} />
                </a>
              ) : (
                <Link key={l.label} to={l.to} {...(l.hash ? { hash: l.hash } : {})} className="mobile-link" onClick={() => setOpen(false)}>
                  {l.label}
                  <ArrowUpRight aria-hidden="true" size={20} />
                </Link>
              ),
            )}
            <div className="mobile-nav-actions">
              <a className="pill pill-light" href={requestAccess}>
                Get early access
              </a>
              <a className="pill pill-glass" href={signIn}>
                Sign in
              </a>
            </div>
          </nav>
        )}
      </header>
    </div>
  );
}
