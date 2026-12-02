'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Heart, Search, PenTool, ChevronDown, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HeaderProps {
  className?: string;
}

const navItems = [
  { label: 'Shop', href: '/shop', hasDropdown: true },
  { label: 'Custom Orders', href: '/custom-order' },
  { label: 'Our Story', href: '/about' },
  { label: 'Journal', href: '/journal' },
];

const shopCategories = [
  { label: 'All Creations', href: '/shop', description: 'Browse our full collection' },
  { label: 'Hats & Beanies', href: '/shop?category=hats', description: 'Cozy headwear for every season' },
  { label: 'Scarves & Wraps', href: '/shop?category=scarves', description: 'Elegant neckwear and shawls' },
  { label: 'Sweaters & Cardigans', href: '/shop?category=sweaters', description: 'Handcrafted knitwear' },
  { label: 'Blankets & Throws', href: '/shop?category=blankets', description: 'Heirloom-quality blankets' },
  { label: 'Accessories', href: '/shop?category=accessories', description: 'Bags, mittens, and more' },
  { label: 'Baby Collection', href: '/shop?category=baby', description: 'Tiny treasures for little ones' },
  { label: 'Home Decor', href: '/shop?category=home-decor', description: 'Cozy touches for your space' },
];

export function Header({ className }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-sticky transition-all duration-300 ease-threadelle',
        isScrolled
          ? 'bg-threadelle-background/95 backdrop-blur-md shadow-threadelle border-b border-threadelle-terracotta-100'
          : 'bg-transparent',
        className
      )}
      role="banner"
    >
      <nav className="container-threadelle" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 z-10 flex-shrink-0"
            aria-label="Threadelle Home"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gradient-to-br from-threadelle-terracotta-300 to-threadelle-terracotta-500 flex items-center justify-center shadow-threadelle"
            >
              <Yarn className="w-5 h-5 lg:w-6 lg:h-6 text-threadelle-text-off-white" aria-hidden="true" />
            </motion.div>
            <span className="font-heading text-heading-md lg:text-heading-lg font-medium text-threadelle-text-dark-brown hidden sm:block">
              Threadelle
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <NavItem
                key={item.label}
                item={item}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                shopCategories={shopCategories}
              />
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              className={cn(
                'relative p-2 rounded-full text-threadelle-text-muted hover:text-threadelle-terracotta-500 hover:bg-threadelle-terracotta-50 transition-all duration-200',
                wishlistCount > 0 && 'text-threadelle-accent-burgundy-500'
              )}
              aria-label={`Wishlist ${wishlistCount > 0 ? `(${wishlistCount} items)` : 'empty'}`}
            >
              <Heart className="w-5 h-5" aria-hidden="true" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-threadelle-accent-burgundy-500 text-white text-[10px] font-medium rounded-full flex items-center justify-center">
                  {wishlistCount > 9 ? '9+' : wishlistCount}
                </span>
              )}
            </button>

            <Link
              href="/cart"
              className={cn(
                'relative p-2 rounded-full text-threadelle-text-muted hover:text-threadelle-terracotta-500 hover:bg-threadelle-terracotta-50 transition-all duration-200',
                cartCount > 0 && 'text-threadelle-terracotta-500'
              )}
              aria-label={`Shopping cart ${cartCount > 0 ? `(${cartCount} items)` : 'empty'}`}
            >
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-threadelle-terracotta-500 text-white text-[10px] font-medium rounded-full flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '1234567890'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-pill btn-sm hidden xl:inline-flex"
              aria-label="Contact us on WhatsApp"
            >
              <span className="font-body text-body-sm">WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg text-threadelle-text-muted hover:text-threadelle-terracotta-500 hover:bg-threadelle-terracotta-50 transition-colors z-10"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="lg:hidden overflow-hidden bg-threadelle-background border-t border-threadelle-terracotta-100"
            >
              <div className="px-4 py-6 space-y-6">
                {/* Mobile Navigation */}
                <div className="space-y-1">
                  {navItems.map((item) => (
                    <MobileNavItem
                      key={item.label}
                      item={item}
                      activeDropdown={activeDropdown}
                      setActiveDropdown={setActiveDropdown}
                      shopCategories={shopCategories}
                    />
                  ))}
                </div>

                {/* Mobile Actions */}
                <div className="flex flex-col gap-3 pt-4 border-t border-threadelle-terracotta-100">
                  <Link
                    href="/cart"
                    className="btn-secondary btn-pill justify-start"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                    <span>Shopping Cart</span>
                    {cartCount > 0 && (
                      <span className="w-5 h-5 bg-threadelle-terracotta-500 text-white text-xs font-medium rounded-full flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                  <Link
                    href="/wishlist"
                    className="btn-secondary btn-pill justify-start"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Heart className="w-5 h-5" aria-hidden="true" />
                    <span>Wishlist</span>
                    {wishlistCount > 0 && (
                      <span className="w-5 h-5 bg-threadelle-accent-burgundy-500 text-white text-xs font-medium rounded-full flex items-center justify-center">
                        {wishlistCount}
                      </span>
                    )}
                  </Link>
                  <a
                    href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '1234567890'}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp btn-pill justify-start"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>Contact on WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Backdrop for mobile menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

interface NavItemProps {
  item: { label: string; href: string; hasDropdown?: boolean };
  activeDropdown: string | null;
  setActiveDropdown: (value: string | null) => void;
  shopCategories: Array<{ label: string; href: string; description: string }>;
}

function NavItem({ item, activeDropdown, setActiveDropdown, shopCategories }: NavItemProps) {
  const isActive = activeDropdown === item.label;
  const hasDropdown = item.hasDropdown;

  if (!hasDropdown) {
    return (
      <Link
        href={item.href}
        className="font-body text-body font-medium text-threadelle-text-warm-brown hover:text-threadelle-terracotta-500 transition-colors duration-200 relative"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="relative" onMouseEnter={() => setActiveDropdown(item.label)} onMouseLeave={() => setActiveDropdown(null)}>
      <button
        className="font-body text-body font-medium text-threadelle-text-warm-brown hover:text-threadelle-terracotta-500 transition-colors duration-200 flex items-center gap-1"
        aria-expanded={isActive}
        aria-haspopup="true"
        aria-controls={`dropdown-${item.label}`}
      >
        {item.label}
        <ChevronDown
          className={cn('w-4 h-4 transition-transform duration-200', isActive && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {isActive && (
          <motion.div
            id={`dropdown-${item.label}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute top-full left-0 mt-3 min-w-[240px] bg-white rounded-2xl shadow-threadelle-xl border border-threadelle-terracotta-100 overflow-hidden py-3 z-dropdown"
            role="menu"
          >
            {shopCategories.map((category) => (
              <Link
                key={category.label}
                href={category.href}
                className="flex items-start gap-3 px-4 py-3 text-threadelle-text-warm-brown hover:bg-threadelle-terracotta-50 hover:text-threadelle-terracotta-600 transition-colors duration-150"
                role="menuitem"
                onClick={() => setActiveDropdown(null)}
              >
                <div>
                  <p className="font-body text-body font-medium">{category.label}</p>
                  <p className="font-body text-body-sm text-threadelle-text-muted mt-0.5">{category.description}</p>
                </div>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface MobileNavItemProps {
  item: { label: string; href: string; hasDropdown?: boolean };
  activeDropdown: string | null;
  setActiveDropdown: (value: string | null) => void;
  shopCategories: Array<{ label: string; href: string; description: string }>;
}

function MobileNavItem({ item, activeDropdown, setActiveDropdown, shopCategories }: MobileNavItemProps) {
  const isActive = activeDropdown === item.label;
  const hasDropdown = item.hasDropdown;

  if (!hasDropdown) {
    return (
      <Link
        href={item.href}
        className="font-body text-body-lg font-medium text-threadelle-text-dark-brown hover:text-threadelle-terracotta-500 transition-colors duration-200 block py-2"
        onClick={() => setIsMobileMenuOpen(false)}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="border-b border-threadelle-terracotta-100">
      <button
        onClick={() => setActiveDropdown(isActive ? null : item.label)}
        className="w-full flex items-center justify-between py-3 font-body text-body-lg font-medium text-threadelle-text-dark-brown hover:text-threadelle-terracotta-500 transition-colors duration-200"
        aria-expanded={isActive}
        aria-controls={`mobile-dropdown-${item.label}`}
      >
        {item.label}
        <ChevronDown
          className={cn('w-5 h-5 text-threadelle-text-muted transition-transform duration-200', isActive && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {isActive && (
          <motion.div
            id={`mobile-dropdown-${item.label}`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden bg-threadelle-background-tertiary rounded-xl mt-2 mb-2"
            role="menu"
          >
            {shopCategories.map((category) => (
              <Link
                key={category.label}
                href={category.href}
                className="block px-4 py-3 text-threadelle-text-warm-brown hover:bg-threadelle-terracotta-50 hover:text-threadelle-terracotta-600 transition-colors duration-150"
                role="menuitem"
                onClick={() => setActiveDropdown(null)}
              >
                <p className="font-body text-body font-medium">{category.label}</p>
                <p className="font-body text-body-sm text-threadelle-text-muted mt-0.5">{category.description}</p>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}