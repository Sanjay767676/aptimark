import JsonLd from '../components/JsonLd';
import SiteChrome from '../components/SiteChrome';
import { Hero } from '../components/sections/Hero';
import { ServicesOverview } from '../components/sections/Services';
import { Standards } from '../components/sections/Standards';
import { Process } from '../components/sections/Process';
import { HonestWork } from '../components/sections/HonestWork';
import { Faq } from '../components/sections/Faq';
import { CtaBand } from '../components/sections/CtaBand';
import { breadcrumbJsonLd, faqJsonLd, SITE_DESCRIPTION, SITE_NAME, webPageJsonLd } from '../seo';

export default function HomePage() {
  return (
    <SiteChrome>
      <JsonLd
        data={[
          webPageJsonLd({ name: SITE_NAME, description: SITE_DESCRIPTION, path: '/' }),
          breadcrumbJsonLd([{ name: 'Home', path: '/' }]),
          faqJsonLd(),
        ]}
      />
      <Hero />
      <ServicesOverview />
      <Standards />
      <Process />
      <HonestWork />
      <Faq />
      <CtaBand />
    </SiteChrome>
  );
}
