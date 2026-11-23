import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '../../content';
import { Reveal } from '../motion';
import { Button } from '../ui/button';

export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="bg-paper pb-24 sm:pb-32">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-ember px-6 py-16 text-white sm:px-14 sm:py-20">
          <div aria-hidden="true" className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/20" />
          <div aria-hidden="true" className="absolute -right-6 -top-14 h-52 w-52 rounded-full border border-white/20" />
          <div className="relative max-w-2xl">
            <h2 id="cta-title" className="text-[2.1rem] font-semibold leading-[1.05] sm:text-5xl">
              Have a project in mind? Let&apos;s talk it through.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white">
              A free call, no obligation. You will leave with a clearer idea of what you need — whether or not we build it.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" variant="ink">
                <Link href="/contact">
                  Book a free intro call
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
                </Link>
              </Button>
              <a
                href={`mailto:${COMPANY.email}`}
                className="inline-flex min-h-12 items-center justify-center px-2 text-white underline decoration-white/40 underline-offset-8 transition-colors hover:decoration-white"
              >
                or email {COMPANY.email}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
