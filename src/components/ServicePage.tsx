import { Link } from "@tanstack/react-router";
import {
  Phone, CheckCircle2, ChevronRight, Star, ShieldCheck, Clock, MapPin, ArrowRight, Zap,
} from 'lucide-react';
import { business, images } from '@/data/business';
import { services, serviceAreas, reviews } from '@/data/services';
import type { ServicePage as ServicePageType } from '@/data/services';
import CTASection from '@/components/CTASection';
import { useReveal } from '@/hooks/useReveal';

export default function ServicePage({ service }: { service: ServicePageType }) {
  const benefitsReveal = useReveal();
  const processReveal = useReveal();

  const relatedServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.shortTitle,
    provider: {
      '@type': 'Electrician',
      name: business.name,
      telephone: business.phone,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Tucson',
        addressRegion: 'AZ',
        postalCode: '85701',
        addressCountry: 'US',
      },
    },
    areaServed: { '@type': 'City', name: 'Tucson' },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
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
        name: 'Services',
        item: 'https://www.felixelectricllc.com/services',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.shortTitle,
        item: `https://www.felixelectricllc.com/${service.slug}`,
      },
    ],
  };

  return (
    <>

{/* HERO */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="absolute inset-0">
          <img src={service.image} alt={service.imageAlt} className="h-full w-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-linear-to-r from-background via-background/92 to-background/50" />
          <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-background/70" />
        </div>
        <div className="relative container-x">
          <nav className="flex items-center gap-2 text-xs text-subtle mb-5">
            <Link to="/" className="hover:text-primary-bright">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/services" className="hover:text-primary-bright">Services</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary-bright">{service.shortTitle}</span>
          </nav>
          <div className="max-w-2xl">
            <span className="eyebrow"><Zap className="h-3.5 w-3.5" /> Tucson, AZ</span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-foreground md:text-5xl">
              {service.h1}
            </h1>
            <p className="mt-5 text-lg text-foreground-soft">{service.summary}</p>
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
        <div className="container-x max-w-3xl">
          {service.intro.map((p, i) => (
            <p key={i} className="mb-5 text-lg leading-relaxed text-foreground-soft">{p}</p>
          ))}
        </div>
      </section>

      {/* COMMON PROBLEMS */}
      {service.problems && service.problems.length > 0 && (
        <section className="section-pad border-t border-border bg-card/10">
          <div className="container-x">
            <div className="text-center mx-auto max-w-2xl">
              <span className="eyebrow">Common Issues</span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">
                Common {service.shortTitle} Problems We Solve
              </h2>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {service.problems.map((p, i) => (
                <div key={i} className="card">
                  <h3 className="font-display text-lg font-bold text-foreground mb-2">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* BENEFITS */}
      <section className="section-pad bg-card/30">
        <div className="container-x">
          <div ref={benefitsReveal.ref} className={`reveal ${benefitsReveal.visible ? 'is-visible' : ''} mx-auto max-w-2xl text-center`}>
            <span className="eyebrow">Why Choose Us</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">
              The Felix Electric Difference
            </h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((b, i) => (
              <div key={i} className="card">
                <CheckCircle2 className="h-8 w-8 text-primary-bright mb-3" />
                <h3 className="font-display text-base font-bold text-foreground">{b.title}</h3>
                <p className="mt-2 text-sm text-subtle">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-pad">
        <div className="container-x">
          <div ref={processReveal.ref} className={`reveal ${processReveal.visible ? 'is-visible' : ''} mx-auto max-w-2xl text-center`}>
            <span className="eyebrow">How It Works</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">
              Simple, Stress-Free Process
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((p, i) => (
              <div key={i} className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-display text-lg font-extrabold text-primary-foreground shadow-glow-sm">
                  {i + 1}
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-foreground">{p.step}</h3>
                <p className="mt-2 text-sm text-subtle">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={`Ready for ${service.shortTitle} in Tucson?`}
        subtitle="Call now for a free quote. Same-day appointments available — we'll get your electrical project done right."
      />

      {/* FAQ */}
      <section className="section-pad">
        <div className="container-x max-w-3xl">
          <div className="text-center">
            <span className="eyebrow">FAQ</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">
              {service.shortTitle} Questions & Answers
            </h2>
          </div>
          <div className="mt-10 space-y-4">
            {service.faqs.map((f, i) => (
              <details key={i} className="card group cursor-pointer">
                <summary className="flex items-center justify-between font-display text-base font-bold text-foreground list-none">
                  {f.q}
                  <ChevronRight className="h-5 w-5 shrink-0 text-primary-bright transition group-open:rotate-90" />
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section-pad bg-card/30 border-t border-border">
        <div className="container-x">
          <div className="text-center">
            <span className="eyebrow"><Star className="h-3.5 w-3.5" /> Reviews</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">
              Real Customer Reviews
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {reviews.slice(0, 3).map((r, i) => (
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

      {/* RELATED SERVICES */}
      <section className="section-pad bg-card/30">
        <div className="container-x">
          <h2 className="font-display text-2xl font-extrabold text-foreground md:text-3xl text-center">
            Other Services You Might Need
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {relatedServices.map((s) => (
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

      {/* SERVICE AREAS */}
      <section className="section-pad">
        <div className="container-x">
          <div className="text-center">
            <span className="eyebrow"><MapPin className="h-3.5 w-3.5" /> Service Areas</span>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-foreground md:text-3xl">
              We Serve All of Tucson & Southern Arizona
            </h2>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/$slug" params={{ slug: "electrician-tucson-az" }} className="btn-outline">Tucson</Link>
            {serviceAreas.map((a) => (
              <Link key={a.slug} to="/$slug" params={{ slug: `electrician-${a.slug}` }} className="btn-outline">{a.name}</Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
