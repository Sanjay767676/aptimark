import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Archivo, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import JsonLd from '../components/JsonLd';
import { MotionProvider } from '../components/motion';
import { organizationJsonLd, SITE_DESCRIPTION, SITE_LOGO_URL, SITE_NAME, SITE_URL, websiteJsonLd } from '../seo';
import '../index.css';

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', display: 'swap' });
const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk', display: 'swap' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap', weight: ['400', '500'] });

const defaultTitle = `${SITE_NAME} — AI, Software, Websites & Automation in Coimbatore`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: defaultTitle, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  keywords: [
    'AI chatbot development Coimbatore',
    'AI integration for websites',
    'CRM software Coimbatore',
    'HRM software',
    'LMS development',
    'GST billing software',
    'e-way billing software',
    'e-commerce website development',
    'business automation',
    'website development Coimbatore',
    'Aptimark Solutions',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: { canonical: `${SITE_URL}/`, languages: { 'en-IN': `${SITE_URL}/` } },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    title: defaultTitle,
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_IN',
    images: [SITE_LOGO_URL],
  },
  twitter: { card: 'summary_large_image', title: defaultTitle, description: SITE_DESCRIPTION, images: [SITE_LOGO_URL] },
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png', media: '(prefers-color-scheme: light)' },
      { url: '/white_aptimark.png', type: 'image/png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/apple-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#f6f4ef',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${archivo.variable} ${grotesk.variable} ${jetbrains.variable}`}>
      <body>
        <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
