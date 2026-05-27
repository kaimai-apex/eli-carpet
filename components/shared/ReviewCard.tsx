import { StarRating } from "./StarRating";

interface ReviewCardProps {
  name: string;
  quote: string;
  location: string;
  stars: number;
}

export function ReviewCard({ name, quote, location, stars }: ReviewCardProps) {
  return (
    <article className="rounded-2xl bg-white p-6 shadow-sm border border-stone/50">
      <StarRating rating={stars} size="sm" className="mb-4" />
      <blockquote className="text-charcoal leading-relaxed mb-4">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <footer className="text-sm">
        <cite className="not-italic font-semibold text-primary">{name}</cite>
        <span className="text-muted"> · {location}</span>
      </footer>
    </article>
  );
}
