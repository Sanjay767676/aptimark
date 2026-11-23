import Link from 'next/link';
import { ArrowRight, LifeBuoy, MapPin, Users } from 'lucide-react';
import { Button } from '../ui/button';
import { HeroVisual } from './HeroVisual';
import { COMPANY } from '../../content';

const d = (ms: number) => ({ ['--d' as string]: `${ms}ms` });

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-50 lg:opacity-100" />

      <div className="container-x relative grid items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-24">
        <div className="lg:col-span-7">
          <h1 id="hero-title" className="rise text-[2.6rem] font-semibold leading-[1.02] sm:text-6xl xl:text-[4.25rem]" style={d(100)}>
            AI, software &amp; websites that help your business{' '}
            <span className="relative whitespace-nowrap text-ember">
              grow
              <svg aria-hidden="true" viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-[0.18em] w-full">
                <path d="M2 9 C 50 2, 150 2, 198 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="hero-underline" />
              </svg>
            </span>
            .
          </h1>

          <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl" style={d(220)}>
            Custom chatbots, CRM, HRM, GST billing software, websites, and automations — built at a low cost, without
            compromising on delivery or security.
          </p>

          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={d(320)}>
            <Button asChild size="lg">
              <Link href="/contact">
                Book a free intro call
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/services">See what we build</Link>
            </Button>
          </div>

          <ul className="rise mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted" style={d(420)}>
            <li className="flex items-center gap-2">
              <Users className="h-4 w-4 text-ember" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-ink">{COMPANY.activeClients}</strong> active clients
              </span>
            </li>
            <li className="flex items-center gap-2">
              <LifeBuoy className="h-4 w-4 text-ember" aria-hidden="true" />
              Support after launch
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-ember" aria-hidden="true" />
              Coimbatore · clients anywhere
            </li>
          </ul>
        </div>

        <div className="lg:col-span-5">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
