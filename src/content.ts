/**
 * Single source of truth for everything the site says about Aptimark.
 *
 * Rule for editing this file: only write what is true today.
 * No invented clients, reviews, metrics, team members, or founding dates.
 * When something real changes (client count, a published review), update it here.
 */

export const COMPANY = {
  name: 'Aptimark Solutions',
  shortName: 'Aptimark',
  tagline: 'AI, software, websites, and automation for growing businesses — from Coimbatore.',
  email: 'contact@aptimarksolutions.in',
  activeClients: '7+',
  address: {
    street: 'No. 8/2, Venus Garden Street',
    city: 'Coimbatore',
    region: 'Tamil Nadu',
    country: 'India',
    countryCode: 'IN',
  },
} as const;

export const FULL_ADDRESS = `${COMPANY.address.street}, ${COMPANY.address.city}, ${COMPANY.address.region}, ${COMPANY.address.country}`;

export type ServiceIcon = 'ai' | 'software' | 'website' | 'automation';

export type ServiceItem = { name: string; desc: string };

export type Service = {
  id: string;
  icon: ServiceIcon;
  title: string;
  summary: string;
  items: ServiceItem[];
  goodFor: string;
};

export const SERVICES: Service[] = [
  {
    id: 'ai-solutions',
    icon: 'ai',
    title: 'AI solutions',
    summary: 'Put AI to work on your own business data — on your website, in your support, and inside your existing tools.',
    items: [
      {
        name: 'Custom chatbots',
        desc: 'Chatbots trained on your products, services, and FAQs that answer customers and capture leads around the clock.',
      },
      {
        name: 'AI integration for existing websites',
        desc: 'Add AI features — smart search, assistants, content tools — to the website you already have, without rebuilding it.',
      },
    ],
    goodFor: 'Businesses answering the same customer questions every day, or wanting AI on a site they already run.',
  },
  {
    id: 'software',
    icon: 'software',
    title: 'Business software',
    summary: 'Custom software that fits how your business actually runs — instead of bending your process around an off-the-shelf tool.',
    items: [
      {
        name: 'Headless SaaS (AI & MCP-friendly)',
        desc: 'API-first software that AI assistants and agents can connect to through the Model Context Protocol (MCP).',
      },
      { name: 'LMS', desc: 'Learning management systems for courses, students, batches, assessments, and progress tracking.' },
      { name: 'CRM', desc: 'Track leads, customers, follow-ups, and sales in one place.' },
      { name: 'HRM', desc: 'Employee records, attendance, leave, and payroll inputs.' },
      { name: 'Billing software with GST filing', desc: 'GST-ready invoicing with features that support your GST filing.' },
      { name: 'E-way billing', desc: 'Generate and manage e-way bills alongside your invoices.' },
    ],
    goodFor: 'Teams running on spreadsheets, or paying for tools that only half fit.',
  },
  {
    id: 'websites',
    icon: 'website',
    title: 'Websites',
    summary: 'Fast, mobile-first websites that explain what you do clearly and make it easy for people to contact or buy from you.',
    items: [
      { name: 'E-commerce', desc: 'Online stores with product catalogues, cart, checkout, and order management.' },
      { name: 'Business portfolios', desc: 'Company websites that present your services and build trust.' },
      { name: 'Personal portfolios', desc: 'Professional sites for individuals, freelancers, and creators.' },
      { name: 'Educational websites', desc: 'Sites for schools, institutes, coaching centres, and course creators.' },
      { name: 'Landing pages', desc: 'Focused single pages for a product, campaign, or launch.' },
    ],
    goodFor: 'Any business that needs to be found, trusted, and contacted online.',
  },
  {
    id: 'automation',
    icon: 'automation',
    title: 'Automation',
    summary: 'Whatever repetitive work slows your business down, we can automate it — tailored to your process, not a template.',
    items: [
      { name: 'Workflow automation', desc: 'Connect the tools you already use so tasks move forward without manual steps.' },
      { name: 'Reports & reminders', desc: 'Scheduled reports, payment reminders, and follow-ups that send themselves.' },
      { name: 'Data entry & sync', desc: 'Move data between forms, spreadsheets, and software automatically.' },
      { name: 'Anything else you repeat', desc: 'Tell us the task — if it follows a pattern, we can usually automate it.' },
    ],
    goodFor: 'Owners and teams losing hours every week to copy-paste work.',
  },
];

