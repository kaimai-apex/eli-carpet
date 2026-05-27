import type { Metadata } from "next";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: `Privacy Policy — ${business.displayName}`,
};

export default function PrivacyPage() {
  return (
    <section className="section-padding">
      <div className="container-main max-w-3xl prose prose-lg">
        <h1 className="font-heading text-4xl font-bold text-primary mb-8">
          Privacy Policy
        </h1>
        <p className="text-muted">
          Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
        </p>

        <div className="space-y-6 text-muted mt-8">
          <section>
            <h2 className="font-heading text-xl font-bold text-primary">Information We Collect</h2>
            <p>
              When you submit an estimate request or contact form, we collect your name, email address, phone number, and any message you provide. We use this information solely to respond to your inquiry and provide our cleaning services.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-primary">SMS Communications</h2>
            <p>
              If you opt in to receive marketing text messages, {business.legalName} may send you promotional offers and service updates. Message frequency varies. Message and data rates may apply. Reply STOP to opt out at any time. Consent to receive marketing messages is not a condition of purchase.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-primary">How We Use Your Information</h2>
            <p>
              We use your information to provide estimates, schedule services, send confirmations, and — with your consent — send promotional communications. We do not sell your personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-primary">Contact</h2>
            <p>
              For privacy-related questions, contact us at{" "}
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
