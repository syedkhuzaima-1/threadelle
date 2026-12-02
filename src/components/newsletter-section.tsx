'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState } from 'react';
import { Mail, Sparkles, Check, Loader2, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { validateEmail } from '@/lib/utils';

interface NewsletterSectionProps {
  className?: string;
}

export function NewsletterSection({ className }: NewsletterSectionProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address');
      return;
    }

    setStatus('submitting');
    setMessage('');

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus('success');
      setMessage('Welcome to Threadelle! Check your inbox for a special welcome gift.');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Something went wrong. Please try again later.');
    }
  };

  return (
    <section
      className={cn('section bg-threadelle-background-tertiary relative overflow-hidden', className)}
      aria-labelledby="newsletter-heading"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-threadelle-terracotta-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-threadelle-accent-mustard-100/50 rounded-full blur-3xl" />
        {/* Subtle pattern */}
        <div className="absolute inset-0 bg-[url('/images/patterns/subtle-dots.svg')] opacity-20" />
      </div>

      <div className="relative container-threadelle">
        <div className="max-w-2xl mx-auto text-center">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-10"
          >
            <span className="badge-primary mb-4 inline-block">Stay Connected</span>
            <h2
              id="newsletter-heading"
              className="font-heading text-display-sm sm:text-display-md font-medium text-threadelle-text-dark-brown mb-4 text-balance"
            >
              Join Our{' '}
              <span className="text-gradient-primary">Inner Circle</span>
            </h2>
            <p className="font-body text-body-lg text-threadelle-text-warm-brown leading-relaxed text-pretty">
              Be the first to know about new collections, exclusive colorways, and behind-the-scenes
              stories from the studio. No spam, just stitches.
            </p>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-6 mb-10 text-body-sm text-threadelle-text-muted"
          >
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-threadelle-accent-forest-green-500" aria-hidden="true" />
              Early access to limited editions
            </span>
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-threadelle-accent-forest-green-500" aria-hidden="true" />
              Subscriber-only colorways
            </span>
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-threadelle-accent-forest-green-500" aria-hidden="true" />
              Studio stories & tips
            </span>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
            className="relative max-w-md mx-auto"
            noValidate
          >
            <div className="relative">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-threadelle-text-muted pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="newsletter-email"
                type="email"
                name="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                placeholder="your@email.com"
                className={cn(
                  'input pl-12 pr-14 py-4 text-body-lg',
                  status === 'error' && 'border-threadelle-accent-burgundy-400 focus:border-threadelle-accent-burgundy-500 focus:ring-threadelle-accent-burgundy-200',
                  status === 'success' && 'border-threadelle-accent-forest-green-400 focus:border-threadelle-accent-forest-green-500 focus:ring-threadelle-accent-forest-green-200'
                )}
                disabled={status === 'submitting' || status === 'success'}
                autoComplete="email"
                aria-describedby={status === 'error' ? 'newsletter-error' : status === 'success' ? 'newsletter-success' : undefined}
                aria-invalid={status === 'error'}
              />
              <button
                type="submit"
                disabled={status === 'submitting' || status === 'success' || !validateEmail(email)}
                className={cn(
                  'absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full transition-all duration-200',
                  'bg-threadelle-terracotta-400 text-threadelle-text-off-white hover:bg-threadelle-terracotta-500',
                  'disabled:opacity-50 disabled:cursor-not-allowed',
                  status === 'success' && 'bg-threadelle-accent-forest-green-500 cursor-default'
                )}
                aria-label={status === 'submitting' ? 'Subscribing...' : status === 'success' ? 'Subscribed!' : 'Subscribe to newsletter'}
              >
                {status === 'submitting' ? (
                  <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                ) : status === 'success' ? (
                  <Check className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Status Messages */}
            {status === 'error' && (
              <motion.p
                id="newsletter-error"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="form-error mt-3 text-center"
                role="alert"
              >
                <span className="w-4 h-4 flex-shrink-0" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-full h-full">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="15" y1="9" x2="9" y2="15" />
                    <line x1="9" y1="9" x2="15" y2="15" />
                  </svg>
                </span>
                {message}
              </motion.p>
            )}

            {status === 'success' && (
              <motion.p
                id="newsletter-success"
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3, ease: 'bounce-gentle' }}
                className="text-body-sm text-threadelle-accent-forest-green-700 mt-3 text-center flex items-center justify-center gap-2"
                role="status"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                {message}
              </motion.p>
            )}

            <p className="font-body text-caption text-threadelle-text-muted mt-4 text-center">
              By subscribing, you agree to our{' '}
              <a href="/privacy" className="underline hover:text-threadelle-terracotta-500 transition-colors">
                Privacy Policy
              </a>
              {'. '}Unsubscribe anytime.
            </p>
          </motion.form>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.6 }}
            className="mt-12 flex items-center justify-center gap-4 text-threadelle-text-muted"
          >
            <Sparkles className="w-5 h-5 text-threadelle-terracotta-300" aria-hidden="true" />
            <span className="font-body text-body-sm">Join 2,000+ fellow stitch enthusiasts</span>
            <Sparkles className="w-5 h-5 text-threadelle-terracotta-300" aria-hidden="true" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}