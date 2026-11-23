import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { NAVIGATION_LINKS } from '../../seo';
import { FULL_ADDRESS, SERVICES, COMPANY } from '../../content';

export function Footer() {
  return (
    <footer className="bg-night text-on-night">
      <div className="container-x py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo invert className="text-on-night" />
            <p className="mt-5 max-w-sm leading-relaxed text-on-night-muted">
              {COMPANY.tagline} Built at a low cost, without compromising delivery or security.
            </p>
            <a
              href={`mailto:${COMPANY.email}`}
              className="group mt-8 inline-flex items-center gap-2 font-display text-xl tracking-tight text-on-night underline decoration-night-line underline-offset-8 transition-colors hover:decoration-ember sm:text-2xl"
            >
              {COMPANY.email}
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>

          <nav aria-label="Footer — pages" className="md:col-span-2">
            <p className="eyebrow !text-on-night-muted">Company</p>
            <ul className="mt-4 space-y-1">
              {[{ label: 'Home', href: '/' }, ...NAVIGATION_LINKS, { label: 'Contact', href: '/contact' }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-block py-1.5 text-on-night/90 transition-colors hover:text-ember">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer — services" className="md:col-span-2">
            <p className="eyebrow !text-on-night-muted">Services</p>
            <ul className="mt-4 space-y-1">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.id}`} className="inline-block py-1.5 text-on-night/90 transition-colors hover:text-ember">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="eyebrow !text-on-night-muted">Address</p>
            <address className="mt-4 not-italic leading-relaxed text-on-night/90">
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
              className="mt-3 inline-flex items-center gap-1 py-1.5 text-sm text-on-night-muted transition-colors hover:text-ember"
            >
              Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-night-line pt-8 text-sm text-on-night-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {COMPANY.name}</p>
          <p>Built in Coimbatore.</p>
        </div>
      </div>
    </footer>
  );
}
