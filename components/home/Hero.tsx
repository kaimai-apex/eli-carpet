import Link from "next/link";
import Image from "next/image";
import { business } from "@/lib/business";
import { Button } from "@/components/ui/button";
import { PhoneButton } from "@/components/shared/PhoneButton";
import { TrustStrip } from "./TrustStrip";

export function Hero() {
  return (
    <section className="relative bg-primary text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <Image
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&q=80"
          alt="Professional carpet cleaning"
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />

      <div className="container-main relative section-padding">
        <div className="max-w-3xl">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-4">
            {business.tagline}
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            {business.hero.h1}
          </h1>
          <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-8 max-w-2xl">
            {business.hero.sub}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild>
              <Link href="/estimate">{business.hero.ctaPrimary}</Link>
            </Button>
            <PhoneButton size="lg" variant="phone" />
          </div>
        </div>

        <div className="mt-12">
          <TrustStrip variant="dark" />
        </div>
      </div>
    </section>
  );
}
