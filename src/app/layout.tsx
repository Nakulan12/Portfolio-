import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nakulan.in'),
  title: {
    default: 'Nakulan — Software Engineer | Backend, Cloud & AI',
    template: '%s | Nakulan',
  },
  description:
    'Nakulan R. is a Software Engineering student building backend systems, cloud applications, and AI-powered software.',
  keywords: [
    'Nakulan',
    'Nakulan R',
    'Nakulan R.',
    'Nakulan portfolio',
    'Nakulan R portfolio',
    'Nakulan software engineer',
    'Nakulan software developer',
    'Nakulan backend developer',
    'Nakulan cloud engineer',
    'Nakulan AI ML',
    'Nakulan Coimbatore',
    'Nakulan R software engineer',
    'Nakulan GitHub',
    'Nakulan LinkedIn',
    'nakulan.in',
  ],
  authors: [{ name: 'Nakulan R.', url: 'https://nakulan.in' }],
  creator: 'Nakulan R.',
  publisher: 'Nakulan',
  alternates: {
    canonical: 'https://nakulan.in/',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: 'https://nakulan.in/',
    siteName: 'Nakulan',
    title: 'Nakulan — Software Engineer | Backend, Cloud & AI',
    description:
      'Nakulan R. is a Software Engineering student building backend systems, cloud applications, and AI-powered software.',
    images: [
      {
        url: 'https://nakulan.in/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Nakulan R. — Software Engineer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nakulan — Software Engineer | Backend, Cloud & AI',
    description:
      'Nakulan R. is a Software Engineering student building backend systems, cloud applications, and AI-powered software.',
    images: ['https://nakulan.in/og-image.svg'],
    creator: '@Nakulan12',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLdGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://nakulan.in/#website',
      url: 'https://nakulan.in/',
      name: 'Nakulan',
      alternateName: 'Nakulan R.',
      description:
        'Nakulan R. is a Software Engineering student building backend systems, cloud applications, and AI-powered software.',
      publisher: {
        '@id': 'https://nakulan.in/#person',
      },
      inLanguage: 'en-US',
    },
    {
      '@type': 'ProfilePage',
      '@id': 'https://nakulan.in/#webpage',
      url: 'https://nakulan.in/',
      name: 'Nakulan — Software Engineer | Backend, Cloud & AI',
      isPartOf: {
        '@id': 'https://nakulan.in/#website',
      },
      about: {
        '@id': 'https://nakulan.in/#person',
      },
      mainEntity: {
        '@id': 'https://nakulan.in/#person',
      },
      description:
        'Nakulan R. is a Software Engineering student building backend systems, cloud applications, and AI-powered software.',
      inLanguage: 'en-US',
    },
    {
      '@type': 'Person',
      '@id': 'https://nakulan.in/#person',
      name: 'Nakulan R.',
      alternateName: 'Nakulan',
      url: 'https://nakulan.in/',
      image: 'https://nakulan.in/og-image.svg',
      jobTitle: 'Software Engineer',
      description:
        'Software Engineering student building backend systems, cloud applications, and AI-powered software.',
      sameAs: [
        'https://github.com/Nakulan12',
        'https://linkedin.com/in/nakulan-r',
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Coimbatore',
        addressCountry: 'IN',
      },
      knowsAbout: [
        'Backend Engineering',
        'Cloud Computing',
        'Distributed Systems',
        'C++',
        'C#',
        'ASP.NET Core',
        'SQL',
        'PostgreSQL',
        'Python',
        'Artificial Intelligence',
        'Docker',
        'System Design',
      ],
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'Sri Krishna Arts and Science College',
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
