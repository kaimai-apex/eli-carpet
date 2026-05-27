import type { Metadata } from "next";
import { business } from "@/lib/business";
import { services } from "@/lib/services";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { EstimateCalculator } from "@/components/shared/EstimateCalculator";
import { FAQ } from "@/components/shared/FAQ";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: `Services — ${business.displayName}`,
  description: `Professional carpet, upholstery, hardwood, rug, and tile cleaning in Northeast Philadelphia. ${business.phone}`,
};

const faqItems = [
  {
    question: "How long does carpet cleaning take?",
    answer: "Most residential carpet cleanings take 2-4 hours depending on home size. Carpets are typically dry enough to walk on within 4-6 hours.",
  },
  {
    question: "Do you move furniture?",
    answer: "We move lightweight furniture as part of our standard service. For heavy items like beds and dressers, we'll clean around them or move them with your permission.",
  },
  {
    question: "Are your cleaning products safe for pets and kids?",
    answer: "Yes. We use eco-friendly, non-toxic cleaning solutions that are safe for pets and children once dry.",
  },
  {
    question: "What areas do you serve?",
    answer: "We serve all of Northeast Philadelphia including Mayfair, Tacony, Holmesburg, and surrounding neighborhoods, plus Lower Bucks County.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-primary text-white section-padding">
        <div className="container-main">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Our Cleaning Services
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Professional carpet, upholstery, hardwood, and floor cleaning for Northeast Philadelphia homes.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} service={service} featured={i === 0} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-main max-w-2xl">
          <EstimateCalculator />
        </div>
      </section>

      <FAQ items={faqItems} />
      <FinalCTA />
    </>
  );
}
