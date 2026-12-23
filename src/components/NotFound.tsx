import { Link } from "@tanstack/react-router";
import { Phone, Home } from 'lucide-react';
import { business } from '@/data/business';

export default function NotFound() {
  return (
    <>

<section className="flex min-h-[70vh] items-center justify-center pt-20">
        <div className="container-x text-center">
          <div className="font-display text-7xl font-extrabold text-primary/20 md:text-9xl">404</div>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-foreground">Page Not Found</h1>
          <p className="mt-4 text-muted-foreground">The page you're looking for doesn't exist or has moved.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/" className="btn-outline">
              <Home className="h-4 w-4" /> Back to Home
            </Link>
            <a href={`tel:${business.phoneRaw}`} className="btn-call">
              <Phone className="h-4 w-4" /> {business.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
