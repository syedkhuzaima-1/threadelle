'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { PenTool, Heart, Leaf, Sparkles, Award } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AboutSectionProps {
  className?: string;
}

const values = [
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Every stitch is placed with intention and care. We believe the energy of the maker lives in each finished piece.',
    color: 'text-threadelle-accent-burgundy-500',
    bgColor: 'bg-threadelle-accent-burgundy-50',
  },
  {
    icon: Yarn,
    title: 'Artisan Quality',
    description: 'We use only the finest natural fibers — merino wool, baby alpaca, organic cotton, and silk blends — sourced responsibly.',
    color: 'text-threadelle-terracotta-500',
    bgColor: 'bg-threadelle-terracotta-50',
  },
  {
    icon: Leaf,
    title: 'Sustainable Practice',
    description: 'Small-batch production means less waste. We work with eco-conscious suppliers and use plastic-free packaging.',
    color: 'text-threadelle-accent-forest-green-500',
    bgColor: 'bg-threadelle-accent-forest-green-50',
  },
  {
    icon: Sparkles,
    title: 'Unique by Design',
    description: 'No two pieces are exactly alike. The beauty of handmade lies in its subtle variations — each tells its own story.',
    color: 'text-threadelle-accent-mustard-500',
    bgColor: 'bg-threadelle-accent-mustard-50',
  },
];

const stats = [
  { value: '200+', label: 'Happy Customers', icon: Heart },
  { value: '50+', label: 'Unique Designs', icon: Sparkles },
  { value: '100%', label: 'Natural Fibers', icon: Leaf },
  { value: '5★', label: 'Average Rating', icon: Award },
];

export function AboutSection({ className }: AboutSectionProps) {
  return (
    <section
      className={cn('section bg-threadelle-background-secondary relative overflow-hidden', className)}
      aria-labelledby="about-heading"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-threadelle-terracotta-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-threadelle-accent-mustard-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative container-threadelle">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="badge-primary mb-4 inline-block">Our Story</span>
          <h2
            id="about-heading"
            className="font-heading text-display-sm sm:text-display-md md:text-display-lg font-medium text-threadelle-text-dark-brown mb-6 text-balance"
          >
            Stitched with{' '}
            <span className="text-gradient-primary">Purpose & Passion</span>
          </h2>
          <p className="font-body text-body-lg text-threadelle-text-warm-brown leading-relaxed text-pretty">
            Threadelle began in a sunlit corner of a home studio, where the rhythm of hook and yarn
            became a meditation. What started as personal therapy blossomed into a calling — creating
            pieces that carry warmth from our hands to your home.
          </p>
        </motion.div>

        {/* Two-column layout: Image + Values */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-threadelle-xl bg-threadelle-background-tertiary">
              <Image
                src="/images/about/artisan-hands.jpg"
                alt="Artisan hands crocheting a terracotta yarn piece"
                fill
                className="object-cover"
                priority
                placeholder="blur"
                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
              />
              {/* Decorative overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-threadelle-text-dark-brown/20 via-transparent to-transparent" aria-hidden="true" />
            </div>

            {/* Floating stats badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -left-6 lg:-bottom-8 lg:-left-8 bg-white rounded-2xl shadow-threadelle-lg p-6 border border-threadelle-terracotta-100"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-threadelle-terracotta-100 flex items-center justify-center">
                  <Yarn className="w-7 h-7 text-threadelle-terracotta-500" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-heading-lg font-semibold text-threadelle-text-dark-brown">12+</p>
                  <p className="font-body text-body-sm text-threadelle-text-muted">Years of Craft</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative yarn ball */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 3, 0, -3, 0],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -right-4 w-20 h-20 lg:-top-6 lg:-right-6 lg:w-24 lg:h-24"
              aria-hidden="true"
            >
              <div className="relative w-full h-full">
                <div className="absolute inset-0 bg-gradient-to-br from-threadelle-terracotta-300 to-threadelle-terracotta-500 rounded-full shadow-threadelle" />
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full text-threadelle-terracotta-600/30">
                  <path d="M50 10 Q70 30 50 50 Q30 70 50 90" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M50 10 Q65 30 50 50 Q35 70 50 90" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
                </svg>
              </div>
            </motion.div>
          </motion.div>

          {/* Values Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="space-y-6"
          >
            {/* Values Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((value, index) => (
                <motion.article
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.1 }}
                  className={cn(
                    'p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-threadelle-md',
                    value.bgColor,
                    'border-threadelle-terracotta-100'
                  )}
                >
                  <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mb-4', value.bgColor.replace('bg-', 'bg-').replace('50', '100'), value.color)}>
                    <value.icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-heading-sm font-medium text-threadelle-text-dark-brown mb-2">
                    {value.title}
                  </h3>
                  <p className="font-body text-body-sm text-threadelle-text-warm-brown leading-relaxed">
                    {value.description}
                  </p>
                </motion.article>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-threadelle-terracotta-100">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: 'bounce-gentle', delay: 0.4 + index * 0.08 }}
                  className="text-center p-4 bg-threadelle-background rounded-xl"
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <stat.icon className="w-5 h-5 text-threadelle-terracotta-400" aria-hidden="true" />
                  </div>
                  <p className="font-heading text-heading-lg font-semibold text-threadelle-text-dark-brown">
                    {stat.value}
                  </p>
                  <p className="font-body text-caption text-threadelle-text-muted mt-0.5">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
          className="mt-20 lg:mt-24"
        >
          <div className="text-center mb-12">
            <span className="badge-secondary mb-4 inline-block">Our Process</span>
            <h3 className="font-heading text-display-sm font-medium text-threadelle-text-dark-brown mb-4">
              From Fiber to Finished Piece
            </h3>
            <p className="font-body text-body-lg text-threadelle-text-warm-brown max-w-2xl mx-auto">
              Every Threadelle creation follows a thoughtful journey — from selecting the perfect yarn
              to the final quality check before it reaches your hands.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Select', description: 'Curating premium, sustainable fibers from trusted mills', icon: Leaf },
              { step: '02', title: 'Design', description: 'Sketching patterns inspired by nature and architecture', icon: Sparkles },
              { step: '03', title: 'Create', description: 'Hand-crocheting or knitting each piece with patience', icon: Yarn },
              { step: '04', title: 'Finish', description: 'Blocking, weaving ends, and quality inspection', icon: Award },
            ].map((process, index) => (
              <motion.article
                key={process.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.6 + index * 0.1 }}
                className="relative text-center p-6 bg-white rounded-2xl border border-threadelle-terracotta-100 hover:shadow-threadelle-md hover:border-threadelle-terracotta-200 transition-all duration-300"
              >
                {/* Connecting line */}
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 right-[-100%] w-[200%] h-px bg-gradient-to-r from-threadelle-terracotta-100 via-threadelle-terracotta-200 to-threadelle-terracotta-100" aria-hidden="true" />
                )}

                <div className="relative z-10">
                  <span className="badge-primary text-caption font-mono mb-4 inline-block">{process.step}</span>
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-threadelle-terracotta-50 flex items-center justify-center">
                    <process.icon className="w-7 h-7 text-threadelle-terracotta-500" aria-hidden="true" />
                  </div>
                  <h4 className="font-heading text-heading-sm font-medium text-threadelle-text-dark-brown mb-2">
                    {process.title}
                  </h4>
                  <p className="font-body text-body-sm text-threadelle-text-muted leading-relaxed">
                    {process.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}