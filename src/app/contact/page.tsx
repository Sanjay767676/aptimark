import type { Metadata } from 'next';
import { ArrowUpRight, Clock, Mail, MapPin } from 'lucide-react';
import JsonLd from '../../components/JsonLd';
import SiteChrome from '../../components/SiteChrome';
import { PageHero } from '../../components/sections/PageHero';
import { ContactForm } from '../../components/sections/ContactForm';
import { Reveal } from '../../components/motion';
import { FULL_ADDRESS, COMPANY } from '../../content';
import { breadcrumbJsonLd, pageMetadata, webPageJsonLd } from '../../seo';

const title = 'Contact — Start a Project';
const description = `Start a project or book a free intro call with Aptimark Solutions in Coimbatore. Email ${COMPANY.email}.`;

export const metadata: Metadata = pageMetadata({ title, description, path: '/contact' });

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Contact', path: '/contact' },
];

export default function ContactPage() {
  return (
    <SiteChrome breadcrumbItems={crumbs}>
      <JsonLd data={[webPageJsonLd({ name: title, description, path: '/contact' }), breadcrumbJsonLd(crumbs)]} />
      <PageHero
        eyebrow="Contact"
        title="Tell us what you're building."
        intro="Share a little about your business and what you need. We'll reply by email to set up a free intro call."
      />

      <section aria-label="Contact" className="container-x pb-24 sm:pb-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="rounded-[var(--radius-card)] border border-line bg-paper-2/50 p-6 sm:p-10 lg:col-span-7">
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1} className="space-y-4 lg:col-span-4 lg:col-start-9">
            <a
              href={`mailto:${COMPANY.email}`}
              className="group block rounded-[var(--radius-card)] bg-ink p-6 text-paper transition-transform duration-300 hover:-translate-y-1 sm:p-7"
            >
              <Mail className="h-5 w-5 text-ember" aria-hidden="true" />
              <p className="mt-6 text-sm text-on-night-muted">Email</p>
              <p className="mt-1 flex items-center justify-between gap-2 break-all font-display text-lg sm:text-xl">
                {COMPANY.email}
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </p>
            </a>

            <div className="rounded-[var(--radius-card)] border border-line bg-card p-6 sm:p-7">
              <MapPin className="h-5 w-5 text-ember" aria-hidden="true" />
              <p className="mt-6 text-sm text-muted">Address</p>
              <address className="mt-1 not-italic leading-relaxed text-ink">
                {COMPANY.address.street}
                <br />
                {COMPANY.address.city}
                <br />
                {COMPANY.address.region}, {COMPANY.address.country}
              </address>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FULL_ADDRESS)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-ink underline-offset-4 hover:underline"
              >
                Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-[var(--radius-card)] border border-line bg-card p-6 sm:p-7">
              <Clock className="h-5 w-5 text-ember" aria-hidden="true" />
              <p className="mt-6 text-sm text-muted">What happens next</p>
              <ol className="mt-2 space-y-2 text-ink">
                <li>1. We read your message and reply by email.</li>
                <li>2. We set up a short call at a time that suits you.</li>
                <li>3. If it&apos;s a fit, you get a written scope and quote.</li>
              </ol>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteChrome>
  );
}
