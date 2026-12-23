import { seoHead } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, MapPin, ChevronRight, Zap } from 'lucide-react';
import { business } from '@/data/business';
import { serviceAreas } from '@/data/services';
import CTASection from '@/components/CTASection';

export default function ServiceAreasIndex() {
  return (
    <>

<section className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16">
        <div className="absolute inset-0 bg-linear-to-b from-card to-background" />
        <div className="relative container-x text-center">
          <span className="eyebrow"><MapPin className="h-3.5 w-3.5" /> Service Areas</span>
          <h1 className="mt-5 font-display text-4xl font-extrabold text-foreground md:text-5xl">
            Electrical Service Areas in Tucson & Southern Arizona
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Proudly serving Tucson and all surrounding communities across Pima County. Click your area for local service information and response times.
          </p>
          <a href={`tel:${business.phoneRaw}`} className="btn-call-lg mt-8">
            <Phone className="h-5 w-5" /> Call {business.phoneDisplay}
          </a>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {serviceAreas.map((area) => (
              <Link key={area.slug} to="/$slug" params={{ slug: `electrician-${area.slug}` }} className="card group flex items-center justify-between">
                <div>
                  <div className="font-display text-lg font-bold text-foreground group-hover:text-primary-bright">{area.name}</div>
                  <div className="text-sm text-subtle">{area.county} · {area.distance}</div>
                </div>
                <ChevronRight className="h-5 w-5 text-faint group-hover:text-primary-bright" />
              </Link>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-border bg-card/50 p-8">
            <h2 className="font-display text-2xl font-extrabold text-foreground">
              Tucson Neighborhoods & Southern Arizona Coverage
            </h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Dispatched directly from our Tucson hub, our licensed electricians (AZ ROC #329844) serve homeowners and businesses across Pima County—including{' '}
              <strong className="text-foreground">Catalina Foothills, Bear Canyon, Tanque Verde, Rita Ranch, Tucson Estates, Drexel Heights, and Arivaca</strong>.
              We coordinate permits and meter disconnects directly with Tucson Electric Power (TEP) and TRICO Electric Cooperative for fast, code-compliant service.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a href={`tel:${business.phoneRaw}`} className="btn-call">
                <Phone className="h-4 w-4" /> Call {business.phoneDisplay}
              </a>
              <Link to="/$slug" params={{ slug: "electrician-tucson-az" }} className="text-sm font-semibold text-primary-bright hover:underline">
                View Tucson Hub Services →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

export const Route = createFileRoute("/service-areas")({
  head: () => seoHead({ title: 'Service Areas | Electrician Tucson & Southern Arizona | Felix Electric', description: 'Felix Electric serves Tucson, Marana, Oro Valley, Sahuarita, Green Valley, Catalina, Vail & more. Find your area and call (520) 929-0296 for electrical service.', path: '/service-areas' }),
  component: ServiceAreasIndex,
});
