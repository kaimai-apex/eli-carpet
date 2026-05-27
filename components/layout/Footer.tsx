import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { business } from "@/lib/business";
import { telLink } from "@/lib/utils";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="container-main section-padding">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h3 className="font-heading font-bold text-xl mb-4">
              {business.displayName}
            </h3>
            <p className="text-white/80 text-sm leading-relaxed mb-4">
              {business.tagline}. Family-owned carpet, upholstery, and floor
              cleaning serving Northeast Philadelphia and Lower Bucks County.
            </p>
            <p className="text-sm text-white/60">{business.license}</p>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link href="/services" className="hover:text-accent transition-colors">Services</Link></li>
              <li><Link href="/estimate" className="hover:text-accent transition-colors">Get Estimate</Link></li>
              <li><Link href="/gallery" className="hover:text-accent transition-colors">Gallery</Link></li>
              <li><Link href="/reviews" className="hover:text-accent transition-colors">Reviews</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Service Area</h4>
            <ul className="space-y-1 text-sm text-white/80">
              {business.serviceArea.slice(0, 6).map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
                <span>
                  {business.address.street}<br />
                  {business.address.city}, {business.address.state} {business.address.zip}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <a href={telLink(business.phoneRaw)} className="hover:text-accent transition-colors">
                  {business.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-accent" />
                <span>{business.hoursDisplay}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col sm:flex-row justify-between gap-4 text-sm text-white/60">
          <p>&copy; {currentYear} {business.legalName}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-accent transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-accent transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
