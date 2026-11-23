import Link from 'next/link';
import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { Header } from './site/Header';
import { Footer } from './site/Footer';

type SiteChromeProps = {
  children: ReactNode;
  breadcrumbItems?: Array<{ name: string; path: string }>;
};

export default function SiteChrome({ children, breadcrumbItems = [] }: SiteChromeProps) {
  return (
    <>
      <Header />
      <main id="main" className="pt-16 sm:pt-[4.5rem]">
        {breadcrumbItems.length > 1 && (
          <nav aria-label="Breadcrumb" className="container-x pt-8 sm:pt-10">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              {breadcrumbItems.map((item, index) => {
                const isLast = index === breadcrumbItems.length - 1;
                return (
                  <li key={item.path} className="inline-flex items-center gap-1.5">
                    {isLast ? (
                      <span aria-current="page" className="text-ink">
                        {item.name}
                      </span>
                    ) : (
                      <Link href={item.path} className="transition-colors hover:text-ink">
                        {item.name}
                      </Link>
                    )}
                    {!isLast && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}
        {children}
      </main>
      <Footer />
    </>
  );
}
