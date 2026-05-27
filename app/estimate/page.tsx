import type { Metadata } from "next";
import { Suspense } from "react";
import { business } from "@/lib/business";
import { EstimateCalculator } from "@/components/shared/EstimateCalculator";
import { EstimateFormWrapper } from "./EstimateFormWrapper";

export const metadata: Metadata = {
  title: `Get Instant Estimate — ${business.displayName}`,
  description: `Get a free instant estimate for carpet, upholstery, and floor cleaning in Northeast Philadelphia. ${business.phone}`,
};

export default function EstimatePage() {
  return (
    <>
      <section className="bg-primary text-white section-padding">
        <div className="container-main">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Get Your Instant Estimate
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Use our calculator for a ballpark price, then lock it in with your details. Final price confirmed in a 60-second visit — no hidden fees.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main grid lg:grid-cols-2 gap-12 items-start">
          <EstimateCalculator />
          <div className="rounded-3xl bg-white border border-stone/50 shadow-lg p-8">
            <h2 className="font-heading text-2xl font-bold text-primary mb-2">
              Lock This In
            </h2>
            <p className="text-muted mb-6">
              Submit your info and we&apos;ll confirm your estimate shortly.
            </p>
            <Suspense fallback={<div className="animate-pulse h-64 bg-stone rounded-xl" />}>
              <EstimateFormWrapper />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
