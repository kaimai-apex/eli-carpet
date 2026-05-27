import type { Metadata } from "next";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { business } from "@/lib/business";
import { telLink } from "@/lib/utils";
import { ContactForm } from "@/components/shared/ContactForm";
import { ServiceAreaMap } from "@/components/home/ServiceAreaMap";

export const metadata: Metadata = {
  title: `Contact — ${business.displayName}`,
  description: `Contact ${business.displayName} for carpet and floor cleaning in Northeast Philadelphia. Call ${business.phone} or send us a message.`,
};

const dayLabels: Record<string, string> = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-primary text-white section-padding">
        <div className="container-main">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Contact Us
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Ready to schedule? Call us directly or send a message — we respond quickly.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary mb-6">
              Get in Touch
            </h2>
            <ul className="space-y-5 mb-8">
              <li className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-primary">Phone</p>
                  <a href={telLink(business.phoneRaw)} className="text-accent hover:underline">
                    {business.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-primary">Email</p>
                  <a href={`mailto:${business.email}`} className="text-accent hover:underline">
                    {business.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-primary">Address</p>
                  <p className="text-muted">
                    {business.address.street}<br />
                    {business.address.city}, {business.address.state} {business.address.zip}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-primary">Hours</p>
                  <ul className="text-muted text-sm space-y-1">
                    {Object.entries(business.hours).map(([day, hours]) => (
                      <li key={day}>
                        <span className="font-medium">{dayLabels[day]}:</span> {hours}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl bg-white border border-stone/50 shadow-lg p-8">
            <h2 className="font-heading text-2xl font-bold text-primary mb-6">
              Send a Message
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>

      <ServiceAreaMap />
    </>
  );
}
