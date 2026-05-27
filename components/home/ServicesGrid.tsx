import Link from "next/link";
import { services } from "@/lib/services";
import { business } from "@/lib/business";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { Button } from "@/components/ui/button";

export function ServicesGrid() {
  const offered = services.filter((s) =>
    business.offeredServices.includes(s.slug as typeof business.offeredServices[number])
  );

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
              Our Services
            </h2>
            <p className="text-muted text-lg max-w-xl">
              From wall-to-wall carpets to hardwood floors and flagstone — we handle it all.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/services">View All Services</Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offered.map((service, i) => (
            <ServiceCard key={service.slug} service={service} featured={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
