import { Link } from "@tanstack/react-router";
import {
  Phone, ChevronRight, Star, ShieldCheck, Clock, MapPin, ArrowRight, Zap, CheckCircle2,
} from 'lucide-react';
import { business, images } from '@/data/business';
import { services, serviceAreas, reviews } from '@/data/services';
import type { ServiceArea } from '@/data/services';
import CTASection from '@/components/CTASection';
import { useReveal } from '@/hooks/useReveal';

export default function LocationPage({ area, type }: { area: ServiceArea; type: 'electrician' | 'services' }) {
  const reveal = useReveal();
  const slug = type === 'electrician' ? `electrician-${area.slug}` : `electrical-services-${area.slug}`;
  const isElectrician = type === 'electrician';

  const title = isElectrician
    ? area.slug === 'tucson-az'
      ? 'Electrician Tucson, AZ | Felix Electric LLC'
      : area.slug === 'oro-valley-az'
        ? 'Electrician Oro Valley, AZ | Felix Electric LLC'
        : `Electrician ${area.name}, AZ | Felix Electric LLC`
    : `Electrical Services ${area.name} AZ | Felix Electric`;
  const h1 = isElectrician
    ? area.slug === 'tucson-az'
      ? 'Professional Electrician in Tucson, AZ'
      : area.slug === 'oro-valley-az'
        ? 'Electrician Serving Oro Valley, AZ'
        : `Electrician in ${area.name}, AZ`
    : `Electrical Services in ${area.name}, AZ`;
  const metaDesc = isElectrician
    ? area.slug === 'tucson-az'
      ? 'Need a reliable electrician in Tucson, AZ? Felix Electric provides residential and commercial electrical repairs, installations and electrical upgrades. Call today.'
      : area.slug === 'oro-valley-az'
        ? 'Looking for an electrician in Oro Valley, AZ? Explore residential and commercial electrical services, repairs and installations from Felix Electric.'
        : `Need a licensed electrician in ${area.name}, AZ? Felix Electric provides residential and commercial electrical repairs, panel upgrades and installations. Call (520) 929-0296.`
    : `Electrical services in ${area.name}, AZ — wiring, lighting, panel repair & upgrades, inspections & emergency service. Licensed ROC #329844. Call (520) 929-0296.`;

  const exactReviews = reviews.filter((r) => r.area.includes(area.name));
  const otherReviews = reviews.filter((r) => !r.area.includes(area.name));
  const localReviews = [...exactReviews, ...otherReviews].slice(0, 3);
  const nearbyAreas = serviceAreas.filter((a) => a.slug !== area.slug).slice(0, 4);

  const localSchema = {
    '@context': 'https://schema.org',
    '@type': 'Electrician',
    name: business.name,
    telephone: business.phone,
    areaServed: { '@type': 'City', name: area.name },
    address: {
      '@type': 'PostalAddress',
      addressLocality: area.name,
      addressRegion: 'AZ',
      addressCountry: 'US',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.felixelectricllc.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Service Areas',
        item: 'https://www.felixelectricllc.com/service-areas',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${area.name}, AZ`,
        item: `https://www.felixelectricllc.com/${slug}`,
      },
    ],
  };

  return (
    <>

{/* HERO */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="absolute inset-0">
          <img src={images.hero} alt={images.heroAlt} className="h-full w-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-linear-to-r from-background via-background/92 to-background/50" />
          <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-background/70" />
        </div>
        <div className="relative container-x">
          <nav className="flex items-center gap-2 text-xs text-subtle mb-5">
            <Link to="/" className="hover:text-primary-bright">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/service-areas" className="hover:text-primary-bright">Service Areas</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary-bright">{area.name}</span>
          </nav>
          <div className="max-w-2xl">
            <span className="eyebrow"><MapPin className="h-3.5 w-3.5" /> {area.county} · {area.distance} from Tucson</span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-foreground md:text-5xl">
              {h1}
            </h1>
            <p className="mt-5 text-lg text-foreground-soft">{area.description}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href={`tel:${business.phoneRaw}`} className="btn-call-lg">
                <Phone className="h-5 w-5" /> Call {business.phoneDisplay}
              </a>
              <Link to="/contact" className="btn-outline">
                Get a Free Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary-bright" /> Licensed & Insured</span>
              <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary-bright" /> Same-Day Service</span>
              <span className="flex items-center gap-2"><Star className="h-4 w-4 text-rating" fill="currentColor" /> {business.rating} Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="section-pad">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-extrabold text-foreground md:text-3xl">
              Your Trusted {area.name} Electrician
            </h2>
            <div className="mt-5 space-y-4 text-foreground-soft leading-relaxed">
              {area.uniqueParagraphs ? (
                area.uniqueParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))
              ) : (
                <>
                  <p>
                    Felix Electric is proud to serve {area.name} and the surrounding communities in {area.county}.
                    As a locally owned electrical company based in Tucson, we understand the unique needs of
                    {area.name} homeowners and businesses — from the desert climate's impact on outdoor
                    electrical systems to the older wiring found in many area homes.
                  </p>
                  <p>
                    {isElectrician
                      ? `When you search for an electrician in ${area.name}, you want someone who's licensed, insured, and stands behind their work. That's exactly what you get with Felix Electric. We handle everything from simple outlet repairs to complete panel upgrades, and we respond fast because we know electrical issues can't wait.`
                      : `Our electrical services in ${area.name} cover the full range of residential and commercial needs — wiring, lighting, panel upgrades, EV charger installation, safety inspections, and 24/7 emergency repair. Every job is done to current NEC and local code, with upfront pricing and a workmanship guarantee.`}
                  </p>
                  <p>
                    We're just {area.distance} from central Tucson, which means we can often reach your
                    {area.name} home or business the same day you call. Contact us at (520) 929-0296 and
                    let's get your electrical project handled.
                  </p>
                </>
              )}
            </div>

            {area.subdivisions && area.subdivisions.length > 0 && (
              <div className="mt-8 rounded-2xl border border-border bg-card/40 p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary-bright">
                  <MapPin className="h-4 w-4" />
                  Neighborhoods & Communities Served in {area.name}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {area.subdivisions.map((sub, idx) => (
                    <span key={idx} className="rounded-lg border border-input bg-secondary/80 px-3 py-1 text-xs font-medium text-foreground-soft">
                      {sub}
                    </span>
                  ))}
                </div>
                {area.utility && (
                  <div className="mt-4 border-t border-border/80 pt-3 text-xs text-subtle">
                    <span className="font-semibold text-foreground-soft">Local Electric Utility:</span> {area.utility} — We coordinate meter disconnects, safety inspections, and municipal permits.
                  </div>
                )}
              </div>
            )}

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                'Licensed & Insured (AZ ROC #329844)',
                'Upfront, Flat-Rate Pricing',
                'Same-Day & Emergency Service',
                'Workmanship Guarantee',
                'Clean, Professional Crew',
                `${business.yearsServing}+ Years in Southern Arizona`,
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-foreground-soft">
                  <CheckCircle2 className="h-5 w-5 text-primary-bright shrink-0" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <img src={images.portrait} alt={images.portraitAlt} className="w-full rounded-2xl object-cover shadow-card" loading="lazy" />
            <img src={images.fusebox} alt={images.fuseboxAlt} className="w-full rounded-2xl object-cover shadow-card" loading="lazy" />
          </div>
        </div>
      </section>

      {/* SERVICES OFFERED */}
      <section className="section-pad bg-card/30">
        <div className="container-x">
          <div ref={reveal.ref} className={`reveal ${reveal.visible ? 'is-visible' : ''} text-center`}>
            <span className="eyebrow"><Zap className="h-3.5 w-3.5" /> Services in {area.name}</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">
              Electrical Services in {area.name}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              We offer the full range of electrical services to {area.name} residents and businesses.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link key={s.slug} to="/$slug" params={{ slug: s.slug }} className="card group">
                <h3 className="font-display text-base font-bold text-foreground group-hover:text-primary-bright">{s.shortTitle}</h3>
                <p className="mt-2 text-sm text-subtle">{s.summary}</p>
                <span className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-primary-bright">
                  Explore {s.shortTitle} <ChevronRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={`Need an Electrician in ${area.name}?`}
        subtitle={`Call now for fast, reliable electrical service in ${area.name}, AZ. Same-day appointments available.`}
      />

      {/* REVIEWS */}
      <section className="section-pad">
        <div className="container-x">
          <div className="text-center">
            <span className="eyebrow"><Star className="h-3.5 w-3.5" /> Reviews</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">
              What {area.name} Customers Say
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {localReviews.map((r, i) => (
              <div key={i} className="card">
                <div className="flex gap-1 mb-3">
                  {[...Array(r.rating)].map((_, j) => <Star key={j} className="h-4 w-4 text-rating" fill="currentColor" />)}
                </div>
                {r.text && <p className="text-sm leading-relaxed text-foreground-soft">"{r.text}"</p>}
                <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 font-bold text-primary-bright">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-foreground">{r.name}</div>
                    <div className="text-xs text-subtle">{r.area}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEARBY AREAS */}
      <section className="section-pad bg-card/30">
        <div className="container-x">
          <div className="text-center">
            <span className="eyebrow"><MapPin className="h-3.5 w-3.5" /> Nearby Areas</span>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-foreground md:text-3xl">
              We Also Serve These Nearby Areas
            </h2>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/$slug" params={{ slug: "electrician-tucson-az" }} className="btn-outline">Tucson</Link>
            {nearbyAreas.map((a) => (
              <Link key={a.slug} to="/$slug" params={{ slug: `electrician-${a.slug}` }} className="btn-outline">{a.name}</Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