export type Step = {
  n: string;
  title: string;
  body: string;
  youGet: string;
};

export const PROCESS: Step[] = [
  {
    n: '01',
    title: 'Free intro call',
    body: 'We talk about your business, what is slowing you down, and what you need built. No pitch deck, no obligation.',
    youGet: 'An honest view of whether we are the right fit.',
  },
  {
    n: '02',
    title: 'Written scope & quote',
    body: 'Features, timeline, and price — written down before any work begins, so nothing is a surprise later.',
    youGet: 'A clear document you can say yes or no to.',
  },
  {
    n: '03',
    title: 'Design',
    body: 'Screens and flows for mobile and desktop, based on your real data and process. You review and approve before we build.',
    youGet: 'Designs you have signed off on.',
  },
  {
    n: '04',
    title: 'Build',
    body: 'Development on a private link you can open and test at any point, with regular progress updates.',
    youGet: 'Visibility the whole way through.',
  },
  {
    n: '05',
    title: 'Launch & support',
    body: 'We deploy, test the important flows and security, and walk your team through it. After launch, we keep supporting you.',
    youGet: 'A working system and someone to call.',
  },
];

export const STANDARDS = [
  {
    title: 'Low cost, not low quality',
    body: 'Pricing that works for small and growing businesses — without cutting corners on delivery or security.',
  },
  {
    title: 'Security from day one',
    body: 'Access control, encrypted connections, validated inputs, and up-to-date dependencies are part of every build.',
  },
  {
    title: 'Support that stays',
    body: 'We do not disappear after launch. When something needs fixing or changing, we are there to help.',
  },
  {
    title: 'AI & MCP ready',
    body: 'Software is built API-first, so AI tools and agents can connect to it as your business grows.',
  },
  {
    title: 'Mobile first',
    body: 'Most people use your website or software on a phone. Every screen is designed for small screens first.',
  },
  {
    title: 'Delivered as agreed',
    body: 'Scope, timeline, and price are written down before work starts, and progress is shared as we go.',
  },
];

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: 'How much does it cost?',
    a: 'We keep costs low for every business, but the exact price depends on what you need. After a free call we send a written quote with a fixed scope, so you know the price before anything starts.',
  },
  {
    q: 'Do you have existing clients?',
    a: `Yes — we currently work with ${COMPANY.activeClients} active clients. We are happy to talk about relevant work on a call.`,
  },
  {
    q: 'Can you add AI to my existing website?',
    a: 'Yes. We can add a custom chatbot or other AI features to the website you already have, without rebuilding it from scratch.',
  },
  {
    q: 'Does your billing software handle GST and e-way bills?',
    a: 'Yes. Our billing software includes GST-ready invoicing with GST filing features, and e-way bill generation.',
  },
  {
    q: 'What does "headless" and "MCP-friendly" mean?',
    a: 'Headless software exposes everything through an API instead of being locked to one screen. MCP (Model Context Protocol) is an open standard that lets AI assistants connect to software — so your system can work with AI tools now and later.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Yes. We support every client after launch — fixes, changes, and questions — so you are never left on your own.',
  },
  {
    q: 'How do you keep costs low without cutting corners?',
    a: 'We keep overheads small and scope projects carefully, so you pay for the work that matters. Delivery and security are never where we save.',
  },
  {
    q: 'Do you only work with businesses in Coimbatore?',
    a: 'We are based in Coimbatore and happy to meet locally, but most work happens over calls, email, and shared links, so we work with clients anywhere.',
  },
];
