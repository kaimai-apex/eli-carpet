import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  Sofa,
  Layers,
  Gem,
  Droplets,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/lib/services";

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  Sofa,
  Layers,
  Gem,
  Droplets,
};

interface ServiceCardProps {
  service: Service;
  featured?: boolean;
}

export function ServiceCard({ service, featured = false }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || Sparkles;

  return (
    <Link
      href={`/services/${service.slug}`}
      className={`group block rounded-2xl overflow-hidden bg-white border border-stone/50 shadow-sm hover:shadow-md transition-shadow ${
        featured ? "md:col-span-2 md:grid md:grid-cols-2" : ""
      }`}
    >
      <div className={`relative ${featured ? "h-64 md:h-full" : "h-48"} overflow-hidden`}>
        <Image
          src={service.image}
          alt={service.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes={featured ? "50vw" : "33vw"}
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <Icon className="h-5 w-5" />
          </div>
          <h3 className="font-heading font-bold text-lg text-primary">
            {service.name}
          </h3>
        </div>
        <p className="text-muted text-sm leading-relaxed mb-4">
          {service.shortDescription}
        </p>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent group-hover:gap-2 transition-all">
          Learn more <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
