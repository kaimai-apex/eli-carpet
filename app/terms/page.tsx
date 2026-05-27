import type { Metadata } from "next";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: `Terms of Service — ${business.displayName}`,
};

export default function TermsPage() {
  return (
    <section className="section-padding">
      <div className="container-main max-w-3xl prose prose-lg">
        <h1 className="font-heading text-4xl font-bold text-primary mb-8">
          Terms of Service
        </h1>
        <p className="text-muted">
          Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
        </p>

        <div className="space-y-6 text-muted mt-8">
          <section>
            <h2 className="font-heading text-xl font-bold text-primary">Services</h2>
            <p>
              {business.legalName} provides professional carpet, upholstery, hardwood floor, area rug, and tile & grout cleaning services in Northeast Philadelphia and surrounding areas. All estimates provided online are approximate and subject to confirmation during an on-site visit.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-primary">Scheduling & Cancellation</h2>
            <p>
              We ask for at least 24 hours notice for cancellations. Same-day service may be available subject to scheduling. We strive to arrive within the scheduled window and will communicate any delays.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-primary">Payment</h2>
            <p>
              Payment is due upon completion of service unless otherwise arranged. We accept cash, check, and major credit cards.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-primary">Satisfaction</h2>
            <p>
              Your satisfaction is our priority. If you are not happy with any aspect of our service, please contact us within 24 hours and we will make it right.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-primary">Contact</h2>
            <p>
              Questions about these terms? Contact us at{" "}
              <a href={`mailto:${business.email}`} className="text-accent">{business.email}</a>{" "}
              or call{" "}
              <a href={`tel:+1${business.phoneRaw}`} className="text-accent">{business.phone}</a>.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
