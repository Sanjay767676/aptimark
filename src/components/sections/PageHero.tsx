import type { ReactNode } from 'react';

const d = (ms: number) => ({ ['--d' as string]: `${ms}ms` });

/** Top-of-page header for inner pages. CSS entrance so it paints before hydration. */
export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <header className="container-x pb-14 pt-10 sm:pb-20 sm:pt-16">
      <p className="rise eyebrow flex items-center gap-3" style={d(0)}>
        <span aria-hidden="true" className="h-px w-8 bg-ember" />
        {eyebrow}
      </p>
      <h1 className="rise mt-6 max-w-4xl text-[2.6rem] font-semibold leading-[1.03] sm:text-6xl lg:text-7xl" style={d(80)}>
        {title}
      </h1>
      {intro && (
        <p className="rise mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl" style={d(160)}>
          {intro}
        </p>
      )}
      {children && (
        <div className="rise mt-9" style={d(240)}>
          {children}
        </div>
      )}
    </header>
  );
}
