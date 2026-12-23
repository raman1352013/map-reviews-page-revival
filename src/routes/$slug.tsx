import { createFileRoute, getRouteApi, notFound } from "@tanstack/react-router";
import LocationPage from "@/components/LocationPage";
import NotFound from "@/components/NotFound";
import RouteError from "@/components/RouteError";
import ServicePage from "@/components/ServicePage";
import { images } from "@/data/business";
import { resolveDynamicPage } from "@/lib/dynamic-page";
import { getLocationMeta, getLocationSchemas, getServiceSchemas, seoHead } from "@/lib/seo";

export const Route = createFileRoute("/$slug")({
  loader: ({ params }) => {
    const page = resolveDynamicPage(params.slug);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return seoHead({
        title: "Page Not Found | Felix Electric",
        description: "The page you're looking for doesn't exist. Visit Felix Electric for licensed electrician service in Tucson, AZ.",
        path: "/404",
        noindex: true,
      });
    }
    if (loaderData.kind === "service") {
      return seoHead({
        title: loaderData.service.title,
        description: loaderData.service.metaDescription,
        path: `/${loaderData.service.slug}`,
        image: loaderData.service.image,
        schemas: getServiceSchemas(loaderData.service),
      });
    }
    const meta = getLocationMeta(loaderData.area, loaderData.type);
    const slug = loaderData.type === "electrician" ? `electrician-${loaderData.area.slug}` : `electrical-services-${loaderData.area.slug}`;
    return seoHead({
      title: meta.title,
      description: meta.description,
      path: `/${slug}`,
      image: images.hero,
      schemas: getLocationSchemas(loaderData.area, loaderData.type),
    });
  },
  component: DynamicPage,
  notFoundComponent: NotFound,
  errorComponent: RouteError,
});

function DynamicPage() {
  const data = getRouteApi("/$slug").useLoaderData();
  if (data.kind === "service") return <ServicePage service={data.service} />;
  return <LocationPage area={data.area} type={data.type} />;
}
