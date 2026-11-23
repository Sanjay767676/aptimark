'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu } from 'lucide-react';
import { Logo } from './Logo';
import { Button } from '../ui/button';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '../ui/sheet';
import { NAVIGATION_LINKS } from '../../seo';
import { COMPANY } from '../../content';
import { cn } from '../../lib/utils';

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled
          ? 'border-b border-line bg-paper/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <div className="container-x flex h-16 items-center justify-between gap-6 sm:h-[4.5rem]">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAVIGATION_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-[0.925rem] transition-colors',
                    isActive(link.href) ? 'text-ink' : 'text-muted hover:text-ink',
                  )}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span aria-hidden="true" className="absolute inset-x-4 -bottom-0.5 h-px bg-ink" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" variant="ink" className="hidden sm:inline-flex">
            <Link href="/contact">
              Start a project
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" aria-hidden="true" />
            </Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex h-full flex-col px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-20">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
                <nav aria-label="Mobile">
                  <ul className="space-y-1">
                    {[{ label: 'Home', href: '/' }, ...NAVIGATION_LINKS, { label: 'Contact', href: '/contact' }].map(
                      (link, i) => (
                        <li key={link.href} className="rise" style={{ ['--d' as string]: `${80 + i * 40}ms` }}>
                          <SheetClose asChild>
                            <Link
                              href={link.href}
                              aria-current={pathname === link.href ? 'page' : undefined}
                              className={cn(
                                'flex min-h-12 items-center justify-between border-b border-line py-3 font-display text-2xl tracking-tight',
                                pathname === link.href ? 'text-ember' : 'text-ink',
                              )}
                            >
                              {link.label}
                              <ArrowUpRight className="h-5 w-5 text-muted" aria-hidden="true" />
                            </Link>
                          </SheetClose>
                        </li>
                      ),
                    )}
                  </ul>
                </nav>
                <div className="mt-auto space-y-4">
                  <SheetClose asChild>
                    <Button asChild size="lg" className="w-full">
                      <Link href="/contact">Book a free call</Link>
                    </Button>
                  </SheetClose>
                  <a href={`mailto:${COMPANY.email}`} className="block text-center text-sm text-muted underline-offset-4 hover:underline">
                    {COMPANY.email}
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
