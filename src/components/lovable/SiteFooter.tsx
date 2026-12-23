// Markup ported from the Lovable preview of this project.
import { Link, useRouterState } from "@tanstack/react-router";
import { QuietHourToggle } from "@/components/site/QuietHour";
import { FooterNewsletter } from "@/components/site/FooterNewsletter";
const themeFor = (p: string) =>
  p.startsWith("/practice") ? "theme-community" : p.startsWith("/house") ? "theme-practice" : p.startsWith("/clinical") ? "theme-practice" : p.startsWith("/about") ? "theme-about" : "theme-home";


export function SiteFooter() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className={`auradeck-scope ${themeFor(path)}`}>
      <footer className="site-footer">
        <div className="page-width site-footer-grid">
          <div className="footer-brand">
            <Link to="/" aria-label="Auradeck home" className="brand">
              <img src="/images/lovable/logo-mark.webp" width={168} height={124} alt="" />
              <span>Auradeck</span>
            </Link>
            <p>For the work behind the work.</p>
          </div>
          <nav aria-label="Footer" className="footer-col">
            <p className="eyebrow">Explore</p>
            <Link to="/">Home</Link>
            <Link to="/practice-management">Practice Management</Link>
            <Link to="/house-of-therapists">House of Therapists</Link>
            <Link to="/clinical-supervision">Professional Development</Link>
            <Link to="/about">About</Link>
          </nav>
          <div className="footer-col">
            <p className="eyebrow">Get started</p>
            <a href="https://app.getauradeck.com/request-access">Get early access</a>
            <a href="https://app.getauradeck.com/sign-in">Sign in</a>
            <a href="mailto:hello@getauradeck.com">hello@getauradeck.com</a>
            <a href="https://wa.me/918595909933">WhatsApp +91 85959 09933</a>
            <FooterNewsletter />
          </div>
          <div className="footer-bottom">
            <span>© 2026 Auradeck</span>
            <QuietHourToggle />
            <div>
              <a href="https://www.getauradeck.com/privacy">Privacy Policy</a>
              <a href="https://www.getauradeck.com/terms">Terms and Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
