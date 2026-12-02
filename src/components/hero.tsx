'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ShoppingBag, MessageCircle, Sparkles, Scissors } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HeroProps {
  className?: string;
}

export function Hero({ className }: HeroProps) {
  const scrollDownAnimation = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: 1.2, duration: 0.8, ease: 'easeOut' },
  };

  const floatingYarnAnimation = {
    animate: {
      y: [0, -15, 0],
      rotate: [0, 2, 0, -2, 0],
    },
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  };

  const floatingMatAnimation = {
    animate: {
      y: [0, 10, 0],
      rotate: [0, -1, 0, 1, 0],
    },
    transition: {
      duration: 7,
      repeat: Infinity,
      ease: 'easeInOut',
      delay: 1,
    },
  };

  return (
    <section
      className={cn(
        'relative min-h-screen flex items-center justify-center overflow-hidden bg-threadelle-hero',
        className
      )}
      aria-labelledby="hero-heading"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Floating yarn ball */}
        <motion.div
          className="absolute top-20 left-10 w-24 h-24"
          style={floatingYarnAnimation}
          aria-hidden="true"
        >
          <div className="relative w-full h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-threadelle-terracotta-300 to-threadelle-terracotta-500 rounded-full shadow-threadelle-lg" />
            <div className="absolute inset-4 bg-gradient-to-br from-threadelle-terracotta-200 to-threadelle-terracotta-400 rounded-full opacity-60" />
            {/* Yarn texture lines */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full text-threadelle-terracotta-600/30">
                <path d="M50 10 Q70 30 50 50 Q30 70 50 90" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M50 10 Q65 30 50 50 Q35 70 50 90" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
                <path d="M50 10 Q70 25 50 50 Q30 75 50 90" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" opacity="0.3" />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Floating crochet mat */}
        <motion.div
          className="absolute bottom-20 right-10 w-32 h-32"
          style={floatingMatAnimation}
          aria-hidden="true"
        >
          <div className="relative w-full h-full bg-threadelle-background-tertiary rounded-2xl shadow-threadelle p-3">
            <svg viewBox="0 0 80 80" className="w-full h-full text-threadelle-terracotta-300" aria-hidden="true">
              <defs>
                <pattern id="crochetPattern" patternUnits="userSpaceOnUse" width="20" height="20">
                  <circle cx="10" cy="10" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M10 0 V20 M0 10 H20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                </pattern>
              </defs>
              <rect width="80" height="80" fill="url(#crochetPattern)" rx="8" />
            </svg>
          </div>
        </motion.div>

        {/* Subtle gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-threadelle-terracotta-100/50 rounded-full blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-threadelle-accent-mustard-100/50 rounded-full blur-3xl" aria-hidden="true" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-threadelle-accent-burgundy-100/30 rounded-full blur-3xl" aria-hidden="true" />
      </div>

      {/* Main content */}
      <div className="relative z-10 container-threadelle px-4 py-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2 badge-primary px-4 py-2 text-body-sm">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Handmade with Love</span>
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="font-heading text-display-xl sm:text-display-lg md:text-display-md lg:text-display-xl font-medium text-threadelle-text-dark-brown mb-8 text-balance"
          >
            Stitch by stitch,{' '}
            <span className="text-gradient-primary">we tell our story</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
            className="font-body text-body-lg sm:text-heading-sm md:text-heading-md lg:text-heading-lg text-threadelle-text-warm-brown max-w-2xl mx-auto mb-12 leading-relaxed text-pretty"
          >
            Discover handcrafted crochet & knit creations where every loop holds intention,
            every color sings, and every piece carries the warmth of artisan hands.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link
              href="/shop"
              className="btn-primary btn-pill btn-lg group"
              aria-label="Browse our handmade collection"
            >
              <ShoppingBag className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              <span>Shop Collection</span>
            </Link>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '1234567890'}?text=Hello%20Threadelle!%20I%27d%20love%20to%20inquire%20about%20a%20custom%20order.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp btn-pill btn-lg group"
              aria-label="Message us on WhatsApp for custom orders"
            >
              <MessageCircle className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              <span>Custom Order</span>
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-8 text-body-sm text-threadelle-text-muted"
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-threadelle-terracotta-400" aria-hidden="true" />
              Made to Order
            </span>
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-threadelle-terracotta-400" aria-hidden="true" />
              Sustainable Yarns
            </span>
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-threadelle-terracotta-400" aria-hidden="true" />
              Worldwide Shipping
            </span>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          {...scrollDownAnimation}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-threadelle-text-muted"
          aria-hidden="true"
        >
          <span className="text-caption uppercase tracking-widest">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-10 border-2 border-threadelle-terracotta-300 rounded-full flex justify-center pt-2"
          >
            <div className="w-1.5 h-1.5 bg-threadelle-terracotta-400 rounded-full" />
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative border at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-threadelle-background to-transparent" aria-hidden="true" />
    </section>
  );
}