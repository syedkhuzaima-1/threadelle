'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { MessageCircle, Sparkles, ArrowRight, Heart, PenTool, Scissors, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CustomOrdersCTAProps {
  className?: string;
}

const processSteps = [
  { icon: MessageCircle, title: 'Consult', description: 'Share your vision, colors, and inspiration via WhatsApp or email' },
  { icon: Yarn, title: 'Design', description: 'We create a custom sketch and yarn proposal with price estimate' },
  { icon: Scissors, title: 'Create', description: 'Your piece is handcrafted with updates at each milestone' },
  { icon: Heart, title: 'Deliver', description: 'Finished piece arrives beautifully packaged with care instructions' },
];

const faqs = [
  {
    question: 'How long does a custom order take?',
    answer: 'Typically 2-6 weeks depending on complexity and current queue. We\'ll give you a timeline during the consultation.',
  },
  {
    question: 'Can I choose specific yarn colors?',
    answer: 'Absolutely! We\'ll send you yarn swatches and color cards to choose from, or work with your inspiration photos.',
  },
  {
    question: 'What if I need changes during creation?',
    answer: 'We share progress photos at key stages. Minor adjustments are welcome; major changes may affect timeline and price.',
  },
  {
    question: 'Do you ship internationally?',
    answer: 'Yes! We ship worldwide. Shipping costs and customs fees vary by destination and are calculated at quote stage.',
  },
];

export function CustomOrdersCTA({ className }: CustomOrdersCTAProps) {
  return (
    <section
      className={cn('section bg-threadelle-terracotta-400 relative overflow-hidden', className)}
      aria-labelledby="custom-orders-heading"
    >
      {/* Background pattern */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[url('/images/patterns/crochet-pattern.svg')] opacity-5" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-threadelle-terracotta-300/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-threadelle-accent-mustard-300/20 rounded-full blur-3xl" />
      </div>

      <div className="relative container-threadelle">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="badge bg-threadelle-accent-mustard-100 text-threadelle-accent-mustard-800 mb-4 inline-block">
            Bespoke Service
          </span>
          <h2
            id="custom-orders-heading"
            className="font-heading text-display-sm sm:text-display-md md:text-display-lg font-medium text-threadelle-text-off-white mb-6 text-balance"
          >
            Dream It.{' '}
            <span className="text-threadelle-accent-mustard-300">We\'ll Stitch It.</span>
          </h2>
          <p className="font-body text-body-lg text-threadelle-terracotta-100 leading-relaxed text-pretty max-w-2xl mx-auto">
            Have a vision that\'s uniquely yours? From heirloom blankets in your grandmother\'s colors
            to a sweater designed for your exact measurements — we collaborate with you to bring
            your dream piece to life.
          </p>
        </motion.div>

        {/* Process Steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="mb-16 lg:mb-20"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.4 + index * 0.1 }}
                className="relative text-center group"
              >
                {/* Connecting line */}
                {index < 3 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: 'easeOut', delay: 0.6 + index * 0.1 }}
                    className="hidden lg:block absolute top-10 left-[100%] w-full h-px bg-gradient-to-r from-threadelle-terracotta-300 to-threadelle-accent-mustard-300"
                    aria-hidden="true"
                  />
                )}

                <div className="relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="w-20 h-20 mx-auto mb-4 rounded-full bg-threadelle-text-off-white/10 backdrop-blur-sm border border-threadelle-terracotta-300 flex items-center justify-center group-hover:bg-threadelle-accent-mustard-300/30 group-hover:border-threadelle-accent-mustard-400 transition-all duration-300"
                  >
                    <step.icon className="w-8 h-8 text-threadelle-text-off-white group-hover:text-threadelle-accent-mustard-300 transition-colors duration-300" aria-hidden="true" />
                  </motion.div>
                  <span className="badge bg-threadelle-accent-mustard-300/30 text-threadelle-accent-mustard-200 text-caption font-mono mb-3 inline-block">
                    Step {index + 1}
                  </span>
                  <h3 className="font-heading text-heading-sm font-medium text-threadelle-text-off-white mb-2">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-sm text-threadelle-terracotta-100 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 lg:mb-20"
        >
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '1234567890'}?text=Hello%20Threadelle!%20I%27d%20love%20to%20discuss%20a%20custom%20order.`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp btn-pill btn-lg group w-full sm:w-auto"
            aria-label="Start a custom order conversation on WhatsApp"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>Start on WhatsApp</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
          <Link
            href="/custom-order"
            className="btn bg-threadelle-text-off-white/10 text-threadelle-text-off-white border-2 border-threadelle-text-off-white/30 hover:bg-threadelle-text-off-white/20 hover:border-threadelle-text-off-white/50 btn-pill btn-lg group w-full sm:w-auto"
            aria-label="Fill out our custom order form"
          >
            <Sparkles className="w-5 h-5" aria-hidden="true" />
            <span>Custom Order Form</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h3 className="font-heading text-heading-lg font-medium text-threadelle-text-off-white text-center mb-8">
            Common Questions
          </h3>
          <div className="space-y-3" role="list" aria-label="Custom order frequently asked questions">
            {faqs.map((faq, index) => (
              <CustomOrderFAQItem key={index} faq={faq} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Decorative elements */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-32 bg-gradient-to-t from-threadelle-terracotta-400 to-transparent" aria-hidden="true" />
      </div>
    </section>
  );
}

interface CustomOrderFAQItemProps {
  faq: { question: string; answer: string };
  index: number;
}

function CustomOrderFAQItem({ faq, index }: CustomOrderFAQItemProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <motion.details
      className="group bg-threadelle-text-off-white/5 backdrop-blur-sm border border-threadelle-terracotta-300/30 rounded-xl overflow-hidden transition-all duration-300 hover:border-threadelle-terracotta-300/50"
      role="listitem"
    >
      <summary
        className="flex items-center justify-between p-5 cursor-pointer list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-threadelle-accent-mustard-400 focus-visible:ring-offset-2 focus-visible:ring-offset-threadelle-terracotta-400"
        onClick={(e) => {
          e.preventDefault();
          setIsOpen(!isOpen);
        }}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${index}`}
      >
        <span className="font-body text-body text-threadelle-text-off-white pr-10 text-left">
          {faq.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="flex-shrink-0 w-6 h-6 text-threadelle-accent-mustard-300"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-full h-full">
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.span>
      </summary>
      <motion.div
        id={`faq-answer-${index}`}
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <div className="px-5 pb-5 border-t border-threadelle-terracotta-300/20">
          <p className="font-body text-body-sm text-threadelle-terracotta-100 leading-relaxed">
            {faq.answer}
          </p>
        </div>
      </motion.div>
    </motion.details>
  );
}

import React from 'react';