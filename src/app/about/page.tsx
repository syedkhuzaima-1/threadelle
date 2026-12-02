import { Metadata } from 'next';
import { AboutPageContent } from '@/components/about-page-content';

export const metadata: Metadata = {
  title: 'Our Story',
  description: 'Discover the story behind Threadelle - a handmade crochet & knit boutique born from passion, patience, and the belief that every stitch tells a story.',
  openGraph: {
    title: 'Our Story | Threadelle',
    description: 'Stitch by stitch, we tell our story. Discover the artisan behind Threadelle.',
    images: [{ url: '/images/og-about.jpg', width: 1200, height: 630, alt: 'Threadelle Studio' }],
  },
};

export default function AboutPage() {
  return <AboutPageContent />;
}