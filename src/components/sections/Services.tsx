import Link from 'next/link';
import { ArrowUpRight, Bot, Boxes, MonitorSmartphone, Workflow, type LucideIcon } from 'lucide-react';
import { SERVICES, type ServiceIcon } from '../../content';
import { Stagger, StaggerItem, Reveal } from '../motion';
import { SectionHeading } from './SectionHeading';

export const SERVICE_ICONS: Record<ServiceIcon, LucideIcon> = {
  ai: Bot,
  software: Boxes,
  website: MonitorSmartphone,
  automation: Workflow,
};

export function ServicesOverview() {
  return (
    <section aria-labelledby="services-title" className="border-t border-line bg-paper py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What we do"
            title={<span id="services-title">AI, software, websites, and automation.</span>}
            intro="Four areas, one team. Pick one, or combine them — like a website with a built-in chatbot, or billing software that automates its own reminders."
          />
          <Reveal>
            <Link href="/services" className="group inline-flex min-h-11 items-center gap-2 font-medium text-ink underline-offset-8 hover:underline">
              All service details
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <Stagger as="ul" className="mt-14 grid gap-4 md:grid-cols-2">
          {SERVICES.map((s, i) => {
            const Icon = SERVICE_ICONS[s.icon];
            return (
              <StaggerItem as="li" key={s.id}>
                <Link
                  href={`/services#${s.id}`}
                  className="group relative flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-card p-6 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-ink/40 hover:shadow-[0_24px_50px_-28px_rgba(20,20,19,0.35)] sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-paper text-ink transition-colors duration-300 group-hover:bg-ember group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </div>
                  <h3 className="mt-8 text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{s.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${s.title} includes`}>
                    {s.items.map((item) => (
                      <li key={item.name} className="rounded-full border border-line bg-paper px-3 py-1 text-sm text-ink-2">
                        {item.name}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-medium text-ink">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

export function ServicesDetailed() {
  return (
    <div className="divide-y divide-line border-y border-line">
      {SERVICES.map((s, i) => {
        const Icon = SERVICE_ICONS[s.icon];
        return (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="py-14 sm:py-20">
            <div className="grid gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-paper">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-sm text-muted">0{i + 1} / 0{SERVICES.length}</span>
                  </div>
                  <h2 id={`${s.id}-title`} className="mt-6 text-3xl font-semibold sm:text-4xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted">{s.summary}</p>
                  <p className="mt-6 text-sm text-ink-2">
                    <span className="eyebrow mr-2">Good for</span>
                    {s.goodFor}
                  </p>
                </div>
              </Reveal>
              <Stagger as="ul" className="grid gap-3 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
                {s.items.map((item) => (
                  <StaggerItem
                    as="li"
                    key={item.name}
                    className="rounded-2xl border border-line bg-card p-5 transition-colors duration-300 hover:border-ink/30 sm:p-6"
                  >
                    <h3 className="text-lg font-semibold">{item.name}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{item.desc}</p>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </section>
        );
      })}
    </div>
  );
}
