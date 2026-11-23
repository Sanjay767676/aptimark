import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import JsonLd from '../../components/JsonLd';
import SiteChrome from '../../components/SiteChrome';
import { PageHero } from '../../components/sections/PageHero';
import { Standards } from '../../components/sections/Standards';
import { CtaBand } from '../../components/sections/CtaBand';
import { Reveal, Stagger, StaggerItem } from '../../components/motion';
import { Button } from '../../components/ui/button';
import { breadcrumbJsonLd, pageMetadata, webPageJsonLd } from '../../seo';
import { COMPANY } from '../../content';

const title = 'About Aptimark Solutions';
const description =
  'Aptimark Solutions is a founder-led technology company in Coimbatore building AI solutions, business software, websites, and automation at a low cost.';

export const metadata: Metadata = pageMetadata({ title, description, path: '/about' });

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
];

const FACTS = [
  { k: 'Model', v: 'Founder-led — you work directly with the founder' },
  { k: 'Based in', v: 'Coimbatore, Tamil Nadu' },
  { k: 'Clients', v: `${COMPANY.activeClients} active clients` },
  { k: 'Builds', v: 'AI solutions, business software, websites, automation' },
  { k: 'Support', v: 'Ongoing, after every launch' },
];

const BELIEFS = [
  {
    title: 'Say what is true',
    body: 'No borrowed logos, no invented reviews, no inflated numbers. What you read here is what we actually do.',
  },
  {
    title: 'Low cost, never low quality',
    body: 'Technology should be affordable for every business — but delivery and security are never where we save money.',
  },
  {
    title: 'Stay after launch',
    body: 'Software keeps changing with your business. We keep supporting it, so you are never left on your own.',
  },
];

export default function AboutPage() {
  return (
    <SiteChrome breadcrumbItems={crumbs}>
      <JsonLd data={[webPageJsonLd({ name: title, description, path: '/about' }), breadcrumbJsonLd(crumbs)]} />
      <PageHero
        eyebrow="About"
        title="Affordable technology, built properly."
        intro="Aptimark Solutions is a founder-led technology company in Coimbatore. We build AI solutions, business software, websites, and automation for businesses that want good technology without enterprise prices."
      />

      <section aria-label="Company facts" className="container-x pb-24 sm:pb-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="space-y-6 text-lg leading-relaxed text-ink-2 lg:col-span-6">
            <p>
              Most small businesses are stuck between two bad options: expensive custom software they cannot afford, or
              cheap tools that never quite fit how they work. Aptimark exists to close that gap.
            </p>
            <p>
              We build chatbots, CRM, HRM, LMS, GST billing and e-way billing software, websites, and automations —
              shaped around your process, priced for your budget, and supported long after launch.
            </p>
            <Button asChild variant="ink" className="mt-2">
              <Link href="/contact">
                Get in touch
                <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <dl className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-card">
              {FACTS.map((f) => (
                <div key={f.k} className="grid gap-1 p-5 sm:grid-cols-3 sm:gap-4">
                  <dt className="eyebrow pt-0.5">{f.k}</dt>
                  <dd className="text-ink sm:col-span-2">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Stagger as="ul" className="mt-24 grid gap-4 md:grid-cols-3">
          {BELIEFS.map((b, i) => (
            <StaggerItem as="li" key={b.title} className="rounded-[var(--radius-card)] border border-line p-7 sm:p-8">
              <span className="font-mono text-sm text-ember">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="mt-5 text-2xl font-semibold">{b.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{b.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <Standards />
      <div className="pt-24 sm:pt-32">
        <CtaBand />
      </div>
    </SiteChrome>
  );
}
