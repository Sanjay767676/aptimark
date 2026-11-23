import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import JsonLd from '../../../components/JsonLd';
import SiteChrome from '../../../components/SiteChrome';
import { Button } from '../../../components/ui/button';
import { breadcrumbJsonLd, faqJsonLd, SITE_NAME, SITE_URL, webPageJsonLd } from '../../../seo';
import { formatDate, POSTS } from '../posts';

const post = POSTS.find((p) => p.slug === 'seo-friendly-website-guide')!;
const path = `/blog/${post.slug}`;

export const metadata: Metadata = {
  title: post.title,
  description: post.excerpt,
  alternates: { canonical: `${SITE_URL}${path}` },
  openGraph: {
    title: `${post.title} | ${SITE_NAME}`,
    description: post.excerpt,
    url: `${SITE_URL}${path}`,
    siteName: SITE_NAME,
    type: 'article',
    publishedTime: `${post.date}T00:00:00.000Z`,
    authors: [SITE_NAME],
    images: ['/white_aptimark.png'],
  },
};

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
  { name: 'SEO-friendly website guide', path },
];

const CHECKLIST = [
  'A unique, descriptive title tag on every page',
  'A meta description that summarises the page honestly',
  'One H1 per page, then a logical H2 → H3 hierarchy',
  'Short, readable URLs',
  'An XML sitemap submitted to Google Search Console',
  'A robots.txt that does not block important pages',
  'Canonical tags to avoid duplicate content',
  'Descriptive alt text on meaningful images',
  'Internal links between related pages',
  'HTTPS everywhere',
  'A layout that works on small phones',
  'Structured data that matches what is on the page',
];

const ARTICLE_FAQS = [
  {
    q: 'What makes a website SEO-friendly?',
    a: 'Clean semantic HTML, good performance, a mobile-friendly layout, accurate titles and descriptions, structured data, sensible URLs, and useful content. Search engines need to be able to crawl the pages and understand what each one is about.',
  },
  {
    q: 'Which Core Web Vitals matter?',
    a: 'Largest Contentful Paint (good: 2.5 seconds or less), Interaction to Next Paint (good: 200 milliseconds or less), and Cumulative Layout Shift (good: 0.1 or less). INP replaced First Input Delay in March 2024.',
  },
  {
    q: 'Does the framework matter for SEO?',
    a: 'Less than people think. What matters is that pages are delivered as real HTML, load quickly, and are easy to crawl. Frameworks like Next.js make that straightforward through server rendering and static generation.',
  },
];

export default function SeoFriendlyWebsiteGuide() {
  return (
    <SiteChrome breadcrumbItems={crumbs}>
      <JsonLd
        data={[
          webPageJsonLd({ name: post.title, description: post.excerpt, path }),
          breadcrumbJsonLd(crumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.excerpt,
            author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
            publisher: { '@id': `${SITE_URL}/#organization` },
            datePublished: post.date,
            dateModified: post.date,
            mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}${path}` },
          },
          faqJsonLd(ARTICLE_FAQS),
        ]}
      />

      <article className="container-x pb-24 pt-10 sm:pb-32 sm:pt-16">
        <header className="mx-auto max-w-3xl">
          <p className="rise flex flex-wrap items-center gap-3 text-sm text-muted">
            <span className="rounded-full bg-ember-soft px-3 py-1 text-ember">{post.category}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </p>
          <h1 className="rise mt-6 text-[2.3rem] font-semibold leading-[1.05] sm:text-5xl" style={{ ['--d' as string]: '80ms' }}>
            {post.title}
          </h1>
          <p className="rise mt-6 text-lg leading-relaxed text-muted sm:text-xl" style={{ ['--d' as string]: '160ms' }}>
            {post.excerpt}
          </p>
        </header>

        <div className="prose-apt mx-auto mt-12 max-w-3xl">
          <div className="not-prose rounded-2xl border border-line bg-card p-6">
            <p className="leading-relaxed text-ink">
              <strong>Short answer:</strong> an SEO-friendly website is one search engines can crawl easily and understand
              clearly — semantic HTML, fast pages, a mobile-friendly layout, accurate metadata, structured data, sensible
              URLs, and genuinely useful content. None of it guarantees rankings, but without it good content struggles to
              be found.
            </p>
          </div>

          <h2>1. Use semantic HTML</h2>
          <p>
            Use one <code>&lt;h1&gt;</code> per page and a logical heading order beneath it. Wrap areas in the elements
            that describe them — <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>,{' '}
            <code>&lt;article&gt;</code>, <code>&lt;footer&gt;</code>. This helps search engines and screen readers alike.
          </p>

          <h2>2. Meet the Core Web Vitals</h2>
          <p>Google measures real-world experience with three metrics. The &ldquo;good&rdquo; thresholds are:</p>
          <ul>
            <li><strong>Largest Contentful Paint (LCP):</strong> 2.5 seconds or less</li>
            <li><strong>Interaction to Next Paint (INP):</strong> 200 milliseconds or less</li>
            <li><strong>Cumulative Layout Shift (CLS):</strong> 0.1 or less</li>
          </ul>
          <p>
            In practice: compress and correctly size images, ship less JavaScript, reserve space for anything that loads
            late, and keep animations to <code>transform</code> and <code>opacity</code>.
          </p>

          <h2>3. Design for phones first</h2>
          <p>
            Google indexes the mobile version of your site. Text should be readable without zooming, buttons should be
            large enough to tap, and nothing should scroll sideways.
          </p>

          <h2>4. Add structured data</h2>
          <p>
            JSON-LD structured data (Organization, Article, FAQ, LocalBusiness and others) helps search engines understand
            your content and can make pages eligible for rich results. It must match what is visible on the page.
          </p>

          <h2>The technical checklist</h2>
          <ul className="not-prose mt-6 grid gap-3 sm:grid-cols-2">
            {CHECKLIST.map((item) => (
              <li key={item} className="flex gap-3 rounded-xl border border-line bg-card p-4 text-ink-2">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ink text-paper">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <h2>Optimising an existing site for Google</h2>
          <ol>
            <li><strong>Technical:</strong> fix crawl errors in Search Console, check robots.txt, submit a sitemap.</li>
            <li><strong>On-page:</strong> rewrite weak titles, descriptions, and headings.</li>
            <li><strong>Content:</strong> answer the questions your customers actually ask.</li>
            <li><strong>Experience:</strong> improve speed, mobile usability, and navigation.</li>
            <li><strong>Reputation:</strong> earn links and mentions from relevant, real sites.</li>
          </ol>

          <h2>Does the framework matter?</h2>
          <p>
            Less than people think. What matters is that each page is delivered as real HTML, loads quickly, and is easy to
            crawl. Next.js makes that straightforward with server rendering and static generation — which is why this site
            is built with it — but a well-built static site can do just as well.
          </p>
        </div>

        <aside className="mx-auto mt-16 max-w-3xl rounded-[var(--radius-card)] bg-ink p-8 text-paper sm:p-10">
          <h2 className="text-2xl font-semibold sm:text-3xl">Need a website built this way?</h2>
          <p className="mt-3 leading-relaxed text-on-night-muted">
            We build e-commerce sites, business and personal portfolios, educational websites, and landing pages with these basics included.
          </p>
          <Button asChild variant="light" className="mt-7">
            <Link href="/contact">
              Get in touch
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
            </Link>
          </Button>
        </aside>
      </article>
    </SiteChrome>
  );
}
