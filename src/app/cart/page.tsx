'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, Plus, Minus, Heart, ShoppingBag, Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import type { CartItem, Product } from '@/types';

const mockCartItems: CartItem[] = [
  {
    id: 'cart-1',
    productId: '1',
    product: {
      id: '1',
      name: 'Terracotta Dreams Beanie',
      slug: 'terracotta-dreams-beanie',
      description: '',
      shortDescription: '',
      price: 48,
      images: [{ id: '1', url: '/images/products/beanie-terracotta.jpg', alt: 'Beanie', width: 400, height: 400, isPrimary: true }],
      category: 'hats',
      tags: [],
      yarnDetails: { fiberContent: '', weightCategory: '', yardage: 0, gauge: '', needleSize: '', hookSize: '', colorway: '', skeinsUsed: 0, totalCost: 0 },
      dimensions: {},
      careInstructions: [],
      inStock: true,
      stockCount: 12,
      featured: true,
      isCustomOrder: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    quantity: 2,
    addedAt: new Date(),
  },
  {
    id: 'cart-2',
    productId: '2',
    product: {
      id: '2',
      name: 'Forest Whisper Scarf',
      slug: 'forest-whisper-scarf',
      description: '',
      shortDescription: '',
      price: 72,
      images: [{ id: '2', url: '/images/products/scarf-forest.jpg', alt: 'Scarf', width: 400, height: 400, isPrimary: true }],
      category: 'scarves',
      tags: [],
      yarnDetails: { fiberContent: '', weightCategory: '', yardage: 0, gauge: '', needleSize: '', hookSize: '', colorway: '', skeinsUsed: 0, totalCost: 0 },
      dimensions: {},
      careInstructions: [],
      inStock: true,
      stockCount: 8,
      featured: true,
      isCustomOrder: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    quantity: 1,
    addedAt: new Date(),
  },
];

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');

  useEffect(() => {
    // In production, fetch from API or localStorage
    setTimeout(() => {
      setCartItems(mockCartItems);
      setLoading(false);
    }, 500);
  }, []);

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, quantity: Math.min(newQuantity, item.product.stockCount) } : item
      )
    );
  };

  const removeItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const moveToWishlist = (itemId: string) => {
    // In production, call wishlist API
    removeItem(itemId);
    console.log('Moved to wishlist:', itemId);
  };

  const applyPromo = () => {
    const validPromos: Record<string, { type: 'percent' | 'fixed'; value: number; description: string }> = {
      'WELCOME10': { type: 'percent', value: 10, description: '10% off your order' },
      'THREADLLE20': { type: 'fixed', value: 20, description: '$20 off orders over $150' },
      'FREESHIP': { type: 'fixed', value: 0, description: 'Free shipping' },
    };

    const promo = validPromos[promoCode.toUpperCase()];
    if (promo) {
      if (promoCode.toUpperCase() === 'THREADLLE20' && subtotal < 150) {
        setPromoError('This code requires a minimum order of $150');
        return;
      }
      setAppliedPromo(promoCode.toUpperCase());
      setPromoError('');
      setPromoCode('');
    } else {
      setPromoError('Invalid promo code');
    }
  };

  const removePromo = () => {
    setAppliedPromo(null);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = appliedPromo
    ? (() => {
        const promo = validPromos[appliedPromo];
        if (!promo) return 0;
        if (promo.type === 'percent') return Math.round(subtotal * (promo.value / 100));
        return promo.value;
      })()
    : 0;
  const shipping = subtotal - discount >= 150 ? 0 : 12;
  const tax = Math.round((subtotal - discount) * 0.08);
  const total = subtotal - discount + shipping + tax;

  const validPromos: Record<string, { type: 'percent' | 'fixed'; value: number; description: string }> = {
    'WELCOME10': { type: 'percent', value: 10, description: '10% off your order' },
    'THREADLLE20': { type: 'fixed', value: 20, description: '$20 off orders over $150' },
    'FREESHIP': { type: 'fixed', value: 0, description: 'Free shipping' },
  };

  if (loading) {
    return <CartSkeleton />;
  }

  return (
    <main className="min-h-screen pt-20">
      {/* Page Header */}
      <section className="section-sm bg-threadelle-background-tertiary">
        <div className="container-threadelle">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center max-w-2xl mx-auto"
          >
            <h1 className="font-heading text-display-sm font-medium text-threadelle-text-dark-brown mb-2">
              Your Cart
            </h1>
            <p className="font-body text-body-lg text-threadelle-text-warm-brown">
              {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart
            </p>
          </motion.div>
        </div>
      </section>

      {cartItems.length === 0 ? (
        <EmptyCart />
      ) : (
        <section className="section bg-threadelle-background">
          <div className="container-threadelle">
            <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Cart Items */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="lg:col-span-2"
              >
                <div className="bg-white rounded-2xl border border-threadelle-terracotta-100 overflow-hidden">
                  <div className="divide-y divide-threadelle-terracotta-100">
                    {cartItems.map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="p-6 flex flex-col sm:flex-row gap-6"
                      >
                        <CartItemCard
                          item={item}
                          onQuantityChange={updateQuantity}
                          onRemove={removeItem}
                          onMoveToWishlist={moveToWishlist}
                        />
                      </motion.div>
                    ))}
                  </div>

                  {/* Promo Code */}
                  <div className="p-6 bg-threadelle-background-tertiary border-t border-threadelle-terracotta-100">
                    <h3 className="font-heading text-heading-sm font-medium text-threadelle-text-dark-brown mb-4">
                      Promo Code
                    </h3>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="relative flex-1">
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                          placeholder="Enter promo code"
                          className={cn('input pr-12', promoError && 'input-error')}
                          disabled={!!appliedPromo}
                        />
                        {appliedPromo && (
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 font-body text-caption text-threadelle-accent-forest-green-600">
                            Applied
                          </span>
                        )}
                      </div>
                      {appliedPromo ? (
                        <button
                          onClick={removePromo}
                          className="btn-ghost btn-pill"
                          aria-label="Remove promo code"
                        >
                          <RotateCcw className="w-4 h-4" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      ) : (
                        <button
                          onClick={applyPromo}
                          disabled={!promoCode.trim()}
                          className="btn-primary btn-pill"
                          aria-label="Apply promo code"
                        >
                          Apply
                        </button>
                      )}
                    </div>
                    {promoError && (
                      <p className="form-error mt-2" role="alert">{promoError}</p>
                    )}
                    {appliedPromo && (
                      <p className="font-body text-body-sm text-threadelle-accent-forest-green-700 mt-2">
                        {validPromos[appliedPromo]?.description}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Order Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
                className="lg:col-span-1"
              >
                <aside className="sticky top-24" aria-labelledby="summary-heading">
                  <div className="bg-white rounded-2xl border border-threadelle-terracotta-100 p-6 shadow-threadelle">
                    <h2 id="summary-heading" className="font-heading text-heading-lg font-medium text-threadelle-text-dark-brown mb-6">
                      Order Summary
                    </h2>

                    <div className="space-y-4 mb-6">
                      <SummaryRow label="Subtotal" value={formatPrice(subtotal)} />
                      {discount > 0 && (
                        <SummaryRow label={`Discount (${appliedPromo})`} value={formatPrice(-discount)} variant="discount" />
                      )}
                      <SummaryRow label="Shipping" value={shipping === 0 ? 'Free' : formatPrice(shipping)} />
                      <SummaryRow label="Estimated Tax" value={formatPrice(tax)} />
                    </div>

                    <div className="pt-4 border-t border-threadelle-terracotta-100 mb-6">
                      <SummaryRow label="Total" value={formatPrice(total)} variant="total" />
                    </div>

                    {subtotal < 150 && (
                      <div className="mb-6 p-4 bg-threadelle-accent-mustard-50 border border-threadelle-accent-mustard-200 rounded-xl">
                        <div className="flex items-center gap-2 mb-2">
                          <Sparkles className="w-5 h-5 text-threadelle-accent-mustard-600" aria-hidden="true" />
                          <span className="font-body text-body-sm font-medium text-threadelle-accent-mustard-800">
                            Add {formatPrice(150 - subtotal)} for free shipping!
                          </span>
                        </div>
                        <div className="h-2 bg-threadelle-accent-mustard-200 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(subtotal / 150) * 100}%` }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            className="h-full bg-threadelle-accent-mustard-500"
                          />
                        </div>
                      </div>
                    )}

                    <button className="btn-primary btn-pill btn-xl w-full mb-4" disabled={cartItems.length === 0}>
                      <ShoppingBag className="w-6 h-6" aria-hidden="true" />
                      <span>Proceed to Checkout</span>
                    </button>

                    <button className="btn-outline btn-pill w-full mb-4">
                      <Heart className="w-5 h-5" aria-hidden="true" />
                      <span>Save for Later</span>
                    </button>

                    <div className="flex items-center justify-center gap-4 text-caption text-threadelle-text-muted">
                      <span className="flex items-center gap-1">
                        <Shield className="w-4 h-4" aria-hidden="true" />
                        Secure Checkout
                      </span>
                      <span className="flex items-center gap-1">
                        <RotateCcw className="w-4 h-4" aria-hidden="true" />
                        Easy Returns
                      </span>
                    </div>
                  </div>

                  {/* Continue Shopping */}
                  <div className="mt-6 text-center">
                    <Link href="/shop" className="btn-ghost btn-pill">
                      <Sparkles className="w-5 h-5" aria-hidden="true" />
                      <span>Continue Shopping</span>
                    </Link>
                  </div>
                </aside>
              </motion.div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

function CartItemCard({
  item,
  onQuantityChange,
  onRemove,
  onMoveToWishlist,
}: {
  item: CartItem;
  onQuantityChange: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  onMoveToWishlist: (id: string) => void;
}) {
  const primaryImage = item.product.images.find((img) => img.isPrimary) || item.product.images[0];

  return (
    <div className="flex flex-col sm:flex-row gap-6 w-full">
      {/* Image */}
      <Link href={`/shop/${item.product.slug}`} className="relative w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 rounded-xl overflow-hidden bg-threadelle-background-tertiary">
        {primaryImage ? (
          <Image
            src={primaryImage.url}
            alt={primaryImage.alt}
            fill
            className="object-cover"
            sizes="128px"
          />
        ) : (
          <div className="flex items-center justify-center h-full w-full text-threadelle-terracotta-200">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 002 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <Link href={`/shop/${item.product.slug}`} className="group">
              <h3 className="font-heading text-heading-sm font-medium text-threadelle-text-dark-brown group-hover:text-threadelle-terracotta-500 transition-colors truncate">
                {item.product.name}
              </h3>
            </Link>
            <p className="font-body text-body-sm text-threadelle-text-muted mt-1">
              {formatPrice(item.product.price)} each
            </p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => onMoveToWishlist(item.id)}
              className="p-2 rounded-lg text-threadelle-text-muted hover:text-threadelle-accent-burgundy-500 hover:bg-threadelle-terracotta-50 transition-colors"
              aria-label="Move to wishlist"
            >
              <Heart className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              onClick={() => onRemove(item.id)}
              className="p-2 rounded-lg text-threadelle-text-muted hover:text-threadelle-accent-burgundy-500 hover:bg-threadelle-terracotta-50 transition-colors"
              aria-label="Remove from cart"
            >
              <Trash2 className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Quantity Selector */}
        <div className="mt-4 flex items-center gap-3">
          <label htmlFor={`qty-${item.id}`} className="font-body text-body-sm text-threadelle-text-muted">
            Qty
          </label>
          <div className="flex items-center border border-threadelle-terracotta-200 rounded-lg overflow-hidden">
            <button
              onClick={() => onQuantityChange(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className={cn(
                'p-2.5 hover:bg-threadelle-terracotta-50 transition-colors',
                item.quantity <= 1 && 'opacity-50 cursor-not-allowed'
              )}
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4 text-threadelle-text-muted" aria-hidden="true" />
            </button>
            <input
              id={`qty-${item.id}`}
              type="number"
              value={item.quantity}
              onChange={(e) => onQuantityChange(item.id, parseInt(e.target.value) || 1)}
              min="1"
              max={item.product.stockCount}
              className="w-14 text-center border-x border-threadelle-terracotta-200 bg-transparent focus:outline-none font-body text-body font-medium text-threadelle-text-dark-brown"
              aria-label="Quantity"
            />
            <button
              onClick={() => onQuantityChange(item.id, item.quantity + 1)}
              disabled={item.quantity >= item.product.stockCount}
              className={cn(
                'p-2.5 hover:bg-threadelle-terracotta-50 transition-colors',
                item.quantity >= item.product.stockCount && 'opacity-50 cursor-not-allowed'
              )}
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4 text-threadelle-text-muted" aria-hidden="true" />
            </button>
          </div>
          <span className="font-body text-body-sm font-medium text-threadelle-text-dark-brown">
            {formatPrice(item.product.price * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value, variant }: { label: string; value: string; variant?: 'discount' | 'total' }) {
  return (
    <div className={cn('flex items-center justify-between', variant === 'total' && 'text-heading-md font-heading font-medium')}>
      <span className={cn('font-body text-body', variant === 'total' && 'text-threadelle-text-dark-brown', variant !== 'total' && 'text-threadelle-text-muted')}>
        {label}
      </span>
      <span className={cn(
        'font-body text-body font-medium',
        variant === 'discount' && 'text-threadelle-accent-forest-green-600',
        variant === 'total' && 'text-threadelle-text-dark-brown font-heading',
        variant !== 'discount' && variant !== 'total' && 'text-threadelle-text-dark-brown'
      )}>
        {value}
      </span>
    </div>
  );
}

function EmptyCart() {
  return (
    <section className="section bg-threadelle-background min-h-[60vh] flex items-center justify-center">
      <div className="container-threadelle text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'bounce-gentle' }}
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-threadelle-terracotta-100 flex items-center justify-center">
            <ShoppingBag className="w-10 h-10 text-threadelle-terracotta-400" aria-hidden="true" />
          </div>
          <h2 className="font-heading text-heading-xl font-medium text-threadelle-text-dark-brown mb-4">
            Your Cart is Empty
          </h2>
          <p className="font-body text-body-lg text-threadelle-text-muted mb-8 max-w-md mx-auto">
            Looks like you haven\'t added any handmade treasures yet. Browse our collection and find something you love.
          </p>
          <Link href="/shop" className="btn-primary btn-pill btn-lg inline-flex items-center gap-2">
            <Sparkles className="w-5 h-5" aria-hidden="true" />
            <span>Start Shopping</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function CartSkeleton() {
  return (
    <main className="min-h-screen pt-20">
      <section className="section bg-threadelle-background">
        <div className="container-threadelle">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-white rounded-2xl border border-threadelle-terracotta-100 p-6"
                >
                  <div className="flex gap-6">
                    <div className="w-32 h-32 rounded-xl bg-threadelle-terracotta-100 animate-pulse flex-shrink-0" />
                    <div className="flex-1 space-y-3">
                      <div className="h-6 w-3/4 bg-threadelle-terracotta-100 rounded animate-pulse" />
                      <div className="h-4 w-1/2 bg-threadelle-terracotta-100 rounded animate-pulse" />
                      <div className="h-10 w-24 bg-threadelle-terracotta-100 rounded animate-pulse" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="sticky top-24">
              <div className="bg-white rounded-2xl border border-threadelle-terracotta-100 p-6 animate-pulse">
                <div className="h-6 w-1/3 bg-threadelle-terracotta-100 rounded mb-6" />
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <div className="h-4 w-20 bg-threadelle-terracotta-100 rounded" />
                    <div className="h-4 w-16 bg-threadelle-terracotta-100 rounded" />
                  </div>
                  <div className="flex justify-between">
                    <div className="h-4 w-20 bg-threadelle-terracotta-100 rounded" />
                    <div className="h-4 w-16 bg-threadelle-terracotta-100 rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}