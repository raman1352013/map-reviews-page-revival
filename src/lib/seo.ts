import { business, images } from "@/data/business";
import { generalFaqs, reviews, type ServiceArea, type ServicePage } from "@/data/services";

const siteUrl = "https://www.felixelectricllc.com";
export type LocationPageType = "electrician" | "services";

export const electricianSchema = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  name: business.name,
  telephone: business.phone,
  email: business.email,
  url: siteUrl,
  hasMap: business.mapsUrl,
  sameAs: [business.mapsUrl],
  image: images.hero,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: business.city,
    addressRegion: business.stateShort,
    postalCode: "85701",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 32.2226, longitude: -110.9747 },
  areaServed: ["Tucson", "Marana", "Oro Valley", "Sahuarita", "Green Valley", "Catalina", "Vail", "South Tucson", "Casas Adobes"],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "19:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "17:00" },
  ],
  aggregateRating: { "@type": "AggregateRating", ratingValue: business.rating, reviewCount: business.reviewCount },
};

export const generalFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: generalFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export const homeSchemas = [electricianSchema, generalFaqSchema];

export const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  name: business.name,
  aggregateRating: { "@type": "AggregateRating", ratingValue: business.rating, reviewCount: business.reviewCount },
  review: reviews.map((review) => ({
    "@type": "Review",
    author: { "@type": "Person", name: review.name },
    reviewRating: { "@type": "Rating", ratingValue: review.rating },
    reviewBody: review.text,
  })),
};

export function getServiceSchemas(service: ServicePage) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: service.shortTitle,
      provider: {
        "@type": "Electrician",
        name: business.name,
        telephone: business.phone,
        address: { "@type": "PostalAddress", addressLocality: "Tucson", addressRegion: "AZ", postalCode: "85701", addressCountry: "US" },
      },
      areaServed: { "@type": "City", name: "Tucson" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
        { "@type": "ListItem", position: 3, name: service.shortTitle, item: `${siteUrl}/${service.slug}` },
      ],
    },
  ];
}

export function getLocationMeta(area: ServiceArea, type: LocationPageType) {
  const isElectrician = type === "electrician";
  const title = isElectrician
    ? area.slug === "tucson-az"
      ? "Electrician Tucson, AZ | Felix Electric LLC"
      : area.slug === "oro-valley-az"
        ? "Electrician Oro Valley, AZ | Felix Electric LLC"
        : `Electrician ${area.name}, AZ | Felix Electric LLC`
    : `Electrical Services ${area.name} AZ | Felix Electric`;
  const description = isElectrician
    ? area.slug === "tucson-az"
      ? "Need a reliable electrician in Tucson, AZ? Felix Electric provides residential and commercial electrical repairs, installations and electrical upgrades. Call today."
      : area.slug === "oro-valley-az"
        ? "Looking for an electrician in Oro Valley, AZ? Explore residential and commercial electrical services, repairs and installations from Felix Electric."
        : `Need a licensed electrician in ${area.name}, AZ? Felix Electric provides residential and commercial electrical repairs, panel upgrades and installations. Call (520) 929-0296.`
    : `Electrical services in ${area.name}, AZ — wiring, lighting, panel repair & upgrades, inspections & emergency service. Licensed ROC #329844. Call (520) 929-0296.`;
  return { title, description };
}

export function getLocationSchemas(area: ServiceArea, type: LocationPageType) {
  const slug = type === "electrician" ? `electrician-${area.slug}` : `electrical-services-${area.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Electrician",
      name: business.name,
      telephone: business.phone,
      areaServed: { "@type": "City", name: area.name },
      address: { "@type": "PostalAddress", addressLocality: area.name, addressRegion: "AZ", addressCountry: "US" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Service Areas", item: `${siteUrl}/service-areas` },
        { "@type": "ListItem", position: 3, name: `${area.name}, AZ`, item: `${siteUrl}/${slug}` },
      ],
    },
  ];
}

interface HeadInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  schemas?: object[];
  noindex?: boolean;
}

export function seoHead(input: HeadInput) {
  const url = `${siteUrl}${input.path}`;
  return {
    meta: [
      { title: input.title },
      { name: "description", content: input.description },
      { property: "og:title", content: input.title },
      { property: "og:description", content: input.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: input.title },
      { name: "twitter:description", content: input.description },
      ...(input.image ? [
        { property: "og:image", content: input.image },
        { name: "twitter:image", content: input.image },
      ] : []),
      ...(input.noindex ? [{ name: "robots", content: "noindex, nofollow" }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
    ...(input.schemas?.length ? {
      scripts: input.schemas.map((schema) => ({ type: "application/ld+json", children: JSON.stringify(schema) })),
    } : {}),
  };
}
