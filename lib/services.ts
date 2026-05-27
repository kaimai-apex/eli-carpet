export type ServiceSlug =
  | "carpet"
  | "upholstery"
  | "area-rug"
  | "antique-rug"
  | "stain-removal";

export interface Service {
  slug: ServiceSlug;
  name: string;
  shortDescription: string;
  description: string;
  icon: string;
  features: string[];
  image: string;
}

export const services: Service[] = [
  {
    slug: "carpet",
    name: "Carpet Cleaning",
    shortDescription:
      "Deep steam cleaning that removes dirt, stains, and odors from wall-to-wall carpets.",
    description:
      "Our professional carpet cleaning service uses hot water extraction to lift embedded dirt, pet stains, and allergens from your carpets. We treat high-traffic areas with extra care and leave your carpets fresh, soft, and dry enough to walk on within hours.",
    icon: "Sparkles",
    features: [
      "Hot water extraction (steam cleaning)",
      "Pet stain & odor treatment available",
      "Safe for kids and pets after drying",
      "Same-day and next-day service available",
    ],
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
  },
  {
    slug: "upholstery",
    name: "Upholstery Cleaning",
    shortDescription:
      "Revitalize sofas, chairs, and sectionals with gentle, effective cleaning.",
    description:
      "From living room furniture to dining chairs, we clean all types of upholstery fabrics. Our team identifies the right cleaning method for each material and removes everyday grime, spills, and odors without damaging your furniture.",
    icon: "Sofa",
    features: [
      "Sofas, sectionals, chairs & ottomans",
      "Fabric-safe cleaning solutions",
      "Stain pre-treatment included",
      "Competitive per-item pricing",
    ],
    image:
      "https://images.unsplash.com/photo-1555041467-a586c624ea98?w=800&q=80",
  },
  {
    slug: "area-rug",
    name: "Area Rug Cleaning",
    shortDescription:
      "Expert care for Oriental, Persian, and modern area rugs of all sizes.",
    description:
      "Area rugs need specialized handling. We clean wool, synthetic, and blended rugs with methods tailored to each fiber type. Whether it's a hallway runner or a large living room rug, we restore color and softness while protecting delicate fibers.",
    icon: "Layers",
    features: [
      "Oriental, Persian & modern rugs",
      "Pickup and delivery available",
      "Fringe and edge protection",
      "Pet odor neutralization",
    ],
    image:
      "https://images.unsplash.com/photo-1600166898405-da9535217816?w=800&q=80",
  },
  {
    slug: "antique-rug",
    name: "Antique Rug Cleaning",
    shortDescription:
      "Specialized care for heirloom and antique rugs — treated like our grandmother's.",
    description:
      "Antique and heirloom rugs deserve craftsman-level attention. We assess fiber type, dye stability, and construction before choosing the gentlest effective method. From Persian antiques to vintage wool pieces, we restore beauty without compromising delicate fibers.",
    icon: "Gem",
    features: [
      "Heirloom & antique rug specialists",
      "Fiber and dye-safe methods",
      "Hand-washing for delicate pieces",
      "Color restoration & fringe care",
    ],
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    slug: "stain-removal",
    name: "Stain Removal",
    shortDescription:
      "Targeted treatment for tough stains on carpets, rugs, and upholstery.",
    description:
      "Some stains need more than a standard clean. We identify the stain type — wine, pet accidents, grease, ink — and apply targeted pre-treatment before deep cleaning. Our careful approach lifts stubborn spots without damaging fibers or leaving residue.",
    icon: "Droplets",
    features: [
      "Pet, wine, grease & ink stains",
      "Pre-treatment before deep clean",
      "Safe for carpets, rugs & upholstery",
      "Spot treatment or whole-room service",
    ],
    image:
      "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=800&q=80",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServiceSlugs(): ServiceSlug[] {
  return services.map((s) => s.slug);
}
