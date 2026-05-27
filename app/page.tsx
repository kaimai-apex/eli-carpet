import { Hero } from "@/components/home/Hero";
import { ValuePillars } from "@/components/home/ValuePillars";
import { EstimateCalculator } from "@/components/shared/EstimateCalculator";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { BeforeAfterShowcase } from "@/components/home/BeforeAfterShowcase";
import { Advantage } from "@/components/home/Advantage";
import { ReviewsWall } from "@/components/home/ReviewsWall";
import { ServiceAreaMap } from "@/components/home/ServiceAreaMap";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValuePillars />
      <section className="section-padding bg-cream">
        <div className="container-main">
          <EstimateCalculator />
        </div>
      </section>
      <ServicesGrid />
      <BeforeAfterShowcase />
      <Advantage />
      <ReviewsWall />
      <ServiceAreaMap />
      <FinalCTA />
    </>
  );
}
