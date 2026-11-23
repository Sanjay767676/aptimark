'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { m, useScroll, useSpring } from 'motion/react';
import { PROCESS } from '../../content';
import { Reveal } from '../motion';
import { SectionHeading } from './SectionHeading';
import { Button } from '../ui/button';

/**
 * Sticky intro on the left, steps on the right.
 * The progress rail is one transform (scaleY) driven by scroll — cheap to animate.
 */
export function Process({ showCta = true, headingAs = 'h2' }: { showCta?: boolean; headingAs?: 'h1' | 'h2' }) {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section aria-labelledby="process-title" className="bg-paper py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              as={headingAs}
              eyebrow="Process"
              title={<span id="process-title">Five steps. No surprises.</span>}
              intro="Everything is agreed in writing before work starts, and you can see progress on your own phone at any point."
            />
            {showCta && (
              <Reveal delay={0.1} className="mt-10">
                <Button asChild variant="ink">
                  <Link href="/contact">
                    Start with step one
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
                  </Link>
                </Button>
              </Reveal>
            )}
          </div>
        </div>

        <ol ref={listRef} className="relative lg:col-span-6 lg:col-start-7">
          <span aria-hidden="true" className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-line-strong" />
          <m.span
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute bottom-6 left-[1.4rem] top-6 w-px origin-top bg-ember"
          />
          {PROCESS.map((step) => (
            <li key={step.n} className="relative pb-12 pl-16 last:pb-0">
              <span className="absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-full border border-line-strong bg-paper font-mono text-sm text-ink">
                {step.n}
              </span>
              <Reveal>
                <h3 className="pt-1.5 text-2xl font-semibold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{step.body}</p>
                <p className="mt-4 inline-flex rounded-full bg-card px-3.5 py-1.5 text-sm text-ink-2 ring-1 ring-line">
                  <span className="mr-1.5 text-muted">You get:</span> {step.youGet}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
