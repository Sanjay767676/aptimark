import { STANDARDS } from '../../content';
import { Stagger, StaggerItem } from '../motion';
import { SectionHeading } from './SectionHeading';

export function Standards() {
  return (
    <section aria-labelledby="standards-title" className="relative overflow-hidden bg-night py-24 text-on-night sm:py-32">
      <div aria-hidden="true" className="bg-grid-night pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />
      <div className="container-x relative">
        <SectionHeading
          tone="night"
          eyebrow="How every project is built"
          title={<span id="standards-title">Low cost doesn&apos;t mean cutting corners.</span>}
          intro="Whether it is a chatbot, a GST billing system, or a landing page, every project is held to the same standards."
        />

        <Stagger as="ol" className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-night-line bg-night-line sm:grid-cols-2 lg:grid-cols-3">
          {STANDARDS.map((s, i) => (
            <StaggerItem as="li" fade key={s.title} className="group bg-night p-7 transition-colors duration-300 hover:bg-night-2 sm:p-9">
              <span className="font-mono text-sm text-ember">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-6 text-xl font-semibold text-on-night">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-on-night-muted">{s.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
