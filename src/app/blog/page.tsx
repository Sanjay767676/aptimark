import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import JsonLd from '../../components/JsonLd';
import SiteChrome from '../../components/SiteChrome';
import { PageHero } from '../../components/sections/PageHero';
import { CtaBand } from '../../components/sections/CtaBand';
import { Stagger, StaggerItem } from '../../components/motion';
import { breadcrumbJsonLd, pageMetadata, SITE_NAME, SITE_URL, webPageJsonLd } from '../../seo';
import { formatDate, POSTS } from './posts';

const title = 'Blog — Notes on Web Design, Development & SEO';
const description = 'Practical, plain-language notes from Aptimark Solutions on building fast, accessible, search-friendly websites.';

export const metadata: Metadata = pageMetadata({ title, description, path: '/blog' });

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
];

export default function BlogPage() {
  return (
    <SiteChrome breadcrumbItems={crumbs}>
      <JsonLd
        data={[
          webPageJsonLd({ name: title, description, path: '/blog' }),
          breadcrumbJsonLd(crumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: `${SITE_NAME} Blog`,
            url: `${SITE_URL}/blog`,
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
        ]}
      />
      <PageHero
        eyebrow="Blog"
        title="Notes from Aptimark."
        intro="Practical writing on building websites that work. New posts are added as they are written — no filler."
      />

      <section aria-label="Posts" className="container-x pb-24 sm:pb-32">
        <Stagger as="ul" className="divide-y divide-line border-y border-line">
          {POSTS.map((post) => (
            <StaggerItem as="li" key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group grid gap-4 py-10 sm:grid-cols-12 sm:gap-8">
                <div className="flex gap-3 text-sm text-muted sm:col-span-3 sm:flex-col sm:gap-1">
                  <span className="text-ember">{post.category}</span>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </div>
                <div className="sm:col-span-8">
                  <h2 className="text-2xl font-semibold transition-colors group-hover:text-ember sm:text-3xl">{post.title}</h2>
                  <p className="mt-3 max-w-2xl leading-relaxed text-muted">{post.excerpt}</p>
                  <p className="mt-4 text-sm text-muted">{post.readTime}</p>
                </div>
                <ArrowUpRight
                  className="hidden h-6 w-6 justify-self-end text-muted transition-[transform,color] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ember sm:col-span-1 sm:block"
                  aria-hidden="true"
                />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
      <CtaBand />
    </SiteChrome>
  );
}
