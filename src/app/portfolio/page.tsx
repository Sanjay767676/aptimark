import type { Metadata } from 'next';
import JsonLd from '../../components/JsonLd';
import SiteChrome from '../../components/SiteChrome';
import { HonestWork } from '../../components/sections/HonestWork';
import { ServicesOverview } from '../../components/sections/Services';
import { CtaBand } from '../../components/sections/CtaBand';
import { breadcrumbJsonLd, pageMetadata, webPageJsonLd } from '../../seo';

const title = 'Our Clients';
const description =
  'Aptimark Solutions works with 7+ active clients across AI, software, websites, and automation — with support after launch.';

export const metadata: Metadata = pageMetadata({ title, description, path: '/portfolio' });

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Clients', path: '/portfolio' },
];

export default function PortfolioPage() {
  return (
    <SiteChrome breadcrumbItems={crumbs}>
      <JsonLd data={[webPageJsonLd({ name: title, description, path: '/portfolio' }), breadcrumbJsonLd(crumbs)]} />
      <div className="-mt-10 sm:-mt-14 [&>section]:border-t-0 [&>section]:bg-transparent">
        <HonestWork headingAs="h1" />
      </div>
      <ServicesOverview />
      <CtaBand />
    </SiteChrome>
  );
}
