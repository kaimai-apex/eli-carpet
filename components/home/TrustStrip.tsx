import { Shield, Star, Clock, Award } from "lucide-react";
import { business } from "@/lib/business";
import { StarRating } from "@/components/shared/StarRating";

interface TrustStripProps {
  variant?: "light" | "dark";
}

export function TrustStrip({ variant = "light" }: TrustStripProps) {
  const isDark = variant === "dark";

  const items = [
    {
      icon: Star,
      label: `${business.googleRating} Google Rating`,
      sub: `${business.googleReviewCount} reviews`,
    },
    {
      icon: Shield,
      label: "Licensed & Insured",
      sub: "Fully protected",
    },
    {
      icon: Clock,
      label: "7 Days a Week",
      sub: business.hoursDisplay,
    },
    {
      icon: Award,
      label: "Family-Run",
      sub: "Frankford Ave local",
    },
  ];

  return (
    <div
      className={`grid grid-cols-2 lg:grid-cols-4 gap-4 ${
        isDark ? "text-white" : "text-charcoal"
      }`}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className={`flex items-center gap-3 rounded-2xl p-4 ${
            isDark ? "bg-white/10 backdrop-blur-sm" : "bg-white border border-stone/50 shadow-sm"
          }`}
        >
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              isDark ? "bg-accent/20 text-accent" : "bg-accent/10 text-accent"
            }`}
          >
            <item.icon className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-sm">{item.label}</p>
            <p className={`text-xs ${isDark ? "text-white/70" : "text-muted"}`}>
              {item.sub}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TrustStripWithRating() {
  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
          <StarRating rating={business.googleRating} size="lg" />
          <p className="text-lg font-semibold text-primary">
            {business.googleRating} stars from {business.googleReviewCount} Google reviews
          </p>
        </div>
        <TrustStrip />
      </div>
    </section>
  );
}
