import { BeforeAfterSlider } from "@/components/shared/BeforeAfterSlider";

const showcases = [
  {
    before: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80",
    after: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    label: "Living Room Carpet",
  },
  {
    before: "https://images.unsplash.com/photo-1615874959472-d609969a20ed?w=800&q=80",
    after: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    label: "Hardwood Floors",
  },
  {
    before: "https://images.unsplash.com/photo-1555041467-a586c624ea98?w=800&q=80",
    after: "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80",
    label: "Upholstery",
  },
  {
    before: "https://images.unsplash.com/photo-1600166898405-da9535217816?w=800&q=80",
    after: "https://images.unsplash.com/photo-1600573472591-ee6981f50808?w=800&q=80",
    label: "Area Rugs",
  },
];

export function BeforeAfterShowcase() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
            See the Difference
          </h2>
          <p className="text-muted text-lg">
            Real results from real Northeast Philadelphia homes. Drag the slider to compare before and after.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {showcases.map((item) => (
            <div key={item.label}>
              <BeforeAfterSlider
                beforeSrc={item.before}
                afterSrc={item.after}
              />
              <p className="text-center font-semibold text-primary mt-3">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
