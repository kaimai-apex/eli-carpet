import type { Metadata } from "next";
import { business } from "@/lib/business";
import { BeforeAfterSlider } from "@/components/shared/BeforeAfterSlider";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: `Gallery — ${business.displayName}`,
  description: `Before and after photos of carpet, upholstery, and floor cleaning by ${business.displayName} in Northeast Philadelphia.`,
};

const galleryItems = [
  {
    before: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80",
    after: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    title: "Living Room Carpet — Mayfair",
  },
  {
    before: "https://images.unsplash.com/photo-1615874959472-d609969a20ed?w=800&q=80",
    after: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    title: "Hardwood Floors — Holmesburg",
  },
  {
    before: "https://images.unsplash.com/photo-1555041467-a586c624ea98?w=800&q=80",
    after: "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80",
    title: "Sectional Cleaning — Tacony",
  },
  {
    before: "https://images.unsplash.com/photo-1600166898405-da9535217816?w=800&q=80",
    after: "https://images.unsplash.com/photo-1600573472591-ee6981f50808?w=800&q=80",
    title: "Area Rug — Rhawnhurst",
  },
  {
    before: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    after: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80",
    title: "Flagstone Floors — NE Philly",
  },
  {
    before: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
    after: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
    title: "Staircase Carpet — Bustleton",
  },
];

export default function GalleryPage() {
  return (
    <>
      <section className="bg-primary text-white section-padding">
        <div className="container-main">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Our Work
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Before and after results from homes across Northeast Philadelphia. Drag the slider to see the transformation.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main grid md:grid-cols-2 gap-10">
          {galleryItems.map((item) => (
            <div key={item.title}>
              <BeforeAfterSlider
                beforeSrc={item.before}
                afterSrc={item.after}
              />
              <p className="font-semibold text-primary mt-3">{item.title}</p>
            </div>
          ))}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
