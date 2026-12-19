import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { DEMO_URL } from "@/lib/links";

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/practice-management", label: "Practice" },
  { to: "/house-of-therapists", label: "Community" },
  { to: "/clinical-supervision", label: "Learning" },
  { to: "/about", label: "About" },
] as const;

const requestAccess = "https://app.getauradeck.com/request-access";
const signIn = "https://app.getauradeck.com/sign-in";

const themeFor = (p: string) =>
  p.startsWith("/practice") ? "theme-practice" : p.startsWith("/house") ? "theme-community" : p.startsWith("/clinical") ? "theme-learning" : p.startsWith("/about") ? "theme-about" : "theme-home";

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
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "active", "aria-current": "page" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <a className="pill pill-glass header-demo" href={DEMO_URL} target="_blank" rel="noopener noreferrer">
              Schedule a demo
            </a>
            <a className="pill pill-light header-beta" href={requestAccess}>
              Request beta access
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
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} className="mobile-link" onClick={() => setOpen(false)}>
                {l.label}
                <ArrowUpRight aria-hidden="true" size={20} />
              </Link>
            ))}
            <div className="mobile-nav-actions">
              <a className="pill pill-light" href={requestAccess}>
                Request beta access
              </a>
              <a className="pill pill-glass" href={DEMO_URL} target="_blank" rel="noopener noreferrer">
                Schedule a demo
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
