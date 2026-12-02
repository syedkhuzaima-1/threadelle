'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingBag, Tag } from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import type { Product } from '@/types';

interface FeaturedProductsProps {
  className?: string;
  products?: Product[];
}

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Terracotta Dreams Beanie',
    slug: 'terracotta-dreams-beanie',
    description: 'A cozy hand-crocheted beanie in warm terracotta tones, perfect for crisp autumn days.',
    shortDescription: 'Warm terracotta beanie with subtle texture',
    price: 48,
    originalPrice: 58,
    images: [
      {
        id: '1',
        url: '/images/products/beanie-terracotta.jpg',
        alt: 'Terracotta Dreams Beanie - front view',
        width: 600,
        height: 600,
        isPrimary: true,
      },
    ],
    category: 'hats',
    tags: ['bestseller', 'autumn', 'terracotta'],
    yarnDetails: {
      fiberContent: '100% Merino Wool',
      weightCategory: 'Worsted',
      yardage: 180,
      gauge: '18 sts = 4 inches',
      needleSize: 'US 7 (4.5mm)',
      hookSize: 'G/6 (4mm)',
      colorway: 'Terracotta Dreams',
      skeinsUsed: 2,
      totalCost: 22,
    },
    dimensions: { circumference: '20-22 inches', height: '9 inches' },
    careInstructions: ['Hand wash cold', 'Lay flat to dry', 'Do not bleach'],
    inStock: true,
    stockCount: 12,
    featured: true,
    isCustomOrder: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    name: 'Forest Whisper Scarf',
    slug: 'forest-whisper-scarf',
    description: 'Elegant knitted scarf in deep forest green with a delicate lace pattern.',
    shortDescription: 'Forest green lace knit scarf',
    price: 72,
    images: [
      {
        id: '2',
        url: '/images/products/scarf-forest.jpg',
        alt: 'Forest Whisper Scarf - draped view',
        width: 600,
        height: 600,
        isPrimary: true,
      },
    ],
    category: 'scarves',
    tags: ['new', 'forest-green', 'lace'],
    yarnDetails: {
      fiberContent: '70% Baby Alpaca, 30% Silk',
      weightCategory: 'Fingering',
      yardage: 420,
      gauge: '28 sts = 4 inches',
      needleSize: 'US 3 (3.25mm)',
      hookSize: 'N/A',
      colorway: 'Forest Whisper',
      skeinsUsed: 3,
      totalCost: 38,
    },
    dimensions: { length: '72 inches', width: '8 inches' },
    careInstructions: ['Dry clean recommended', 'Or hand wash cold', 'Lay flat to dry'],
    inStock: true,
    stockCount: 8,
    featured: true,
    isCustomOrder: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    name: 'Golden Hour Cardigan',
    slug: 'golden-hour-cardigan',
    description: 'Oversized crocheted cardigan in warm mustard, featuring a beautiful granny square motif.',
    shortDescription: 'Mustard granny square cardigan',
    price: 185,
    originalPrice: 220,
    images: [
      {
        id: '3',
        url: '/images/products/cardigan-mustard.jpg',
        alt: 'Golden Hour Cardigan - front view',
        width: 600,
        height: 600,
        isPrimary: true,
      },
    ],
    category: 'sweaters',
    tags: ['bestseller', 'mustard', 'granny-square'],
    yarnDetails: {
      fiberContent: '100% Organic Cotton',
      weightCategory: 'DK',
      yardage: 850,
      gauge: '22 sts = 4 inches',
      needleSize: 'N/A',
      hookSize: 'F/5 (3.75mm)',
      colorway: 'Golden Hour',
      skeinsUsed: 8,
      totalCost: 96,
    },
    dimensions: { length: '26 inches', width: '42 inches (bust)', height: 'N/A' },
    careInstructions: ['Machine wash gentle', 'Lay flat to dry', 'Warm iron if needed'],
    inStock: true,
    stockCount: 5,
    featured: true,
    isCustomOrder: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    name: 'Blush Meadow Blanket',
    slug: 'blush-meadow-blanket',
    description: 'Heirloom-quality crocheted blanket in soft blush with floral motif squares.',
    shortDescription: 'Blush floral motif heirloom blanket',
    price: 245,
    images: [
      {
        id: '4',
        url: '/images/products/blanket-blush.jpg',
        alt: 'Blush Meadow Blanket - full view',
        width: 600,
        height: 600,
        isPrimary: true,
      },
    ],
    category: 'blankets',
    tags: ['heirloom', 'blush', 'floral'],
    yarnDetails: {
      fiberContent: '100% Merino Wool',
      weightCategory: 'Worsted',
      yardage: 1200,
      gauge: '16 sts = 4 inches',
      needleSize: 'N/A',
      hookSize: 'H/8 (5mm)',
      colorway: 'Blush Meadow',
      skeinsUsed: 12,
      totalCost: 132,
    },
    dimensions: { length: '50 inches', width: '40 inches' },
    careInstructions: ['Hand wash cold', 'Lay flat to dry', 'Store folded in cotton bag'],
    inStock: true,
    stockCount: 3,
    featured: true,
    isCustomOrder: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export function FeaturedProducts({ className, products = mockProducts }: FeaturedProductsProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section
      className={cn('section bg-threadelle-background', className)}
      aria-labelledby="featured-heading"
    >
      <div className="container-threadelle">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="badge-accent mb-4 inline-block">Featured Collection</span>
          <h2
            id="featured-heading"
            className="font-heading text-display-sm sm:text-display-md md:text-display-lg font-medium text-threadelle-text-dark-brown mb-4 text-balance"
          >
            Handpicked Favorites
          </h2>
          <p className="font-body text-body-lg text-threadelle-text-warm-brown leading-relaxed text-pretty">
            Each piece in this collection represents the heart of Threadelle — where traditional
            techniques meet contemporary design, stitched with intention.
          </p>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          role="list"
          aria-label="Featured products"
        >
          {products.map((product, index) => (
            <motion.article
              key={product.id}
              variants={itemVariants}
              className="group"
              role="listitem"
            >
              <ProductCard product={product} />
            </motion.article>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            href="/shop"
            className="btn-outline btn-pill btn-lg inline-flex items-center gap-2 group"
            aria-label="View all products in our shop"
          >
            <span>View All Creations</span>
            <ShoppingBag className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = React.useState(false);
  const [isLiked, setIsLiked] = React.useState(false);

  const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0];

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Circular Product Image with Scalloped Border */}
      <Link
        href={`/shop/${product.slug}`}
        className="relative block aspect-square overflow-hidden"
        aria-label={`View ${product.name} - ${formatPrice(product.price)}`}
      >
        {/* Scalloped border background */}
        <div
          className="absolute inset-0 bg-threadelle-card rounded-full scalloped-border shadow-threadelle transition-all duration-500 ease-threadelle group-hover:shadow-float"
          aria-hidden="true"
        />

        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden rounded-full bg-threadelle-background-tertiary">
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt}
              fill
              className="object-cover transition-transform duration-700 ease-threadelle group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
            />
          ) : (
            <div className="flex items-center justify-center h-full w-full text-threadelle-terracotta-200">
              <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}

          {/* Quick Action Buttons on Hover */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute inset-0 flex items-end justify-between p-4 pointer-events-none"
            aria-hidden="true"
          >
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsLiked(!isLiked);
              }}
              className={cn(
                'pointer-events-auto rounded-full p-3 bg-white/90 backdrop-blur-sm shadow-threadelle transition-all duration-200 hover:scale-110',
                isLiked ? 'text-threadelle-accent-burgundy-500' : 'text-threadelle-text-muted hover:text-threadelle-accent-burgundy-500'
              )}
              aria-label={isLiked ? 'Remove from favorites' : 'Add to favorites'}
              aria-pressed={isLiked}
            >
              <Heart className={cn('w-5 h-5', isLiked ? 'fill-current' : '')} aria-hidden="true" />
            </button>

            <Link
              href={`/shop/${product.slug}`}
              className="pointer-events-auto rounded-full p-3 bg-threadelle-terracotta-400 text-threadelle-text-off-white shadow-threadelle transition-all duration-200 hover:bg-threadelle-terracotta-500 hover:scale-110"
              aria-label={`Quick view ${product.name}`}
            >
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Sale Badge */}
          {product.originalPrice && product.originalPrice > product.price && (
            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.4, ease: 'bounce-gentle', delay: 0.3 }}
              className="absolute top-3 left-3"
            >
              <span className="badge bg-threadelle-accent-burgundy-500 text-white px-3 py-1 text-caption font-medium">
                -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
              </span>
            </motion.div>
          )}

          {/* Custom Order Badge */}
          {product.isCustomOrder && (
            <motion.div
              initial={{ scale: 0, rotate: 10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.4, ease: 'bounce-gentle', delay: 0.4 }}
              className="absolute top-3 right-3"
            >
              <span className="badge bg-threadelle-accent-mustard-500 text-white px-3 py-1 text-caption font-medium">
                Custom
              </span>
            </motion.div>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="mt-5 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="badge-secondary text-caption uppercase tracking-wider">
            {product.category.charAt(0).toUpperCase() + product.category.slice(1).replace('-', ' ')}
          </span>
          {product.tags.includes('bestseller') && (
            <span className="badge-accent text-caption">Bestseller</span>
          )}
          {product.tags.includes('new') && (
            <span className="badge bg-threadelle-accent-forest-green-100 text-threadelle-accent-forest-green-800 text-caption">
              New
            </span>
          )}
        </div>

        <Link href={`/shop/${product.slug}`} className="group">
          <h3 className="font-heading text-heading-sm font-medium text-threadelle-text-dark-brown group-hover:text-threadelle-terracotta-500 transition-colors duration-200 mb-1">
            {product.name}
          </h3>
        </Link>

        <p className="font-body text-body-sm text-threadelle-text-muted mb-3 line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="flex items-center justify-center gap-2">
          <span className="font-heading text-heading-sm font-medium text-threadelle-text-dark-brown">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="font-body text-body-sm text-threadelle-text-muted line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

import React from 'react';