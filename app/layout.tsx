import './globals.css';

import { Footer } from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteConfig } from '@/config/site';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// تعریف اسکیما برای هویت‌بخشی بهتر به گوگل
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  'name': 'Masoumeh Ashrafi',
  'jobTitle': 'Frontend Engineer & PhD Candidate in Architecture',
  'url': 'https://www.masoumeh-ashrafi.ir',
  'sameAs': [
    'https://github.com/masoumeh-ashrafi',
    'https://www.linkedin.com/in/masoumeh-ashrafi-96250825a/'
  ],
  'knowsAbout': ['React', 'Next.js', 'TypeScript', 'Web Architecture', 'Frontend Performance', 'SEO'],
  'worksFor': {
    '@type': 'Organization',
    'name': 'Independent'
  }
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.masoumeh-ashrafi.ir'),
  title: {
    default: `${siteConfig.name} | Frontend Engineer & Architecture Researcher`,
template: `%s | ${siteConfig.name}`,
  },
  description:
  'Frontend Engineer and Architecture PhD candidate specializing in React, Next.js, TypeScript, performance-focused UI, accessible interfaces, and SEO-ready web applications at the intersection of architecture and software.',

  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    'Masoumeh Ashrafi',
    'Frontend Engineer',
    'React Developer',
    'Next.js Developer',
    'TypeScript Developer',
    'Frontend Portfolio',
    'Web Performance',
    'SEO Frontend',
    'Accessible UI',
    'UI Architecture',
    'Architecture'
  ],
  other:{
enamad: "79592966",
},
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: `${siteConfig.name} Portfolio`,
    title: `${siteConfig.name} | Frontend Engineer`,
    description:
      'Frontend Engineer building fast, accessible, and SEO-ready web interfaces with React, Next.js, and TypeScript.',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} Frontend Engineer Portfolio`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | Frontend Engineer`,
    description:
      'Frontend Engineer building fast, accessible, and SEO-ready web interfaces with React, Next.js, and TypeScript.',
    images: ['/twitter-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: "91ff5717875106e9",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <SpeedInsights />
      </body>
    </html>
  );
}
