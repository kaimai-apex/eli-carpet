import Link from "next/link";
import { testimonials } from "@/lib/testimonials";
import { ReviewCard } from "@/components/shared/ReviewCard";
import { Button } from "@/components/ui/button";

export function ReviewsWall({ limit = 6 }: { limit?: number }) {
  const displayed = testimonials.slice(0, limit);

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
              What Our Customers Say
            </h2>
            <p className="text-muted text-lg">
              Real reviews from real Northeast Philadelphia homeowners.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/reviews">Read All Reviews</Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((t, i) => (
            <ReviewCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
