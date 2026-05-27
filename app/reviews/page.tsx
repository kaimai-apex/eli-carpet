import type { Metadata } from "next";
import { business } from "@/lib/business";
import { testimonials } from "@/lib/testimonials";
import { ReviewCard } from "@/components/shared/ReviewCard";
import { StarRating } from "@/components/shared/StarRating";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: `Reviews — ${business.displayName}`,
  description: `Read ${business.googleReviewCount} Google reviews for ${business.displayName}. ${business.googleRating} stars serving Northeast Philadelphia.`,
};

export default function ReviewsPage() {
  return (
    <>
      <section className="bg-primary text-white section-padding">
        <div className="container-main text-center">
          <StarRating rating={business.googleRating} size="lg" className="justify-center mb-4" />
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Customer Reviews
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            {business.googleRating} stars from {business.googleReviewCount} Google reviews. Here&apos;s what Northeast Philadelphia homeowners are saying.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <ReviewCard key={i} {...t} />
          ))}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
