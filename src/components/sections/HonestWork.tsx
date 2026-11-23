import Link from 'next/link';
import { ArrowRight, BadgeIndianRupee, LifeBuoy, ShieldCheck, Users } from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from '../motion';
import { SectionHeading } from './SectionHeading';
import { Button } from '../ui/button';
import { COMPANY } from '../../content';

const POINTS = [
  { icon: Users, value: COMPANY.activeClients, label: 'Active clients we work with today' },
  { icon: LifeBuoy, value: 'Always', label: 'Supported after launch — fixes, changes, questions' },
  { icon: BadgeIndianRupee, value: 'Low cost', label: 'Pricing that works for small and growing businesses' },
  { icon: ShieldCheck, value: 'Secure', label: 'Delivery and security are never where we cut costs' },
];

export function HonestWork({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' }) {
  return (
    <section aria-labelledby="work-title" className="border-t border-line bg-paper-2/60 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          as={headingAs}
          eyebrow="Clients"
          title={<span id="work-title">Trusted by {COMPANY.activeClients} active clients.</span>}
          intro="Client projects are not listed publicly. On a call, we are happy to walk you through work that is relevant to your business."
        />

        <Stagger as="ul" className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map(({ icon: Icon, value, label }) => (
            <StaggerItem as="li" key={label} className="rounded-[var(--radius-card)] border border-line bg-card p-6 sm:p-7">
              <Icon className="h-5 w-5 text-ember" aria-hidden="true" />
              <p className="mt-6 font-display text-3xl font-semibold tracking-tight">{value}</p>
              <p className="mt-2 leading-relaxed text-muted">{label}</p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="relative mt-4 overflow-hidden rounded-[var(--radius-card)] bg-ink p-7 text-paper sm:p-12">
          <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-ember/25 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h3 className="text-2xl font-semibold sm:text-4xl">Your business could be next.</h3>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-on-night-muted">
                Tell us what is slowing you down — a missing website, manual billing, repeated customer questions — and
                we will suggest the simplest thing that fixes it.
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <Button asChild variant="light" size="lg" className="w-full sm:w-auto">
                <Link href="/contact">
                  Talk about your project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
