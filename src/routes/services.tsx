import { seoHead } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, ChevronRight, Zap, Home, Building2, Wrench, Siren, BatteryCharging, Lightbulb, ToggleRight, Fan, ShieldCheck } from 'lucide-react';
import { business } from '@/data/business';
import { services } from '@/data/services';
import CTASection from '@/components/CTASection';

const iconMap: Record<string, typeof Home> = {
  Home, Building2, Wrench, Siren, Zap, BatteryCharging, Lightbulb, ToggleRight, Fan, ShieldCheck,
};

export default function ServicesIndex() {
  return (
    <>

<section className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16">
        <div className="absolute inset-0 bg-linear-to-b from-card to-background" />
        <div className="relative container-x text-center">
          <span className="eyebrow"><Zap className="h-3.5 w-3.5" /> Our Services</span>
          <h1 className="mt-5 font-display text-4xl font-extrabold text-foreground md:text-5xl">
            Electrical Services in Tucson, AZ
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            From simple repairs to full installations — Felix Electric handles all your electrical needs
            with licensed, insured, and guaranteed work.
          </p>
          <a href={`tel:${business.phoneRaw}`} className="btn-call-lg mt-8">
            <Phone className="h-5 w-5" /> Call {business.phoneDisplay}
          </a>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = iconMap[s.icon] || Zap;
              return (
                <Link key={s.slug} to="/$slug" params={{ slug: s.slug }} className="card group flex flex-col">
                  <img src={s.image} alt={s.imageAlt} className="mb-4 h-40 w-full rounded-xl object-cover" loading="lazy" />
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary-bright" />
                    </div>
                    <h2 className="font-display text-lg font-bold text-foreground group-hover:text-primary-bright">{s.shortTitle}</h2>
                  </div>
                  <p className="flex-1 text-sm text-subtle">{s.summary}</p>
                  <span className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-primary-bright">
                    Explore {s.shortTitle} <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="mt-14 rounded-2xl border border-border bg-card/50 p-8 md:p-10">
            <h2 className="font-display text-2xl font-extrabold text-foreground">
              Licensed Electrical Contractor for Homes & Businesses in Tucson, AZ
            </h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Whether you need a{' '}
              <Link to="/$slug" params={{ slug: "residential-electrician-tucson-az" }} className="text-primary-bright hover:underline">
                residential electrician in Tucson
              </Link>{' '}
              for home troubleshooting, a{' '}
              <Link to="/$slug" params={{ slug: "commercial-electrician-tucson-az" }} className="text-primary-bright hover:underline">
                commercial electrical contractor
              </Link>{' '}
              for tenant improvements, or a 200-amp{' '}
              <Link to="/$slug" params={{ slug: "electrical-panel-upgrade-tucson-az" }} className="text-primary-bright hover:underline">
                electrical panel upgrade, repair, or replacement
              </Link>
              , our AZ ROC #329844 licensed team handles every job to current NEC code. Facing an urgent outage or burning smell? Call our{' '}
              <Link to="/$slug" params={{ slug: "emergency-electrician-tucson-az" }} className="text-primary-bright hover:underline">
                24/7 emergency electrician in Tucson
              </Link>{' '}
              at {business.phoneDisplay} for immediate dispatch.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

export const Route = createFileRoute("/services")({
  head: () => seoHead({ title: 'Electrical Services Tucson AZ | Felix Electric', description: 'Full range of electrical services in Tucson, AZ — residential, commercial, repair, panel upgrades, EV chargers, lighting, inspections & emergency service. Call (520) 929-0296.', path: '/services' }),
  component: ServicesIndex,
});
