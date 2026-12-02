import { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { FeaturedProducts } from '@/components/featured-products';
import { AboutSection } from '@/components/about-section';
import { CustomOrdersCTA } from '@/components/custom-orders-cta';
import { NewsletterSection } from '@/components/newsletter-section';
import { Footer } from '@/components/footer';

export const metadata: Metadata = {
  title: 'Handmade Crochet & Knit Boutique',
  description: 'Discover Threadelle\'s handmade crochet and knit creations. Each piece is stitched with patience, love, and colors that tell a story.',
  openGraph: {
    title: 'Threadelle | Handmade Crochet & Knit Boutique',
    description: 'Stitch by stitch, we tell our story. Discover handmade crochet and knit creations crafted with love.',
    images: [{ url: '/images/og-home.jpg', width: 1200, height: 630, alt: 'Threadelle Homepage' }],
  },
};

export default function HomePage() {
  return (
    <main id="main-content" className="min-h-screen">
      <Hero />
      <FeaturedProducts />
      <AboutSection />
      <CustomOrdersCTA />
      <NewsletterSection />
      <Footer />
    </main>
  );
}