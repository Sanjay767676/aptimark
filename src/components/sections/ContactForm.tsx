'use client';

import { useId, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Mail } from 'lucide-react';
import { SERVICES, COMPANY } from '../../content';
import { Button } from '../ui/button';
import { Input, Label, Textarea } from '../ui/field';
import { cn, mailto } from '../../lib/utils';

type Errors = Partial<Record<'name' | 'email' | 'phone' | 'message', string>>;

/**
 * No backend: the form composes an email in the visitor's own mail app.
 * That is honest about what happens to their message and needs no server.
 */
export function ContactForm() {
  const id = useId();
  const [picked, setPicked] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  const toggle = (title: string) =>
    setPicked((prev) => (prev.includes(title) ? prev.filter((p) => p !== title) : [...prev, title]));

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const business = String(data.get('business') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    const next: Errors = {};
    if (!name) next.name = 'Please add your name.';
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Please add an email we can reply to.';
    const digits = phone.replace(/\D/g, '');
    if (!/^[+\d\s()-]+$/.test(phone) || digits.length < 10 || digits.length > 15)
      next.phone = 'Please add a phone number, e.g. +91 98765 43210.';
    if (message.length < 10) next.message = 'A sentence or two about the project helps us prepare.';
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }

    const details = [`Name: ${name}`, `Email: ${email}`, `Phone: ${phone}`];
    if (business) details.push(`Business / website: ${business}`);
    if (picked.length) details.push(`Interested in: ${picked.join(', ')}`);
    const body = `${details.join('\n')}\n\n${message}`;

    window.location.href = mailto(`Project enquiry from ${name}`, body);
    setOpened(true);
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-6" aria-describedby={`${id}-note`}>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${id}-name`}>Your name</Label>
          <Input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id}-name-err` : undefined}
          />
          {errors.name && <p id={`${id}-name-err`} className="mt-2 text-sm text-ember">{errors.name}</p>}
        </div>
        <div>
          <Label htmlFor={`${id}-email`}>Email</Label>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id}-email-err` : undefined}
          />
          {errors.email && <p id={`${id}-email-err`} className="mt-2 text-sm text-ember">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${id}-phone`}>Phone number</Label>
          <Input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${id}-phone-err` : undefined}
          />
          {errors.phone && <p id={`${id}-phone-err`} className="mt-2 text-sm text-ember">{errors.phone}</p>}
        </div>
        <div>
          <Label htmlFor={`${id}-business`}>
            Business or website <span className="font-normal text-muted">(optional)</span>
          </Label>
          <Input id={`${id}-business`} name="business" autoComplete="organization" />
        </div>
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-medium text-ink">
          What do you need? <span className="font-normal text-muted">(pick any)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((s) => {
            const on = picked.includes(s.title);
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(s.title)}
                className={cn(
                  'inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm transition-colors duration-200 cursor-pointer',
                  on ? 'border-ink bg-ink text-paper' : 'border-line-strong bg-card text-ink-2 hover:border-ink',
                )}
              >
                {on && <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />}
                {s.title}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div>
        <Label htmlFor={`${id}-message`}>Tell us about the project</Label>
        <Textarea
          id={`${id}-message`}
          name="message"
          rows={5}
          placeholder="What does your business do, and what would you like built or automated?"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? `${id}-message-err` : undefined}
        />
        {errors.message && <p id={`${id}-message-err`} className="mt-2 text-sm text-ember">{errors.message}</p>}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          Write the email
          <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
        </Button>
        <p id={`${id}-note`} className="text-sm text-muted sm:max-w-xs sm:text-right">
          This opens your email app with the message filled in. Nothing is stored on this site.
        </p>
      </div>

      <div aria-live="polite">
        {opened && (
          <p className="flex items-start gap-3 rounded-2xl border border-line bg-card p-4 text-sm text-ink-2">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
            <span>
              Your email app should have opened. If it didn&apos;t, write to{' '}
              <a className="font-medium text-ink underline underline-offset-4" href={`mailto:${COMPANY.email}`}>
                {COMPANY.email}
              </a>
              .
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
