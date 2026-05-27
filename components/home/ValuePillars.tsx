import { MapPin, DollarSign, CalendarCheck } from "lucide-react";
import { business } from "@/lib/business";

const pillarIcons = [MapPin, DollarSign, CalendarCheck];

export function ValuePillars() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
            Why Northeast Philly Trusts Us
          </h2>
          <p className="text-muted text-lg">
            Local, fair, and reliable — that&apos;s how we&apos;ve earned {business.googleReviewCount} five-star reviews.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {business.pillars.map((pillar, i) => {
            const Icon = pillarIcons[i] || MapPin;
            return (
              <div
                key={pillar.name}
                className="rounded-2xl bg-white p-8 border border-stone/50 shadow-sm text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent mx-auto mb-5">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="font-heading text-xl font-bold text-primary mb-3">
                  {pillar.name}
                </h3>
                <p className="text-muted leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
