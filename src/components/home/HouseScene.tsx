import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MaskedLines, Reveal } from "@/components/site/Reveal";

export function HouseScene() {
  return (
    <section className="house-scene relative overflow-hidden bg-linen text-ink" aria-labelledby="house">
      <div className="page-width pt-24 pb-10 sm:pt-32">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="eyebrow mb-6 text-butter">Door 02 · Connection · House of Therapists</p>
            <MaskedLines
              lines={["A place", "to belong."]}
              className="font-display text-[clamp(3.2rem,9vw,9rem)]"
            />
            <p className="house-lede">
              The House is a professional community built around
              referrals, peer learning and the simple relief of being among people who understand
              the work.
            </p>
            <div className="house-actions">
              <Link to="/house-of-therapists" className="pill pill-light">
                Enter the House <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
          </div>
          <Reveal className="relative">
            <Link to="/house-of-therapists" className="house-photo" aria-label="Visit House of Therapists">
              <img
                src="/images/house-chair-hill.webp"
                width={1672}
                height={941}
                alt="An empty armchair with a blanket and a stack of books on a grassy hillside under a blue sky"
                loading="lazy"
              />
              <span className="house-photo-badge">
                Visit the House <ArrowUpRight aria-hidden="true" size={16} />
              </span>
            </Link>
            <p className="house-photo-caption">
              Practice can be solitary.
              <br />
              <em>Understood.</em>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
