import { services, serviceAreas, type ServiceArea, type ServicePage } from "@/data/services";
import type { LocationPageType } from "@/lib/seo";

export type DynamicPageData =
  | { kind: "service"; service: ServicePage }
  | { kind: "location"; area: ServiceArea; type: LocationPageType };

export function resolveDynamicPage(slug: string): DynamicPageData | null {
  const service = services.find((item) => item.slug === slug);
  if (service) return { kind: "service", service };

  if (slug.startsWith("electrician-")) {
    const areaSlug = slug.replace("electrician-", "");
    const area = serviceAreas.find((item) => item.slug === areaSlug);
    if (area) return { kind: "location", area, type: "electrician" };
  }

  if (slug.startsWith("electrical-services-")) {
    const areaSlug = slug.replace("electrical-services-", "");
    const area = serviceAreas.find((item) => item.slug === areaSlug);
    if (area) return { kind: "location", area, type: "services" };
  }

  return null;
}
