import { Link } from "@tanstack/react-router";
import { LogoMark } from "./Logo";
import { navLinks } from "./Nav";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-linen grain">
      <div className="mx-auto grid max-w-[1600px] gap-14 px-5 py-20 sm:px-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="h-11 w-14" />
            <span className="font-display text-4xl">Auradeck</span>
          </div>
          <p className="mt-6 max-w-sm font-display text-3xl italic text-linen/80">For the work behind the work.</p>
          <p className="eyebrow mt-8 text-sage">Technology · Connection · Growth</p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-5 text-linen/50">Explore</p>
          <ul className="space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}><Link to={l.to} className="text-linen/80 hover:text-butter">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-5 text-linen/50">Begin</p>
          <ul className="space-y-3 text-sm">
            <li><Link to="/beta-access" className="text-linen/80 hover:text-butter">Request beta access</Link></li>
            <li><Link to="/privacy" className="text-linen/80 hover:text-butter">Privacy Policy</Link></li>
            <li><Link to="/terms" className="text-linen/80 hover:text-butter">Terms and Conditions</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-linen/10">
        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-2 px-5 py-6 text-xs text-linen/50 sm:flex-row sm:px-10">
          <span>© {new Date().getFullYear()} Auradeck. An ecosystem for therapists.</span>
          <span>Private review prototype — not the live product.</span>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none select-none px-5 font-display text-[22vw] leading-[0.75] text-linen/[0.04]">Auradeck</p>
    </footer>
  );
}
