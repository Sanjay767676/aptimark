export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string; // ISO date the current version was published
};

/** Only list posts that actually exist as pages. */
export const POSTS: Post[] = [
  {
    slug: 'seo-friendly-website-guide',
    title: 'How to build an SEO-friendly website: a practical checklist',
    excerpt:
      'Semantic HTML, Core Web Vitals, structured data, and the technical basics that help search engines read your site — explained without the hype.',
    category: 'Technical SEO',
    readTime: '6 min read',
    date: '2026-11-18',
  },
];

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
