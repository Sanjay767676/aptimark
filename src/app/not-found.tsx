import Link from 'next/link';
import SiteChrome from '../components/SiteChrome';
import { Button } from '../components/ui/button';

export default function NotFound() {
  return (
    <SiteChrome>
      <section className="container-x grid min-h-[70vh] place-items-center py-24 text-center">
        <div>
          <p className="eyebrow">Error 404</p>
          <h1 className="mt-5 text-5xl font-semibold sm:text-6xl">This page doesn&apos;t exist.</h1>
          <p className="mx-auto mt-5 max-w-md text-lg text-muted">It may have moved, or the link may be wrong.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild variant="ink">
              <Link href="/">Back to home</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
