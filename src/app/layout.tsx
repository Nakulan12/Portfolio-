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
  title: 'Nakulan R. — Software Engineer | Backend • Cloud • Systems • AI',
  description: 'Nakulan R. is a software engineering student focused on backend development, cloud engineering, systems, and AI-powered applications.',
  keywords: [
    'Nakulan R',
    'Software Engineer',
    'Backend Engineer',
    'Cloud Engineer',
    'AI Engineer',
    'M.Sc Software Systems',
    'Coimbatore',
    'nakulan.in'
  ],
  authors: [{ name: 'Nakulan R.' }],
  creator: 'Nakulan R.',
  metadataBase: new URL('https://nakulan.in'),
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'Nakulan R. — Software Engineer',
    description: 'Backend • Cloud • Systems • AI. Official professional digital identity of Nakulan R.',
    url: 'https://nakulan.in',
    siteName: 'Nakulan R. Portfolio',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Nakulan R. — Software Engineer',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nakulan R. — Software Engineer',
    description: 'Backend • Cloud • Systems • AI',
    images: ['/og-image.svg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-editorial-bg text-charcoal antialiased selection:bg-editorial-accent-light selection:text-editorial-accent">
        {children}
      </body>
    </html>
  );
}
