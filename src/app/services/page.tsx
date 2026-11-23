import type { Metadata } from 'next';
import JsonLd from '../../components/JsonLd';
import SiteChrome from '../../components/SiteChrome';
import { PageHero } from '../../components/sections/PageHero';
import { ServicesDetailed } from '../../components/sections/Services';
import { Faq } from '../../components/sections/Faq';
import { CtaBand } from '../../components/sections/CtaBand';
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceCatalogJsonLd, webPageJsonLd } from '../../seo';

const title = 'AI, Software, Website & Automation Services in Coimbatore';
const description =
  'Custom chatbots, AI integration, headless SaaS, LMS, CRM, HRM, GST billing and e-way billing software, websites, and business automation from Aptimark Solutions.';

export const metadata: Metadata = pageMetadata({ title, description, path: '/services' });

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
];

export default function ServicesPage() {
  return (
    <SiteChrome breadcrumbItems={crumbs}>
      <JsonLd data={[webPageJsonLd({ name: title, description, path: '/services' }), breadcrumbJsonLd(crumbs), serviceCatalogJsonLd(), faqJsonLd()]} />
      <PageHero
        eyebrow="Services"
        title="Everything we build, in one place."
        intro="AI solutions, business software, websites, and automation — each quoted individually after a free call, at a low cost and with support after launch."
      />
      <div className="container-x">
        <ServicesDetailed />
      </div>
      <Faq />
      <CtaBand />
    </SiteChrome>
  );
}
