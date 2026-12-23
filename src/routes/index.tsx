import { seoHead, homeSchemas } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone, Zap, ShieldCheck, Clock, Star, Home as HomeIcon, Building2, Wrench, Siren,
  BatteryCharging, Lightbulb, ToggleRight, Fan, MapPin, ChevronRight,
  CheckCircle2, Award, ThumbsUp, ArrowRight,
} from 'lucide-react';
import { business, images } from '@/data/business';
import { services, serviceAreas, reviews, generalFaqs } from '@/data/services';
import CTASection from '@/components/CTASection';
import { useReveal } from '@/hooks/useReveal';
import HeroBackground from '@/components/HeroBackground';
import heroVideo from '@/assets/electrician-work-loop.mp4.asset.json';

const iconMap: Record<string, typeof HomeIcon> = {
  Home: HomeIcon, Building2, Wrench, Siren, Zap, BatteryCharging, Lightbulb, ToggleRight, Fan, ShieldCheck,
};

export default function Home() {
  const trustReveal = useReveal();
  const servicesReveal = useReveal();
  const areasReveal = useReveal();
  const reviewsReveal = useReveal();

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: generalFaqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>

{/* HERO */}
      <section className="relative min-h-[100svh] overflow-hidden">
        <div className="absolute inset-0">
          <HeroBackground src={heroVideo.url} poster={images.hero} posterAlt={images.heroAlt} />
          <div className="absolute inset-0 bg-linear-to-r from-background via-background/90 to-background/40" />
          <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-background/60" />
        </div>

        <div className="relative container-x flex min-h-[100svh] flex-col justify-center pt-24 pb-16">
          <div className="max-w-2xl">
            <div className="eyebrow animate-fade-in">
              <Zap className="h-3.5 w-3.5" />
              Licensed Electrician in Tucson, AZ · ROC #329844
            </div>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] text-foreground sm:text-5xl md:text-6xl animate-fade-up">
              Licensed Electrician &{' '}
              <span className="text-primary-bright">Electrical Contractor in Tucson, AZ</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground-soft animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Don't let electrical issues disrupt your life. As a top-rated electrical company in Tucson, AZ, Felix Electric delivers fast 24/7 emergency repairs, 200A panel upgrades, and code-compliant wiring for homes and businesses across Southern Arizona.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <a href={`tel:${business.phoneRaw}`} className="btn-call-lg">
                <Phone className="h-5 w-5" />
                Call {business.phoneDisplay}
              </a>
              <Link to="/contact" className="btn-outline">
                Get a Free Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary-bright" />
                {business.license}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary-bright" />
                Same-Day Service
              </span>
              <span className="flex items-center gap-2">
                <Star className="h-4 w-4 text-rating" fill="currentColor" />
                {business.rating} · {business.reviewCount} Reviews
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-y border-border bg-card/50 py-6">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { icon: Award, value: `${business.yearsServing} Years`, label: 'Serving Tucson' },
              { icon: ShieldCheck, value: 'Licensed', label: business.license },
              { icon: Clock, value: '24/7', label: 'Emergency Service' },
              { icon: Star, value: business.rating, label: `${business.reviewCount} Google Reviews` },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary-bright" />
                </div>
                <div>
                  <div className="font-display text-lg font-bold text-foreground">{item.value}</div>
                  <div className="text-xs text-subtle">{item.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-pad">
        <div className="container-x">
          <div ref={servicesReveal.ref} className={`reveal ${servicesReveal.visible ? 'is-visible' : ''} mx-auto max-w-2xl text-center`}>
            <span className="eyebrow"><Zap className="h-3.5 w-3.5" /> Our Services</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">
              Professional Electrical Services in Tucson, AZ
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From rapid troubleshooting and simple outlet repairs to complex commercial build-outs, our licensed electricians are equipped to handle any challenge with safety and precision.
            </p>
          </div>

          <h2 className="mt-16 font-display text-2xl font-extrabold text-foreground border-b border-border pb-2">
            Residential Electrical Services
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.filter(s => s.slug.includes('residential') || s.slug.includes('remodeling') || s.slug.includes('new-construction')).map((s) => {
              const Icon = iconMap[s.icon] || Zap;
              return (
                <Link key={s.slug} to="/$slug" params={{ slug: s.slug }} className="card group flex flex-col">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition group-hover:bg-primary/20">
                      <Icon className="h-6 w-6 text-primary-bright" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary-bright transition">{s.shortTitle}</h3>
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-subtle">{s.summary}</p>
                  <span className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-primary-bright">Explore {s.shortTitle} <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </Link>
              );
            })}
          </div>

          <h2 className="mt-12 font-display text-2xl font-extrabold text-foreground border-b border-border pb-2">
            Commercial Electrical Services
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.filter(s => s.slug.includes('commercial')).map((s) => {
              const Icon = iconMap[s.icon] || Zap;
              return (
                <Link key={s.slug} to="/$slug" params={{ slug: s.slug }} className="card group flex flex-col">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition group-hover:bg-primary/20">
                      <Icon className="h-6 w-6 text-primary-bright" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary-bright transition">{s.shortTitle}</h3>
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-subtle">{s.summary}</p>
                  <span className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-primary-bright">Explore {s.shortTitle} <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </Link>
              );
            })}
          </div>

          <h2 className="mt-12 font-display text-2xl font-extrabold text-foreground border-b border-border pb-2">
            Electrical Repairs, Upgrades & Installations
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.filter(s => !s.slug.includes('residential') && !s.slug.includes('remodeling') && !s.slug.includes('new-construction') && !s.slug.includes('commercial')).map((s) => {
              const Icon = iconMap[s.icon] || Zap;
              return (
                <Link key={s.slug} to="/$slug" params={{ slug: s.slug }} className="card group flex flex-col">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition group-hover:bg-primary/20">
                      <Icon className="h-6 w-6 text-primary-bright" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary-bright transition">{s.shortTitle}</h3>
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-subtle">{s.summary}</p>
                  <span className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-primary-bright">Explore {s.shortTitle} <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-pad bg-card/30">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div ref={trustReveal.ref} className={`reveal ${trustReveal.visible ? 'is-visible' : ''}`}>
              <span className="eyebrow"><ShieldCheck className="h-3.5 w-3.5" /> Why Choose Felix Electric</span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">
                Why Choose Felix Electric?
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                With over 15 years of hands-on experience, Felix Electric sets the gold standard for electrical contractors. We provide lasting peace of mind through unwavering professionalism and crystal-clear pricing.
              </p>
              <div className="mt-8 space-y-5">
                {[
                  { icon: ShieldCheck, title: 'Licensed, Insured & Bonded', desc: `Arizona ROC #329844 — every job is permitted, inspected, and guaranteed. (Verify our license online).` },
                  { icon: ThumbsUp, title: 'Upfront Flat-Rate Pricing', desc: 'You approve the price before we start. No hourly surprises, no hidden fees.' },
                  { icon: Clock, title: 'Same-Day & Emergency Service', desc: 'Electrical problems can\'t wait. We offer same-day appointments and 24/7 emergency response.' },
                  { icon: Award, title: 'Clean, Professional Work', desc: 'Drop cloths, shoe covers, and a spotless cleanup on every visit — every time.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <item.icon className="h-5 w-5 text-primary-bright" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-foreground">{item.title}</h3>
                      <p className="mt-1 text-sm text-subtle">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img src={images.portrait} alt={images.portraitAlt} className="w-full rounded-2xl object-cover shadow-card" loading="lazy" />
                  <img src={images.lighting} alt={images.lightingAlt} className="w-full rounded-2xl object-cover shadow-card" loading="lazy" />
                </div>
                <div className="space-y-4 pt-8">
                  <img src={images.panel} alt={images.panelAlt} className="w-full rounded-2xl object-cover shadow-card" loading="lazy" />
                  <img src={images.evCharger} alt={images.evChargerAlt} className="w-full rounded-2xl object-cover shadow-card" loading="lazy" />
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 right-4 rounded-2xl border border-primary/30 bg-background/90 p-5 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-glow-sm">
                    <Zap className="h-6 w-6 text-primary-foreground" fill="currentColor" />
                  </div>
                  <div>
                    <div className="font-display text-xl font-extrabold text-foreground">25+ Years Experience</div>
                    <div className="text-xs text-subtle">{business.yearsServing} Years in Business Serving Tucson</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />

      {/* REVIEWS */}
      <section className="section-pad">
        <div className="container-x">
          <div ref={reviewsReveal.ref} className={`reveal ${reviewsReveal.visible ? 'is-visible' : ''} mx-auto max-w-2xl text-center`}>
            <span className="eyebrow"><Star className="h-3.5 w-3.5" /> Customer Reviews</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">
              What Tucson Says About Felix Electric
            </h2>
            <div className="mt-4 flex items-center justify-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-rating" fill="currentColor" />)}
              </div>
              <span className="text-sm font-semibold text-foreground-soft">{business.rating} · {business.reviewCount} reviews</span>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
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
          <div className="mt-8 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={business.mapsUrl} target="_blank" rel="noreferrer" className="btn-outline">
              Verify Our Reviews on Google <ArrowRight className="h-4 w-4" />
            </a>
            <Link to="/reviews" className="text-primary-bright hover:text-foreground transition text-sm font-semibold">
              Or read reviews here
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="section-pad bg-card/30">
        <div className="container-x">
          <div ref={areasReveal.ref} className={`reveal ${areasReveal.visible ? 'is-visible' : ''} mx-auto max-w-2xl text-center`}>
            <span className="eyebrow"><MapPin className="h-3.5 w-3.5" /> Service Areas</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">
              Areas We Serve Around Tucson
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Fast, reliable electrical service across the greater Tucson metro area. Click your area
              for local service information.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link to="/$slug" params={{ slug: "electrician-tucson-az" }} className="card group flex items-center justify-between">
              <div>
                <div className="font-display text-base font-bold text-foreground group-hover:text-primary-bright">Tucson</div>
                <div className="text-xs text-subtle">Pima County</div>
              </div>
              <ChevronRight className="h-5 w-5 text-faint group-hover:text-primary-bright transition" />
            </Link>
            {serviceAreas.map((area) => (
              <Link key={area.slug} to="/$slug" params={{ slug: `electrician-${area.slug}` }} className="card group flex items-center justify-between">
                <div>
                  <div className="font-display text-base font-bold text-foreground group-hover:text-primary-bright">{area.name}</div>
                  <div className="text-xs text-subtle">{area.distance} · {area.county}</div>
                </div>
                <ChevronRight className="h-5 w-5 text-faint group-hover:text-primary-bright transition" />
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/service-areas" className="btn-outline">
              View All Service Areas <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad">
        <div className="container-x max-w-3xl">
          <div className="text-center">
            <span className="eyebrow">FAQ</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-10 space-y-4">
            {generalFaqs.map((f, i) => (
              <details key={i} className="card group cursor-pointer">
                <summary className="flex items-center justify-between font-display text-base font-bold text-foreground list-none">
                  {f.q}
                  <ChevronRight className="h-5 w-5 shrink-0 text-primary-bright transition group-open:rotate-90" />
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 text-center">
            <p className="text-muted-foreground">Still have questions?</p>
            <a href={`tel:${business.phoneRaw}`} className="btn-call mt-4">
              <Phone className="h-4 w-4" /> Call {business.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* MAP + CONTACT PREVIEW */}
      <section className="section-pad bg-card/30">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <span className="eyebrow"><MapPin className="h-3.5 w-3.5" /> Find Us</span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground">
                Contact Your Tucson Electrician
              </h2>
              <p className="mt-4 text-muted-foreground">
                Based in Tucson, we serve homeowners and businesses throughout Pima County and the
                surrounding areas. Call us — we'll come to you.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  { icon: Phone, label: business.phoneDisplay, href: `tel:${business.phoneRaw}` },
                  { icon: MapPin, label: `${business.city}, ${business.state}` },
                  { icon: Clock, label: 'Mon–Fri 7AM–7PM · Sat 8AM–5PM' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-foreground-soft">
                    <item.icon className="h-5 w-5 text-primary-bright" />
                    {item.href ? (
                      <a href={item.href} className="font-semibold hover:text-primary-bright">{item.label}</a>
                    ) : (
                      <span className="font-semibold">{item.label}</span>
                    )}
                  </div>
                ))}
              </div>
              <a href={`tel:${business.phoneRaw}`} className="btn-call-lg mt-8">
                <Phone className="h-5 w-5" /> Call {business.phoneDisplay}
              </a>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border shadow-card">
              <iframe
                src={business.mapsEmbed}
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Felix Electric service area map - Tucson, AZ"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute("/")({
  head: () => seoHead({ title: 'Felix Electric | Trusted Electrician in Tucson, AZ', description: 'Looking for an electrician in Tucson, AZ? Contact Felix Electric for residential and commercial electrical services, repairs, panel upgrades and installations.', path: '/', image: images.hero, schemas: homeSchemas }),
  component: Home,
});
