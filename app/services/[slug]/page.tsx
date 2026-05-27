import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  Sofa,
  Layers,
  Gem,
  Droplets,
  Check,
  ArrowLeft,
  type LucideIcon,
} from "lucide-react";
import { business } from "@/lib/business";
import { services, getServiceBySlug, getServiceSlugs } from "@/lib/services";
import { EstimateCalculator } from "@/components/shared/EstimateCalculator";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Button } from "@/components/ui/button";

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  Sofa,
  Layers,
  Gem,
  Droplets,
};

export function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.name} — ${business.displayName}`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = iconMap[service.icon] || Sparkles;

  return (
    <>
      <section className="bg-primary text-white section-padding">
        <div className="container-main">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> All Services
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/20">
              <Icon className="h-7 w-7 text-accent" />
            </div>
            <h1 className="font-heading text-4xl md:text-5xl font-bold">
              {service.name}
            </h1>
          </div>
          <p className="text-white/80 text-lg max-w-2xl">
            {service.shortDescription}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden mb-8">
              <Image
                src={service.image}
                alt={service.name}
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
            <p className="text-muted leading-relaxed text-lg mb-8">
              {service.description}
            </p>
            <ul className="space-y-3">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-4">
              <Button asChild>
                <Link href="/estimate">Get Estimate</Link>
              </Button>
              <Button variant="outline" asChild>
                <a href={`tel:+1${business.phoneRaw}`}>Call Now</a>
              </Button>
            </div>
          </div>
          <EstimateCalculator />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-main">
          <h2 className="font-heading text-2xl font-bold text-primary mb-6">
            Other Services
          </h2>
          <div className="flex flex-wrap gap-3">
            {services
              .filter((s) => s.slug !== slug)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="rounded-full border border-stone px-4 py-2 text-sm font-medium hover:bg-accent/10 hover:border-accent transition-colors"
                >
                  {s.name}
                </Link>
              ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
