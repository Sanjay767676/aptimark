import { FAQS, SERVICES, COMPANY } from './content';

export const SITE_URL = 'https://www.aptimarksolutions.in';
export const SITE_NAME = COMPANY.name;
export const SITE_DESCRIPTION =
  'Aptimark Solutions in Coimbatore builds custom AI chatbots, business software (CRM, HRM, LMS, GST billing, e-way billing), websites, and automations at a low cost — without compromising delivery or security.';
export const SITE_LOGO_URL = `${SITE_URL}/white_aptimark.png`;

export const NAVIGATION_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Process', href: '/process' },
  { label: 'Clients', href: '/portfolio' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
];

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: COMPANY.address.street,
  addressLocality: COMPANY.address.city,
  addressRegion: COMPANY.address.region,
  addressCountry: COMPANY.address.countryCode,
};

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: { '@type': 'ImageObject', url: SITE_LOGO_URL },
  image: SITE_LOGO_URL,
  description: SITE_DESCRIPTION,
  email: COMPANY.email,
  address: postalAddress,
  contactPoint: {
    '@type': 'ContactPoint',
    email: COMPANY.email,
    contactType: 'customer service',
    availableLanguage: ['English', 'Tamil'],
  },
  areaServed: { '@type': 'Country', name: 'India' },
  knowsAbout: ['AI chatbots', 'AI integration', 'CRM software', 'HRM software', 'LMS', 'GST billing software', 'E-way billing', 'E-commerce websites', 'Business automation'],
};

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: { '@id': `${SITE_URL}/#organization` },
};

export function absoluteUrl(path = '/') {
  if (path.startsWith('http')) return path;
  return `${SITE_URL}${path === '/' ? '/' : path}`;
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageJsonLd({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
  };
}

export function faqJsonLd(faqs = FAQS) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
}

export function serviceCatalogJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `${SITE_NAME} services`,
    itemListElement: SERVICES.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        description: service.summary,
        provider: { '@id': `${SITE_URL}/#organization` },
      },
    })),
  };
}

/** Shared metadata builder so every page gets canonical + OG tags consistently. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }) {
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      type: 'website' as const,
      locale: 'en_IN',
      images: ['/white_aptimark.png'],
    },
  };
}
