import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { business } from "@/data/business";
import { services } from "@/data/services";
import { submitLead } from "@/lib/leads.functions";
import { seoHead } from "@/lib/seo";

const emptyForm = { name: "", phone: "", email: "", service: "", message: "", trap: "" };

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [form, setForm] = useState(emptyForm);
  const submit = useServerFn(submitLead);
  const submission = useMutation({
    mutationFn: submit,
    onMutate: () => setStatus("submitting"),
    onSuccess: (result) => {
      if (!result.ok) {
        setStatus("error");
        return;
      }
      setStatus("success");
      setForm(emptyForm);
    },
    onError: () => setStatus("error"),
  });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    submission.mutate({ data: { ...form, pageSource: "contact page" } });
  };

  return (
    <>

{/* HERO */}
      <section className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16">
        <div className="absolute inset-0 bg-linear-to-b from-card to-background" />
        <div className="relative container-x text-center">
          <span className="eyebrow"><Phone className="h-3.5 w-3.5" /> Get In Touch</span>
          <h1 className="mt-5 font-display text-4xl font-extrabold text-foreground md:text-5xl">
            Contact Felix Electric
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Call now for fast service or send us a message — we'll get back to you the same day.
          </p>
          <a href={`tel:${business.phoneRaw}`} className="btn-call-lg mt-8">
            <Phone className="h-5 w-5" /> Call {business.phoneDisplay}
          </a>
        </div>
      </section>

      {/* CONTACT GRID */}
      <section className="section-pad">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* FORM */}
            <div>
              <h2 className="font-display text-2xl font-extrabold text-foreground">Request a Free Quote</h2>
              <p className="mt-2 text-subtle">Fill out the form and we'll call you back within the hour during business hours.</p>

              {status === 'success' ? (
                <div className="mt-8 rounded-2xl border border-primary/40 bg-primary/10 p-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-primary-bright" />
                  <h3 className="mt-4 font-display text-xl font-bold text-foreground">Message Sent!</h3>
                  <p className="mt-2 text-muted-foreground">We'll contact you shortly. For urgent service, call us directly.</p>
                  <a href={`tel:${business.phoneRaw}`} className="btn-call mt-6">
                    <Phone className="h-4 w-4" /> {business.phoneDisplay}
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  {status === 'error' && (
                    <div className="flex items-center gap-3 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive-soft">
                      <AlertCircle className="h-5 w-5 shrink-0" />
                      Something went wrong. Please call us at {business.phoneDisplay}.
                    </div>
                  )}
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-foreground-soft">Full Name *</label>
                    <input
                      required
                      id="name"
                      type="text"
                      maxLength={100}
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-lg border border-input bg-card px-4 py-3 text-foreground placeholder:text-faint focus:border-primary focus:outline-hidden focus:ring-1 focus:ring-primary"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-foreground-soft">Phone *</label>
                      <input
                        required
                        id="phone"
                        type="tel"
                        minLength={7}
                        maxLength={30}
                        pattern={"[0-9+ .\\(\\)\\-]{7,30}"}
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full rounded-lg border border-input bg-card px-4 py-3 text-foreground placeholder:text-faint focus:border-primary focus:outline-hidden focus:ring-1 focus:ring-primary"
                        placeholder="(520) 000-0000"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-foreground-soft">Email</label>
                      <input
                        id="email"
                        type="email"
                        maxLength={255}
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-lg border border-input bg-card px-4 py-3 text-foreground placeholder:text-faint focus:border-primary focus:outline-hidden focus:ring-1 focus:ring-primary"
                        placeholder="you@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-foreground-soft">Service Needed</label>
                    <select
                      id="service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full rounded-lg border border-input bg-card px-4 py-3 text-foreground focus:border-primary focus:outline-hidden focus:ring-1 focus:ring-primary"
                    >
                      <option value="">Select a service...</option>
                      {services.map((s) => (
                        <option key={s.slug} value={s.shortTitle}>{s.shortTitle}</option>
                      ))}
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-foreground-soft">Message</label>
                    <textarea
                      id="message"
                      rows={4}
                      maxLength={2000}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-lg border border-input bg-card px-4 py-3 text-foreground placeholder:text-faint focus:border-primary focus:outline-hidden focus:ring-1 focus:ring-primary resize-none"
                      placeholder="Tell us about your electrical project..."
                    />
                  </div>
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="company-website">Leave this field empty</label>
                    <input
                      id="company-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.trap}
                      onChange={(event) => setForm({ ...form, trap: event.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-call-lg w-full disabled:opacity-60"
                  >
                    {status === 'submitting' ? (
                      <><Loader2 className="h-5 w-5 animate-spin" /> Sending...</>
                    ) : (
                      <><Send className="h-5 w-5" /> Send Message</>
                    )}
                  </button>
                  <p className="text-center text-xs text-faint">
                    Or call us directly at{' '}
                    <a href={`tel:${business.phoneRaw}`} className="font-semibold text-primary-bright">{business.phoneDisplay}</a>
                  </p>
                </form>
              )}
            </div>

            {/* INFO + MAP */}
            <div className="space-y-6">
              <div className="card">
                <h3 className="font-display text-lg font-bold text-foreground">Contact Information</h3>
                <div className="mt-5 space-y-4">
                  <a href={`tel:${business.phoneRaw}`} className="flex items-center gap-4 group">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                      <Phone className="h-5 w-5 text-primary-bright" />
                    </div>
                    <div>
                      <div className="text-xs text-subtle">Phone</div>
                      <div className="font-bold text-foreground group-hover:text-primary-bright">{business.phoneDisplay}</div>
                    </div>
                  </a>
                  <a href={`mailto:${business.email}`} className="flex items-center gap-4 group">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                      <Mail className="h-5 w-5 text-primary-bright" />
                    </div>
                    <div>
                      <div className="text-xs text-subtle">Email</div>
                      <div className="font-bold text-foreground group-hover:text-primary-bright">{business.email}</div>
                    </div>
                  </a>
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary-bright" />
                    </div>
                    <div>
                      <div className="text-xs text-subtle">Service Area</div>
                      <div className="font-bold text-foreground">{business.city}, {business.stateShort} & Southern Arizona</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                      <Clock className="h-5 w-5 text-primary-bright" />
                    </div>
                    <div>
                      <div className="text-xs text-subtle">Business Hours</div>
                      <div className="text-sm text-foreground">
                        {business.hours.map((h) => (
                          <div key={h.day}>{h.day}: {h.time}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-border shadow-card">
                <iframe
                  src={business.mapsEmbed}
                  width="100%"
                  height="350"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Felix Electric service area map - Tucson, AZ"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute("/contact")({
  head: () => seoHead({
    title: "Contact Felix Electric | Electrician Tucson AZ | (520) 929-0296",
    description: "Contact Felix Electric for licensed electrical service in Tucson, AZ. Call (520) 929-0296 or fill out our form for a free quote. Same-day service available.",
    path: "/contact",
  }),
  component: Contact,
});
