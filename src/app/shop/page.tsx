'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown, Filter, X, ShoppingBag, Heart, Loader2 } from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import type { Product } from '@/types';

interface ShopPageProps {
  searchParams: Promise<{ category?: string; q?: string; sort?: string }>;
}

const categories = [
  { value: 'all', label: 'All Creations' },
  { value: 'hats', label: 'Hats & Beanies' },
  { value: 'scarves', label: 'Scarves & Wraps' },
  { value: 'sweaters', label: 'Sweaters & Cardigans' },
  { value: 'blankets', label: 'Blankets & Throws' },
  { value: 'accessories', label: 'Accessories' },
  { value: 'baby', label: 'Baby Collection' },
  { value: 'home-decor', label: 'Home Decor' },
];

const sortOptions = [
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
];

export default function ShopPage({ searchParams }: ShopPageProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0, hasMore: false });
  const [filters, setFilters] = useState({ category: 'all', sortBy: 'newest', search: '' });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const loadProducts = async () => {
      const params = await searchParams;
      const initialCategory = params.category || 'all';
      const initialSearch = params.q || '';
      const initialSort = params.sort || 'newest';

      setFilters({ category: initialCategory, sortBy: initialSort, search: initialSearch });
      await fetchProducts({ category: initialCategory, sortBy: initialSort, search: initialSearch });
    };

    loadProducts();
  }, [searchParams]);

  const fetchProducts = async (params: { category: string; sortBy: string; search: string; page?: number }) => {
    setLoading(true);
    setError(null);

    try {
      const searchParams = new URLSearchParams();
      if (params.category !== 'all') searchParams.set('category', params.category);
      if (params.search) searchParams.set('q', params.search);
      searchParams.set('sortBy', params.sortBy);
      searchParams.set('page', String(params.page || 1));
      searchParams.set('limit', '12');

      const response = await fetch(`/api/products?${searchParams.toString()}`);
      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Failed to fetch products');

      setProducts(params.page && params.page > 1 ? (prev) => [...prev, ...data.products] : data.products);
      setPagination(data.pagination);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
    setShowFilters(false);
  };

  const handleLoadMore = () => {
    if (pagination.hasMore && !loading) {
      fetchProducts({ ...filters, page: pagination.page + 1 });
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const search = formData.get('search') as string;
    handleFilterChange('search', search);
  };

  const clearFilters = () => {
    setFilters({ category: 'all', sortBy: 'newest', search: '' });
  };

  const hasActiveFilters = filters.category !== 'all' || filters.search;

  return (
    <main className="min-h-screen pt-20">
      {/* Page Header */}
      <section className="section-sm bg-threadelle-background-tertiary relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-threadelle-terracotta-100/50 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-threadelle-accent-mustard-100/50 rounded-full blur-3xl" />
        </div>

        <div className="relative container-threadelle">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="badge-primary mb-4 inline-block">Our Collection</span>
            <h1 className="font-heading text-display-sm sm:text-display-md font-medium text-threadelle-text-dark-brown mb-4 text-balance">
              Handmade Creations
            </h1>
            <p className="font-body text-body-lg text-threadelle-text-warm-brown leading-relaxed">
              Every piece tells a story. Browse our collection of handcrafted crochet and knit treasures.
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            className="mt-10"
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Search */}
              <form onSubmit={handleSearch} className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-threadelle-text-muted" aria-hidden="true" />
                <input
                  type="search"
                  name="search"
                  placeholder="Search products..."
                  defaultValue={filters.search}
                  className="input pl-10 pr-4"
                  aria-label="Search products"
                />
              </form>

              {/* Filter & Sort */}
              <div className="flex flex-wrap items-center gap-3">
                <FilterSelect
                  label="Category"
                  value={filters.category}
                  options={categories}
                  onChange={(v) => handleFilterChange('category', v)}
                  icon={Filter}
                />
                <FilterSelect
                  label="Sort"
                  value={filters.sortBy}
                  options={sortOptions}
                  onChange={(v) => handleFilterChange('sortBy', v)}
                  icon={ChevronDown}
                />

                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="btn-ghost btn-sm flex items-center gap-1 text-threadelle-text-muted hover:text-threadelle-terracotta-500"
                    aria-label="Clear all filters"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                )}
              </div>
            </div>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden btn-secondary btn-pill justify-start mt-4"
              aria-expanded={showFilters}
            >
              <Filter className="w-4 h-4" aria-hidden="true" />
              <span>Filters</span>
              <ChevronDown className={cn('w-4 h-4 transition-transform', showFilters && 'rotate-180')} aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section bg-threadelle-background" aria-labelledby="products-heading">
        <div className="container-threadelle">
          {loading && products.length === 0 ? (
            <ProductGridSkeleton count={12} />
          ) : error ? (
            <ErrorState message={error} onRetry={() => fetchProducts(filters)} />
          ) : products.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut', staggerChildren: 0.05 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
                role="list"
                aria-label="Products"
              >
                {products.map((product, index) => (
                  <motion.article
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="group"
                    role="listitem"
                  >
                    <ProductCard product={product} />
                  </motion.article>
                ))}
              </motion.div>

              {/* Load More */}
              {pagination.hasMore && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="text-center mt-12"
                >
                  <button
                    onClick={handleLoadMore}
                    disabled={loading}
                    className="btn-outline btn-pill btn-lg inline-flex items-center gap-2"
                    aria-label="Load more products"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                        <span>Loading...</span>
                      </>
                    ) : (
                      <>
                        <span>Load More</span>
                        <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <p className="font-body text-body-sm text-threadelle-text-muted mt-3">
                    Showing {products.length} of {pagination.total} products
                  </p>
                </motion.div>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
  icon: Icon,
}: {
  label: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
  icon: React.ComponentType<{ className?: string }>;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setTimeout(() => setIsFocused(false), 100)}
        className={cn(
          'flex items-center gap-2 px-4 py-2.5 rounded-lg border bg-white text-threadelle-text-warm-brown transition-all duration-200',
          'hover:border-threadelle-terracotta-300 focus:outline-none focus:ring-2 focus:ring-threadelle-terracotta-200',
          isFocused && 'border-threadelle-terracotta-400 ring-2 ring-threadelle-terracotta-200'
        )}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={label}
      >
        <Icon className="w-4 h-4 text-threadelle-text-muted" aria-hidden="true" />
        <span className="font-body text-body-sm font-medium truncate max-w-[140px]">
          {options.find((o) => o.value === value)?.label || label}
        </span>
        <ChevronDown
          className={cn('w-4 h-4 text-threadelle-text-muted transition-transform', isOpen && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute top-full left-0 mt-2 min-w-[200px] bg-white rounded-xl shadow-threadelle-xl border border-threadelle-terracotta-100 overflow-hidden py-2 z-dropdown"
            role="listbox"
          >
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={cn(
                  'w-full px-4 py-2.5 text-left font-body text-body-sm transition-colors duration-150',
                  value === option.value
                    ? 'bg-threadelle-terracotta-50 text-threadelle-terracotta-600 font-medium'
                    : 'text-threadelle-text-warm-brown hover:bg-threadelle-terracotta-50'
                )}
                role="option"
                aria-selected={value === option.value}
              >
                {option.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0];

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="card-interactive block"
      aria-label={`View ${product.name} - ${formatPrice(product.price)}`}
    >
      {/* Circular Product Image with Scalloped Border */}
      <div className="relative aspect-square mb-4">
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
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
            />
          ) : (
            <div className="flex items-center justify-center h-full w-full text-threadelle-terracotta-200">
              <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 002 2v12a2 2 0 002 2z" />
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

            <span className="pointer-events-auto rounded-full p-3 bg-threadelle-terracotta-400 text-threadelle-text-off-white shadow-threadelle transition-all duration-200 hover:bg-threadelle-terracotta-500 hover:scale-110">
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            </span>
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
      </div>

      {/* Product Info */}
      <div className="text-center">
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

        <h3 className="font-heading text-heading-sm font-medium text-threadelle-text-dark-brown group-hover:text-threadelle-terracotta-500 transition-colors duration-200 mb-1">
          {product.name}
        </h3>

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
    </Link>
  );
}

function ProductGridSkeleton({ count }: { count: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8" role="list" aria-label="Loading products">
      {Array.from({ length: count }).map((_, i) => (
        <motion.article
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
          className="card"
          role="listitem"
        >
          <div className="aspect-square rounded-full bg-threadelle-terracotta-100 animate-pulse mb-4" />
          <div className="px-2 space-y-3">
            <div className="flex justify-center gap-2">
              <div className="h-5 w-20 bg-threadelle-terracotta-100 rounded animate-pulse" />
            </div>
            <div className="h-6 w-3/4 mx-auto bg-threadelle-terracotta-100 rounded animate-pulse" />
            <div className="h-4 w-1/2 mx-auto bg-threadelle-terracotta-100 rounded animate-pulse" />
            <div className="h-4 w-1/3 mx-auto bg-threadelle-terracotta-100 rounded animate-pulse" />
            <div className="flex justify-center gap-2 mt-2">
              <div className="h-6 w-24 bg-threadelle-terracotta-100 rounded animate-pulse" />
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="text-center py-16">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-threadelle-accent-burgundy-100 flex items-center justify-center">
        <svg className="w-8 h-8 text-threadelle-accent-burgundy-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h2 className="font-heading text-heading-lg font-medium text-threadelle-text-dark-brown mb-2">
        Something went wrong
      </h2>
      <p className="font-body text-body text-threadelle-text-muted mb-6 max-w-md mx-auto">
        {message}
      </p>
      <button onClick={onRetry} className="btn-primary btn-pill">
        Try Again
      </button>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="text-center py-16">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-threadelle-terracotta-100 flex items-center justify-center">
        <svg className="w-8 h-8 text-threadelle-terracotta-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
      </div>
      <h2 className="font-heading text-heading-lg font-medium text-threadelle-text-dark-brown mb-2">
        No products found
      </h2>
      <p className="font-body text-body text-threadelle-text-muted mb-6 max-w-md mx-auto">
        We couldn't find any products matching your filters. Try adjusting your search or browse all collections.
      </p>
      <a href="/shop" className="btn-primary btn-pill">
        View All Products
      </a>
    </div>
  );
}