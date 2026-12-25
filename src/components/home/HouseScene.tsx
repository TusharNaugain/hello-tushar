import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { MaskedLines, Reveal } from "@/components/site/Reveal";

export function HouseScene() {
  return (
    <section className="house-scene relative overflow-hidden bg-linen text-ink" aria-labelledby="house">
      <div className="page-width pt-24 pb-10 sm:pt-32">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="eyebrow mb-6 text-butter">02 · Space for connection</p>
            <MaskedLines
              lines={["A place", "to belong."]}
              className="font-display text-[clamp(3.2rem,9vw,9rem)]"
            />
            <p className="house-lede">
              Practice can be solitary. The House is a professional community built around referrals,
              peer learning and the simple relief of being among people who understand the work.
            </p>
            <p className="house-tags">The Referral Circle · Peer learning · Shared perspectives</p>
            <div className="house-actions">
              <Link to="/house-of-therapists/join" className="pill pill-light">
                Join House of Therapists <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
          </div>
          <Reveal className="relative order-first">
            <figure className="house-photo">
              <img
                src="/images/house-of-therapists.webp"
                width={1200}
                height={2134}
                alt="A tall arched window in a terracotta wall, looking out on the sea under a half moon, with a single wooden chair beside it"
                loading="lazy"
              />
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
