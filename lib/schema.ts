import { business } from "./business";
import { services } from "./services";
import { testimonials } from "./testimonials";

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.displayName,
    legalName: business.legalName,
    description: business.metaDescription,
    url: business.url,
    telephone: business.phone,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.lat,
      longitude: business.geo.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "05:00",
        closes: "22:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.googleRating,
      reviewCount: business.googleReviewCount,
      bestRating: 5,
    },
    areaServed: business.serviceArea.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    priceRange: "$$",
  };
}

export function generateServiceSchemas() {
  return services.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@type": "LocalBusiness",
      name: business.displayName,
    },
    areaServed: business.serviceArea,
    url: `${business.url}/services/${service.slug}`,
  }));
}

export function generateReviewSchemas() {
  return testimonials.slice(0, 6).map((t) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    author: { "@type": "Person", name: t.name },
    reviewRating: {
      "@type": "Rating",
      ratingValue: t.stars,
      bestRating: 5,
    },
    reviewBody: t.quote,
    itemReviewed: {
      "@type": "LocalBusiness",
      name: business.displayName,
    },
  }));
}

export function generateAllSchemas() {
  return [
    generateLocalBusinessSchema(),
    ...generateServiceSchemas(),
    ...generateReviewSchemas(),
  ];
}
