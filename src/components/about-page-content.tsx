'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { PenTool, Heart, Leaf, Sparkles, Award, Scissors, Ruler, Truck, RotateCcw, Shield, Calendar, Users, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AboutPageContent() {
  const values = [
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every stitch is placed with intention and care. We believe the energy of the maker lives in each finished piece, carrying warmth from our hands to your home.',
      color: 'text-threadelle-accent-burgundy-500',
      bgColor: 'bg-threadelle-accent-burgundy-50',
      borderColor: 'border-threadelle-accent-burgundy-100',
    },
    {
      icon: Yarn,
      title: 'Artisan Quality',
      description: 'We use only the finest natural fibers — merino wool, baby alpaca, organic cotton, and silk blends — sourced responsibly from trusted mills worldwide.',
      color: 'text-threadelle-terracotta-500',
      bgColor: 'bg-threadelle-terracotta-50',
      borderColor: 'border-threadelle-terracotta-100',
    },
    {
      icon: Leaf,
      title: 'Sustainable Practice',
      description: 'Small-batch production means less waste. We work with eco-conscious suppliers, use plastic-free packaging, and offset our carbon footprint.',
      color: 'text-threadelle-accent-forest-green-500',
      bgColor: 'bg-threadelle-accent-forest-green-50',
      borderColor: 'border-threadelle-accent-forest-green-100',
    },
    {
      icon: Sparkles,
      title: 'Unique by Design',
      description: 'No two pieces are exactly alike. The beauty of handmade lies in its subtle variations — each tells its own story and carries its own character.',
      color: 'text-threadelle-accent-mustard-500',
      bgColor: 'bg-threadelle-accent-mustard-50',
      borderColor: 'border-threadelle-accent-mustard-100',
    },
  ];

  const timeline = [
    {
      year: '2012',
      title: 'First Stitch',
      description: 'Started crocheting as therapy during a difficult time. Discovered the meditative rhythm of hook and yarn.',
      icon: Yarn,
    },
    {
      year: '2015',
      title: 'Gifts for Friends',
      description: 'Began making pieces for friends and family. Their joy and requests planted the seed for something more.',
      icon: Heart,
    },
    {
      year: '2018',
      title: 'First Market',
      description: 'Debuted at a local artisan market. Sold out in 3 hours. Realized there was a real desire for handmade quality.',
      icon: Sparkles,
    },
    {
      year: '2020',
      title: 'Threadelle Born',
      description: 'Officially launched Threadelle as a brand. Named for the threads that tell our stories.',
      icon: Award,
    },
    {
      year: '2022',
      title: 'Studio Space',
      description: 'Moved into a sunlit studio space. Expanded to custom orders and began teaching workshops.',
      icon: Users,
    },
    {
      year: '2024',
      title: 'Today',
      description: 'Shipping worldwide, collaborating with dream clients, and still stitching every piece by hand with the same love.',
      icon: Star,
    },
  ];

  const stats = [
    { value: '200+', label: 'Happy Customers', icon: Heart },
    { value: '50+', label: 'Unique Designs', icon: Sparkles },
    { value: '100%', label: 'Natural Fibers', icon: Leaf },
    { value: '12+', label: 'Years of Craft', icon: Calendar },
  ];

  const processSteps = [
    { step: '01', icon: Yarn, title: 'Select Fibers', description: 'Curating premium, sustainable yarns from trusted mills worldwide' },
    { step: '02', icon: Scissors, title: 'Design Patterns', description: 'Sketching original patterns inspired by nature and architecture' },
    { step: '03', icon: Ruler, title: 'Handcraft', description: 'Crocheting or knitting each piece with patience and precision' },
    { step: '04', icon: Shield, title: 'Quality Check', description: 'Blocking, measuring, and inspecting every detail' },
    { step: '05', icon: Heart, title: 'Package with Care', description: 'Wrapping in plastic-free packaging with a handwritten note' },
    { step: '06', icon: Truck, title: 'Ship Worldwide', description: 'Carbon-neutral shipping to your door with tracking' },
  ];

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-lg bg-threadelle-hero relative overflow-hidden" aria-labelledby="about-hero-heading">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-threadelle-terracotta-100/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-threadelle-accent-mustard-100/30 rounded-full blur-3xl" />
        </div>

        <div className="relative container-threadelle">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-4xl mx-auto text-center"
          >
            <span className="badge-primary mb-6 inline-block">Our Story</span>
            <h1
              id="about-hero-heading"
              className="font-heading text-display-xl sm:text-display-lg md:text-display-xl font-medium text-threadelle-text-dark-brown mb-6 text-balance"
            >
              Stitch by Stitch,{' '}
              <span className="text-gradient-primary">We Tell Our Story</span>
            </h1>
            <p className="font-body text-body-xl sm:text-heading-sm md:text-heading-md lg:text-heading-lg text-threadelle-text-warm-brown leading-relaxed text-pretty max-w-3xl mx-auto">
              Threadelle began in a sunlit corner of a home studio, where the rhythm of hook and yarn
              became a meditation. What started as personal therapy blossomed into a calling — creating
              pieces that carry warmth from our hands to your home.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section bg-threadelle-background" aria-labelledby="values-heading">
        <div className="container-threadelle">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="badge-primary mb-4 inline-block">Our Values</span>
            <h2 id="values-heading" className="font-heading text-display-sm sm:text-display-md font-medium text-threadelle-text-dark-brown mb-6 text-balance">
              The Threads That{' '}
              <span className="text-gradient-primary">Bind Us</span>
            </h2>
            <p className="font-body text-body-lg text-threadelle-text-warm-brown leading-relaxed">
              Every decision we make — from the yarns we choose to the way we package your order —
              is guided by these core principles.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.article
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.1 }}
                className={cn(
                  'p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-threadelle-lg',
                  value.bgColor,
                  value.borderColor
                )}
              >
                <div className={cn('w-14 h-14 rounded-xl flex items-center justify-center mb-6', value.bgColor.replace('50', '100'), value.color)}>
                  <value.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-heading-md font-medium text-threadelle-text-dark-brown mb-3">
                  {value.title}
                </h3>
                <p className={cn('font-body text-body text-threadelle-text-warm-brown leading-relaxed', value.color)}>
                  {value.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section bg-threadelle-background-tertiary" aria-labelledby="timeline-heading">
        <div className="container-threadelle">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="badge-secondary mb-4 inline-block">Journey</span>
            <h2 id="timeline-heading" className="font-heading text-display-sm sm:text-display-md font-medium text-threadelle-text-dark-brown mb-6 text-balance">
              From First Stitch to{' '}
              <span className="text-gradient-primary">Today</span>
            </h2>
          </motion.div>

          <div className="relative max-w-3xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-threadelle-terracotta-200 via-threadelle-terracotta-300 to-threadelle-terracotta-200" aria-hidden="true" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.1 }}
                className="relative pl-20 pb-12 last:pb-0"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 top-1 w-8 h-8 rounded-full bg-white border-4 flex items-center justify-center z-10" style={{ borderColor: `var(--tw-border-opacity)` }}>
                  <item.icon className={cn('w-4 h-4', 'text-threadelle-terracotta-500')} aria-hidden="true" />
                </div>

                <div className="bg-white rounded-2xl border border-threadelle-terracotta-100 p-6 shadow-threadelle hover:shadow-threadelle-md transition-shadow duration-300">
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="font-mono text-heading-sm font-semibold text-threadelle-terracotta-500">{item.year}</span>
                    <h3 className="font-heading text-heading-md font-medium text-threadelle-text-dark-brown">{item.title}</h3>
                  </div>
                  <p className="font-body text-body text-threadelle-text-warm-brown leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section bg-threadelle-background" aria-labelledby="stats-heading">
        <div className="container-threadelle">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <h2 id="stats-heading" className="sr-only">Our Impact</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'bounce-gentle', delay: index * 0.1 }}
                className="text-center p-8 bg-white rounded-2xl border border-threadelle-terracotta-100 shadow-threadelle hover:shadow-threadelle-lg transition-shadow duration-300"
              >
                <div className="flex items-center justify-center gap-2 mb-3">
                  <stat.icon className="w-6 h-6 text-threadelle-terracotta-400" aria-hidden="true" />
                </div>
                <p className="font-heading text-display-sm font-semibold text-threadelle-text-dark-brown">
                  {stat.value}
                </p>
                <p className="font-body text-body-sm text-threadelle-text-muted mt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section bg-threadelle-background-tertiary" aria-labelledby="process-heading">
        <div className="container-threadelle">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="badge-primary mb-4 inline-block">Our Process</span>
            <h2 id="process-heading" className="font-heading text-display-sm sm:text-display-md font-medium text-threadelle-text-dark-brown mb-6 text-balance">
              From Fiber to{' '}
              <span className="text-gradient-primary">Finished Piece</span>
            </h2>
            <p className="font-body text-body-lg text-threadelle-text-warm-brown leading-relaxed">
              Every Threadelle creation follows a thoughtful journey — each step done by hand with intention.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((process, index) => (
              <motion.article
                key={process.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.1 }}
                className="relative p-6 bg-white rounded-2xl border border-threadelle-terracotta-100 hover:shadow-threadelle-md hover:border-threadelle-terracotta-200 transition-all duration-300"
              >
                <span className="badge-primary text-caption font-mono mb-4 inline-block">{process.step}</span>
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-threadelle-terracotta-50 flex items-center justify-center">
                  <process.icon className="w-7 h-7 text-threadelle-terracotta-500" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-heading-md font-medium text-threadelle-text-dark-brown mb-2 text-center">
                  {process.title}
                </h3>
                <p className="font-body text-body text-threadelle-text-muted leading-relaxed text-center">
                  {process.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="section bg-threadelle-background" aria-labelledby="founder-heading">
        <div className="container-threadelle">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
          >
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-threadelle-xl bg-threadelle-background-tertiary">
                <Image
                  src="/images/about/founder.jpg"
                  alt="Threadelle founder in studio surrounded by yarn"
                  fill
                  className="object-cover"
                  priority
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            >
              <span className="badge-secondary mb-4 inline-block">Founder's Note</span>
              <h2 id="founder-heading" className="font-heading text-display-sm sm:text-display-md font-medium text-threadelle-text-dark-brown mb-6 text-balance">
                A Note from the{' '}
                <span className="text-gradient-primary">Maker</span>
              </h2>
              <div className="space-y-6 font-body text-body-lg text-threadelle-text-warm-brown leading-relaxed">
                <p>
                  Hi, I'm the hands behind Threadelle. I started crocheting in 2012 during a season of life
                  that felt overwhelming. The repetitive motion of pulling loops through loops became my
                  meditation — a way to quiet the noise and create something tangible, something beautiful.
                </p>
                <p>
                  What began as personal therapy soon became gifts for friends, then a market stall, then
                  this little brand. But the heart of it hasn't changed: every piece is still made by my
                  hands, in my sunlit studio, with the same patience and love as that very first stitch.
                </p>
                <p>
                  When you choose Threadelle, you're not just buying a hat or a blanket. You're welcoming
                  a piece of my story into your home. You're supporting slow fashion, sustainable fibers,
                  and the belief that handmade matters.
                </p>
                <p className="font-heading text-heading-md font-medium text-threadelle-text-dark-brown">
                  Thank you for being here. Truly.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '1234567890'}?text=Hello!%20Just%20wanted%20to%20say%20I%20love%20your%20work.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp btn-pill"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378 9.86 9.86 0 01-1.481-4.94 9.872 9.872 0 015.16-5.155 9.873 9.873 0 014.832 1.342 9.874 9.874 0 011.384 4.997 9.865 9.865 0 01-5.048 5.133c-.376.007-.739.007-1.103.007h-.004zm0 0" />
                  </svg>
                  <span>Say Hello</span>
                </a>
                <a href="/shop" className="btn-outline btn-pill">
                  <span>Shop Collection</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-threadelle-terracotta-400 relative overflow-hidden" aria-labelledby="cta-heading">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0 bg-[url('/images/patterns/crochet-pattern.svg')] opacity-5" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-threadelle-terracotta-300/20 rounded-full blur-3xl" />
        </div>

        <div className="relative container-threadelle text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h2 id="cta-heading" className="font-heading text-display-sm sm:text-display-md font-medium text-threadelle-text-off-white mb-6 text-balance">
              Ready to Find Your{' '}
              <span className="text-threadelle-accent-mustard-300">Perfect Piece</span>
            </h2>
            <p className="font-body text-body-xl text-threadelle-terracotta-100 mb-10 max-w-2xl mx-auto leading-relaxed">
              Browse our collection of handcrafted treasures, or let's collaborate on something made just for you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/shop" className="btn bg-threadelle-text-off-white text-threadelle-terracotta-600 hover:bg-threadelle-text-off-white/90 btn-pill btn-xl group">
                <span>Shop Collection</span>
                <Sparkles className="w-6 h-6 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '1234567890'}?text=Hello%20Threadelle!%20I%27d%20love%20to%20discuss%20a%20custom%20order.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp btn-pill btn-xl group"
              >
                <MessageCircle className="w-6 h-6" aria-hidden="true" />
                <span>Custom Order</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

import Link from 'next/link';