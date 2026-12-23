import { createFileRoute } from '@tanstack/react-router'
import { seoHead, generalFaqSchema as generalFaqSchemaData } from "@/lib/seo";
import { Phone, ChevronRight } from 'lucide-react';
import { business } from '@/data/business';
import { generalFaqs } from '@/data/services';
import CTASection from '@/components/CTASection';

export default function FAQ() {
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

<section className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16">
        <div className="absolute inset-0 bg-linear-to-b from-card to-background" />
        <div className="relative container-x text-center">
          <span className="eyebrow">FAQ</span>
          <h1 className="mt-5 font-display text-4xl font-extrabold text-foreground md:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Got questions? We've got answers. Still need help? Call us anytime.
          </p>
          <a href={`tel:${business.phoneRaw}`} className="btn-call-lg mt-8">
            <Phone className="h-5 w-5" /> Call {business.phoneDisplay}
          </a>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x max-w-3xl">
          <div className="space-y-4">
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
        </div>
      </section>

      <CTASection />
    </>
  );
}

export const Route = createFileRoute("/faq")({
  head: () => seoHead({ title: 'FAQ | Felix Electric Tucson AZ | (520) 929-0296', description: 'Frequently asked questions about electrical service in Tucson, AZ. Licensing, pricing, same-day service, warranties & more. Call Felix Electric at (520) 929-0296.', path: '/faq', schemas: [generalFaqSchemaData] }),
  component: FAQ,
});
