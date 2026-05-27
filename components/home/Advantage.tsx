import { business } from "@/lib/business";

export function Advantage() {
  return (
    <section className="section-padding bg-primary text-white">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            The {business.displayName} Advantage
          </h2>
          <p className="text-white/80 text-lg">
            What sets us apart from the big national chains.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {business.advantagePoints.map((point, i) => (
            <div key={i} className="relative">
              <span className="font-heading text-6xl font-bold text-accent/30 absolute -top-4 -left-2">
                {i + 1}
              </span>
              <div className="relative pt-8 pl-4">
                <p className="text-white/90 leading-relaxed text-lg">{point}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
