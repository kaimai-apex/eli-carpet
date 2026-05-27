"use client";

import dynamic from "next/dynamic";
import { business } from "@/lib/business";

const MapInner = dynamic(() => import("./ServiceAreaMapInner"), {
  ssr: false,
  loading: () => (
    <div className="h-[400px] rounded-2xl bg-stone animate-pulse flex items-center justify-center text-muted">
      Loading map...
    </div>
  ),
});

export function ServiceAreaMap() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
            Service Area
          </h2>
          <p className="text-muted text-lg">
            Proudly serving Northeast Philadelphia and Lower Bucks County.
          </p>
        </div>

        <MapInner />

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {business.serviceArea.map((area) => (
            <span
              key={area}
              className="rounded-full bg-accent/10 text-accent-dark px-4 py-2 text-sm font-medium"
            >
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
