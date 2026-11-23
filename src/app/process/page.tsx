import type { Metadata } from 'next';
import JsonLd from '../../components/JsonLd';
import SiteChrome from '../../components/SiteChrome';
import { Process } from '../../components/sections/Process';
import { Standards } from '../../components/sections/Standards';
import { CtaBand } from '../../components/sections/CtaBand';
import { breadcrumbJsonLd, pageMetadata, webPageJsonLd } from '../../seo';

const title = 'How We Work — Our Project Process';
const description =
  'From a free intro call to launch and ongoing support: the five steps of an Aptimark project, and what you get at each one.';

export const metadata: Metadata = pageMetadata({ title, description, path: '/process' });

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Process', path: '/process' },
];

export default function ProcessPage() {
  return (
    <SiteChrome breadcrumbItems={crumbs}>
      <JsonLd data={[webPageJsonLd({ name: title, description, path: '/process' }), breadcrumbJsonLd(crumbs)]} />
      <div className="-mt-10 sm:-mt-14">
        <Process headingAs="h1" />
      </div>
      <Standards />
      <div className="pt-24 sm:pt-32">
        <CtaBand />
      </div>
    </SiteChrome>
  );
}
