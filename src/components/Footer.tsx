import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, Zap, Facebook, Instagram, Star } from 'lucide-react';
import { business } from '@/data/business';
import { services } from '@/data/services';
import { serviceAreas } from '@/data/services';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Zap className="h-5 w-5 text-primary-foreground" fill="currentColor" />
              </div>
              <span className="font-display text-lg font-extrabold text-foreground">
                Felix<span className="text-primary-bright"> Electric</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-subtle">
              Licensed electrician serving Tucson and Southern Arizona. Safe, reliable electrical
              work for homes and businesses since 2009.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-rating" fill="currentColor" />
                ))}
              </div>
              <span className="text-sm font-semibold text-foreground-soft">
                {business.rating} · {business.reviewCount} reviews
              </span>
            </div>
            <div className="mt-4 flex gap-3">
              <a href={business.socials.facebook} aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-lg border border-input text-muted-foreground transition hover:border-primary hover:text-primary-bright">
                <Facebook className="h-4 w-4" />
              </a>
              <a href={business.socials.instagram} aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-lg border border-input text-muted-foreground transition hover:border-primary hover:text-primary-bright">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary-bright">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {services.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <Link to="/$slug" params={{ slug: s.slug }} className="text-sm text-subtle transition hover:text-foreground">
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="text-sm font-semibold text-primary-bright hover:underline">
                  View all services →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary-bright">Service Areas</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/$slug" params={{ slug: "electrician-tucson-az" }} className="text-sm text-subtle transition hover:text-foreground">
                  Electrician Tucson
                </Link>
              </li>
              {serviceAreas.slice(0, 6).map((area) => (
                <li key={area.slug}>
                  <Link to="/$slug" params={{ slug: `electrician-${area.slug}` }} className="text-sm text-subtle transition hover:text-foreground">
                    Electrician {area.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/service-areas" className="text-sm font-semibold text-primary-bright hover:underline">
                  View all areas →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary-bright">Contact</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={`tel:${business.phoneRaw}`} className="flex items-center gap-3 text-sm text-foreground-soft transition hover:text-primary-bright">
                  <Phone className="h-4 w-4 text-primary-bright shrink-0" />
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`} className="flex items-center gap-3 text-sm text-foreground-soft transition hover:text-primary-bright">
                  <Mail className="h-4 w-4 text-primary-bright shrink-0" />
                  {business.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-foreground-soft">
                <MapPin className="h-4 w-4 text-primary-bright shrink-0 mt-0.5" />
                <span>{business.city}, {business.stateShort}</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-foreground-soft">
                <Clock className="h-4 w-4 text-primary-bright shrink-0 mt-0.5" />
                <div>
                  <p>Mon–Fri: 7AM–7PM</p>
                  <p>Sat: 8AM–5PM</p>
                  <p>Sun: Emergency Only</p>
                </div>
              </li>
            </ul>
            <a href={`tel:${business.phoneRaw}`} className="btn-call mt-5 w-full">
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-faint">
            © {new Date().getFullYear()} {business.name}. {business.license} · {business.insurance}
          </p>
          <p className="text-xs text-faint">
            Serving Tucson, Marana, Oro Valley, Sahuarita & Southern Arizona
          </p>
        </div>
      </div>
    </footer>
  );
}
