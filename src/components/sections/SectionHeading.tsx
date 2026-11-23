import type { ReactNode } from 'react';
import { Reveal } from '../motion';
import { cn } from '../../lib/utils';

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: 'paper' | 'night';
  className?: string;
  as?: 'h1' | 'h2';
};

export function SectionHeading({ eyebrow, title, intro, tone = 'paper', className, as = 'h2' }: Props) {
  const Heading = as;
  return (
    <Reveal className={cn('max-w-3xl', className)}>
      <p className={cn('eyebrow flex items-center gap-3', tone === 'night' && '!text-on-night-muted')}>
        <span aria-hidden="true" className="h-px w-8 bg-ember" />
        {eyebrow}
      </p>
      <Heading
        className={cn(
          'mt-5 font-semibold leading-[1.05]',
          as === 'h1' ? 'text-[2.6rem] sm:text-6xl lg:text-7xl' : 'text-[2.1rem] sm:text-5xl lg:text-[3.4rem]',
          tone === 'night' ? 'text-on-night' : 'text-ink',
        )}
      >
        {title}
      </Heading>
      {intro && (
        <p className={cn('mt-6 max-w-2xl text-lg leading-relaxed', tone === 'night' ? 'text-on-night-muted' : 'text-muted')}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
