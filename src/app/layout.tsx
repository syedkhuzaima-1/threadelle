import type { Metadata, Viewport } from 'next';
import { Playfair_Display, DM_Sans, JetBrains_Mono } from 'next/font/google';
import '../styles/globals.css';
import { Header } from '@/components/header';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-dm-sans',
  weight: ['400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
  weight: ['400', '500', '600', '700'],
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FDFBF7' },
    { media: '(prefers-color-scheme: dark)', color: '#3D2E2E' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: {
    default: 'Threadelle | Handmade Crochet & Knit Boutique',
    template: '%s | Threadelle',
  },
  description: 'Discover Threadelle\'s handmade crochet and knit creations. Each piece is stitched with patience, love, and colors that tell a story. Shop artisan hats, scarves, sweaters, and custom orders.',
  keywords: [
    'handmade crochet',
    'knitwear',
    'artisan clothing',
    'custom crochet',
    'handmade accessories',
    'yarn crafts',
    'Threadelle',
  ],
  authors: [{ name: 'Threadelle' }],
  creator: 'Threadelle',
  publisher: 'Threadelle',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Threadelle',
    title: 'Threadelle | Handmade Crochet & Knit Boutique',
    description: 'Stitch by stitch, we tell our story. Discover handmade crochet and knit creations crafted with love.',
    images: [
      {
        url: '/images/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'Threadelle - Handmade Crochet & Knit Boutique',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Threadelle | Handmade Crochet & Knit Boutique',
    description: 'Stitch by stitch, we tell our story. Discover handmade crochet and knit creations.',
    images: ['/images/og-default.jpg'],
    creator: '@threadelle._',
  },
  verification: {
    google: 'your-google-verification-code',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
    other: [
      {
        rel: 'icon',
        type: 'image/svg+xml',
        url: '/favicon.svg',
      },
    ],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap" media="print" onLoad="this.media='all'" />
      </head>
      <body className="font-body antialiased bg-threadelle-background text-threadelle-text-warm-brown">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-white focus:text-threadelle-terracotta-600"
        >
          Skip to main content
        </a>
        <Header />
        {children}
      </body>
    </html>
  );
}