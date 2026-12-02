'use client';

import Link from 'next/link';
import { Instagram, MessageCircle, Mail, MapPin, Clock, ArrowRight, Heart, PenTool, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FooterProps {
  className?: string;
}

const navigation = {
  shop: [
    { label: 'All Creations', href: '/shop' },
    { label: 'Hats & Beanies', href: '/shop?category=hats' },
    { label: 'Scarves & Wraps', href: '/shop?category=scarves' },
    { label: 'Sweaters & Cardigans', href: '/shop?category=sweaters' },
    { label: 'Blankets & Throws', href: '/shop?category=blankets' },
    { label: 'Accessories', href: '/shop?category=accessories' },
    { label: 'Baby Collection', href: '/shop?category=baby' },
    { label: 'Home Decor', href: '/shop?category=home-decor' },
  ],
  discover: [
    { label: 'Our Story', href: '/about' },
    { label: 'Custom Orders', href: '/custom-order' },
    { label: 'Yarn Guide', href: '/yarn-guide' },
    { label: 'Care Instructions', href: '/care-guide' },
    { label: 'Gift Cards', href: '/gift-cards' },
    { label: 'Journal', href: '/journal' },
  ],
  support: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'Shipping Info', href: '/shipping' },
    { label: 'Returns & Exchanges', href: '/returns' },
    { label: 'FAQs', href: '/faq' },
    { label: 'Size Guide', href: '/size-guide' },
    { label: 'Wholesale', href: '/wholesale' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'Accessibility', href: '/accessibility' },
  ],
};

const socialLinks = [
  {
    platform: 'instagram',
    label: 'Instagram',
    href: 'https://instagram.com/threadelle._',
    icon: Instagram,
  },
  {
    platform: 'whatsapp',
    label: 'WhatsApp',
    href: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '1234567890'}`,
    icon: MessageCircle,
  },
  {
    platform: 'email',
    label: 'Email',
    href: 'mailto:hello@threadelle.com',
    icon: Mail,
  },
];

const contactInfo = [
  { icon: MapPin, label: 'Studio', value: 'Sunlit Corner Studio, Creative District' },
  { icon: Clock, label: 'Hours', value: 'Mon-Fri 10am-6pm, Sat 11am-4pm' },
  { icon: Mail, label: 'Email', value: 'hello@threadelle.com' },
  { icon: MessageCircle, label: 'WhatsApp', value: '+1 (234) 567-890' },
];

export function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={cn('bg-threadelle-text-dark-brown text-threadelle-text-off-white relative overflow-hidden', className)}
      role="contentinfo"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-threadelle-terracotta-700/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-threadelle-accent-burgundy-700/20 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[url('/images/patterns/crochet-pattern-dark.svg')] opacity-5" />
      </div>

      <div className="relative container-threadelle py-16 lg:py-20">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-2"
          >
            <Link href="/" className="flex items-center gap-3 mb-6" aria-label="Threadelle Home">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-threadelle-terracotta-300 to-threadelle-terracotta-500 flex items-center justify-center shadow-threadelle">
                <Yarn className="w-6 h-6 text-threadelle-text-off-white" aria-hidden="true" />
              </div>
              <span className="font-heading text-heading-lg font-medium">Threadelle</span>
            </Link>

            <p className="font-body text-body text-threadelle-terracotta-100/80 mb-6 max-w-xs leading-relaxed">
              Stitch by stitch, we tell our story. Handmade crochet & knit creations crafted with
              patience, love, and colors that speak louder than words.
            </p>

            {/* Social Links */}
            <div className="flex flex-wrap gap-3 mb-6" role="list" aria-label="Social media links">
              {socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-threadelle-terracotta-800/50 border border-threadelle-terracotta-600/50 text-threadelle-terracotta-100 hover:bg-threadelle-terracotta-500 hover:border-threadelle-terracotta-400 hover:text-threadelle-text-off-white transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
            </div>

            {/* Newsletter Mini Form */}
            <form className="flex gap-2 max-w-xs" aria-label="Footer newsletter signup">
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                id="footer-email"
                type="email"
                placeholder="Stay in the loop..."
                className="flex-1 px-4 py-2.5 rounded-full bg-threadelle-terracotta-800/50 border border-threadelle-terracotta-600/50 text-threadelle-text-off-white placeholder:text-threadelle-terracotta-100/50 focus:outline-none focus:ring-2 focus:ring-threadelle-terracotta-400 focus:border-transparent text-sm"
                autoComplete="email"
              />
              <button
                type="submit"
                className="p-2.5 rounded-full bg-threadelle-terracotta-400 text-threadelle-text-off-white hover:bg-threadelle-terracotta-300 transition-colors"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </motion.div>

          {/* Shop Column */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            aria-label="Shop navigation"
          >
            <h3 className="font-heading text-heading-sm font-medium mb-4">Shop</h3>
            <ul className="space-y-3" role="list">
              {navigation.shop.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-body text-threadelle-terracotta-100/80 hover:text-threadelle-accent-mustard-300 transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Discover Column */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            aria-label="Discover navigation"
          >
            <h3 className="font-heading text-heading-sm font-medium mb-4">Discover</h3>
            <ul className="space-y-3" role="list">
              {navigation.discover.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-body text-threadelle-terracotta-100/80 hover:text-threadelle-accent-mustard-300 transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Support Column */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
            aria-label="Support navigation"
          >
            <h3 className="font-heading text-heading-sm font-medium mb-4">Support</h3>
            <ul className="space-y-3" role="list">
              {navigation.support.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-body text-threadelle-terracotta-100/80 hover:text-threadelle-accent-mustard-300 transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        </div>

        {/* Contact Info Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 pb-8 border-b border-threadelle-terracotta-800"
        >
          {contactInfo.map((contact, index) => (
            <div key={contact.label} className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-threadelle-terracotta-800/50 flex items-center justify-center">
                <contact.icon className="w-5 h-5 text-threadelle-terracotta-200" aria-hidden="true" />
              </div>
              <div>
                <p className="font-body text-caption text-threadelle-terracotta-100/60 uppercase tracking-wider">{contact.label}</p>
                <p className="font-body text-body-sm text-threadelle-terracotta-100/90 mt-0.5">{contact.value}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          {/* Copyright */}
          <div className="flex flex-col md:flex-row items-center md:items-center gap-3 md:gap-6 text-center md:text-left">
            <p className="font-body text-body-sm text-threadelle-terracotta-100/60">
              © {currentYear} Threadelle. All rights reserved.
            </p>
            <div className="flex items-center gap-4" role="list" aria-label="Legal links">
              {navigation.legal.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="font-body text-caption text-threadelle-terracotta-100/50 hover:text-threadelle-terracotta-100/80 transition-colors duration-200"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Made with love */}
          <div className="flex items-center gap-2 text-threadelle-terracotta-100/60">
            <span className="font-body text-body-sm">Made with</span>
            <Heart className="w-4 h-4 text-threadelle-accent-burgundy-400 animate-pulse-gentle" aria-hidden="true" />
            <span className="font-body text-body-sm">in our studio</span>
            <Sparkles className="w-4 h-4 text-threadelle-accent-mustard-400" aria-hidden="true" />
          </div>
        </motion.div>
      </div>
    </footer>
  );
}