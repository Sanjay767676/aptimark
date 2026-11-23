import { Check } from 'lucide-react';

const d = (ms: number) => ({ ['--d' as string]: `${ms}ms` });

const CHECKS = ['Requirements signed off', 'Chatbot connected', 'GST invoices tested', 'Security checked', 'Team walkthrough'];

/**
 * Illustrative "site being assembled" composition.
 * Pure CSS + markup: no images, no JS, no infinite loops.
 */
export function HeroVisual() {
  return (
    <figure className="relative mx-auto w-full max-w-xl" aria-label="Illustration of a website being built">
      {/* Browser window */}
      <div className="rise overflow-hidden rounded-[1.25rem] border border-line-strong bg-card shadow-[0_30px_80px_-30px_rgba(20,20,19,0.25)]" style={d(200)}>
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          </div>
          <div className="flex-1 truncate rounded-full bg-paper px-3 py-1 font-mono text-[0.7rem] text-muted">
            app.your-business.in
          </div>
        </div>

        <div className="space-y-4 p-5 sm:p-7" aria-hidden="true">
          <div className="rise flex items-center justify-between" style={d(450)}>
            <span className="h-3 w-20 rounded-full bg-ink" />
            <div className="flex gap-2">
              <span className="h-2 w-10 rounded-full bg-line" />
              <span className="h-2 w-10 rounded-full bg-line" />
              <span className="h-2 w-10 rounded-full bg-line" />
            </div>
          </div>

          <div className="rise space-y-2.5 pt-4" style={d(560)}>
            <span className="block h-5 w-[85%] rounded-md bg-ink/90" />
            <span className="block h-5 w-[60%] rounded-md bg-ink/90" />
            <span className="block h-2.5 w-[70%] rounded-full bg-line" />
            <span className="block h-2.5 w-[50%] rounded-full bg-line" />
          </div>

          <div className="rise flex gap-2 pt-1" style={d(660)}>
            <span className="h-8 w-28 rounded-full bg-ember" />
            <span className="h-8 w-20 rounded-full border border-line-strong" />
          </div>

          <div className="grid grid-cols-3 gap-3 pt-3">
            {[760, 830, 900].map((ms) => (
              <div key={ms} className="rise space-y-2 rounded-xl border border-line bg-paper p-3" style={d(ms)}>
                <span className="block h-6 w-6 rounded-md bg-ember-soft" />
                <span className="block h-2 w-full rounded-full bg-line-strong" />
                <span className="block h-2 w-2/3 rounded-full bg-line" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Launch checklist card */}
      <div
        className="rise absolute -bottom-10 -left-3 w-56 rounded-2xl border border-line-strong bg-card p-4 shadow-[0_20px_50px_-20px_rgba(20,20,19,0.3)] sm:-left-10 sm:w-60"
        style={d(1000)}
      >
        <p className="eyebrow !text-[0.65rem]">Delivery checklist</p>
        <ul className="mt-3 space-y-2">
          {CHECKS.map((c, i) => (
            <li key={c} className="rise flex items-center gap-2.5 text-sm text-ink-2" style={d(1150 + i * 120)}>
              <span className="grid h-5 w-5 place-items-center rounded-full bg-ink text-paper">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
              </span>
              {c}
            </li>
          ))}
        </ul>
      </div>

      {/* Phone frame */}
      <div
        className="rise absolute -right-2 -top-8 hidden w-28 rounded-[1.4rem] border-[5px] border-ink bg-card p-2 shadow-[0_20px_50px_-20px_rgba(20,20,19,0.35)] sm:block sm:-right-6"
        style={d(1100)}
        aria-hidden="true"
      >
        <span className="mx-auto mb-2 block h-1 w-8 rounded-full bg-line-strong" />
        <span className="block h-2.5 w-[80%] rounded bg-ink/90" />
        <span className="mt-1.5 block h-2.5 w-[55%] rounded bg-ink/90" />
        <span className="mt-2 block h-1.5 w-full rounded-full bg-line" />
        <span className="mt-1 block h-1.5 w-3/4 rounded-full bg-line" />
        <span className="mt-2.5 block h-4 w-14 rounded-full bg-ember" />
        <span className="mt-2.5 block h-10 w-full rounded-lg bg-paper" />
      </div>

      <figcaption className="sr-only">An illustrated website on desktop and phone, with a launch checklist.</figcaption>
    </figure>
  );
}
