import Link from "next/link";
import { business } from "@/lib/business";
import { Button } from "@/components/ui/button";
import { PhoneButton } from "@/components/shared/PhoneButton";

export function FinalCTA() {
  return (
    <section className="section-padding bg-accent/10">
      <div className="container-main">
        <div className="rounded-3xl bg-primary text-white p-10 md:p-16 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Ready for Cleaner Carpets?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Get an instant estimate online or call us today. We&apos;re available 7 days a week across Northeast Philadelphia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/estimate">Get Instant Estimate</Link>
            </Button>
            <PhoneButton size="lg" variant="phone" />
          </div>
        </div>
      </div>
    </section>
  );
}
