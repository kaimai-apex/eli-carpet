import type { Metadata } from "next";
import { business } from "@/lib/business";
import { StarRating } from "@/components/shared/StarRating";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: `About Us — ${business.displayName}`,
  description: `Family-run carpet, upholstery, and antique rug cleaning on Frankford Ave in Mayfair/Holmesburg. Meet David, Tanner, Grant, and the ${business.displayName} team.`,
};

export default function AboutPage() {
  const techNames = business.knownTechs.join(", ");

  return (
    <>
      <section className="bg-primary text-white section-padding">
        <div className="container-main">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            About {business.displayName}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Family-run craftsmen on Frankford Ave — careful work, honest prices, and hours that fit your life.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main max-w-3xl">
          <div className="flex items-center gap-4 mb-8">
            <StarRating rating={business.googleRating} size="lg" />
            <span className="text-lg font-semibold text-primary">
              {business.googleRating} stars · {business.googleReviewCount} Google reviews
            </span>
          </div>

          <div className="prose prose-lg max-w-none text-muted space-y-6">
            <p>
              {business.displayName} is a family-run cleaning company based at {business.address.street} in Mayfair/Holmesburg. Led by {techNames}, our team has built a reputation for careful craftsmanship, fair pricing, and showing up when we say we will.
            </p>
            <p>
              We&apos;re open {business.hoursDisplay} because we know life doesn&apos;t stop on weekends. Whether you need carpet cleaning, upholstery refresh, antique rug care, or tough stain removal, we work around your schedule — including rental turnovers and home-sale prep.
            </p>
            <p>
              Our customers come back again and again — rental property owners who trust us with every turnover, homeowners preparing to sell, and neighbors who call around for quotes and find our prices the best by far. That kind of loyalty tells us we&apos;re doing something right.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {business.pillars.map((pillar) => (
              <div
                key={pillar.name}
                className="rounded-2xl bg-white p-6 border border-stone/50"
              >
                <h3 className="font-heading font-bold text-primary text-lg mb-2">
                  {pillar.name}
                </h3>
                <p className="text-muted text-sm">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-main">
          <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">
            The {business.displayName} Advantage
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {business.advantagePoints.map((point, i) => (
              <div key={i} className="text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white font-heading font-bold text-xl mx-auto mb-4">
                  {i + 1}
                </div>
                <p className="text-muted leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
