import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { LogoMark } from "./Logo";

export const navLinks = [
  { to: "/practice-management", label: "Practice Management" },
  { to: "/house-of-therapists", label: "House of Therapists" },
  { to: "/clinical-supervision", label: "Clinical Supervision" },
  { to: "/about", label: "About" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const solidHeader = scrolled || open;
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-linen focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-700",
          solidHeader ? "bg-ink/80 py-3 backdrop-blur-xl" : "py-6",
        )}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 text-linen sm:px-10">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Auradeck home">
            <LogoMark className="h-8 w-11" />
            <span className="font-display text-2xl tracking-tight">Auradeck</span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-[13px] tracking-wide text-linen/75 transition hover:text-linen"
                activeProps={{
                  className: "!text-linen underline underline-offset-8 decoration-butter",
                }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/beta-access"
              className="hidden rounded-full bg-linen px-5 py-2.5 text-[13px] font-semibold text-ink transition hover:bg-butter sm:inline-block"
            >
              Request beta access
            </Link>
            <Link
              to="/sign-in"
              className="rounded-full border border-linen/30 px-5 py-2.5 text-[13px] font-semibold text-linen transition hover:bg-linen/20"
            >
              Sign in
            </Link>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-linen/30 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-2.5 w-4">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-px w-4 bg-linen transition",
                    open && "top-1/2 rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px w-4 bg-linen transition",
                    open && "bottom-1/2 -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
        {open && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="h-[calc(100dvh-64px)] overflow-y-auto px-6 pb-10 pt-8 text-linen lg:hidden"
          >
            <ul className="space-y-1">
              {[
                { to: "/", label: "Home" },
                ...navLinks,
                { to: "/beta-access", label: "Beta access" },
              ].map((l, i) => (
                <li
                  key={l.to}
                  style={{ animation: `rise .7s ${i * 50}ms both cubic-bezier(.7,0,.2,1)` }}
                >
                  <Link
                    to={l.to}
                    className="block border-b border-linen/10 py-4 font-display text-4xl"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
