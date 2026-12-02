'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingBag, Truck, RotateCcw, Shield, PenTool, Scissors, Ruler, Check, ChevronRight, Minus, Plus } from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import type { Product } from '@/types';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

const mockProduct: Product = {
  id: '1',
  name: 'Terracotta Dreams Beanie',
  slug: 'terracotta-dreams-beanie',
  description: 'A cozy hand-crocheted beanie in warm terracotta tones, perfect for crisp autumn days. Each beanie is made with 100% merino wool, offering exceptional warmth and softness. The unique stitch pattern creates a beautiful texture that catches the light, while the ribbed brim ensures a comfortable, secure fit.',
  shortDescription: 'Warm terracotta beanie with subtle texture',
  price: 48,
  originalPrice: 58,
  images: [
    { id: '1', url: '/images/products/beanie-terracotta-1.jpg', alt: 'Terracotta Dreams Beanie - front view', width: 800, height: 800, isPrimary: true },
    { id: '2', url: '/images/products/beanie-terracotta-2.jpg', alt: 'Terracotta Dreams Beanie - side view', width: 800, height: 800, isPrimary: false },
    { id: '3', url: '/images/products/beanie-terracotta-3.jpg', alt: 'Terracotta Dreams Beanie - worn', width: 800, height: 800, isPrimary: false },
    { id: '4', url: '/images/products/beanie-terracotta-4.jpg', alt: 'Terracotta Dreams Beanie - detail', width: 800, height: 800, isPrimary: false },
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
  dimensions: { circumference: '20-22 inches (stretches to fit)', height: '9 inches' },
  careInstructions: ['Hand wash cold with wool detergent', 'Lay flat to dry', 'Do not bleach', 'Do not tumble dry', 'Cool iron if needed'],
  inStock: true,
  stockCount: 12,
  featured: true,
  isCustomOrder: false,
  createdAt: new Date(),
  updatedAt: new Date(),
};

export default function ProductPage({ params }: ProductPageProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const loadProduct = async () => {
      const { slug } = await params;
      setLoading(true);
      try {
        // In production, fetch from API
        // const res = await fetch(`/api/products/${slug}`);
        // const data = await res.json();
        // setProduct(data);
        setProduct(mockProduct);
      } catch (error) {
        console.error('Failed to load product:', error);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [params]);

  const handleAddToCart = () => {
    if (!product) return;
    // In production, call cart API
    console.log('Add to cart:', product.id, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  if (loading) {
    return <ProductDetailSkeleton />;
  }

  if (!product) {
    return (
      <main className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center container-threadelle">
          <h1 className="font-heading text-heading-xl font-medium text-threadelle-text-dark-brown mb-4">Product Not Found</h1>
          <p className="font-body text-body text-threadelle-text-muted mb-8">The product you're looking for doesn't exist.</p>
          <Link href="/shop" className="btn-primary btn-pill">Browse Collection</Link>
        </div>
      </main>
    );
  }

  const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0];

  return (
    <main className="min-h-screen pt-20" id="main-content">
      {/* Breadcrumb */}
      <nav className="bg-threadelle-background-tertiary py-4" aria-label="Breadcrumb">
        <div className="container-threadelle">
          <ol className="flex items-center gap-2 text-body-sm text-threadelle-text-muted" role="list">
            <li><Link href="/" className="hover:text-threadelle-terracotta-500 transition-colors">Home</Link></li>
            <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
            <li><Link href="/shop" className="hover:text-threadelle-terracotta-500 transition-colors">Shop</Link></li>
            <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
            <li><Link href={`/shop?category=${product.category}`} className="hover:text-threadelle-terracotta-500 transition-colors capitalize">{product.category.replace('-', ' ')}</Link></li>
            <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
            <li aria-current="page" className="text-threadelle-text-dark-brown font-medium truncate max-w-[200px]">{product.name}</li>
          </ol>
        </div>
      </nav>

      {/* Product Detail */}
      <section className="section bg-threadelle-background">
        <div className="container-threadelle">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="relative"
            >
              {/* Main Image */}
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-threadelle-background-tertiary shadow-threadelle-lg mb-4">
                <Image
                  src={product.images[selectedImage].url}
                  alt={product.images[selectedImage].alt}
                  fill
                  className="object-cover"
                  priority
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                />
                {/* Wishlist Button */}
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={cn(
                    'absolute top-4 right-4 rounded-full p-2 bg-white/90 backdrop-blur-sm shadow-threadelle transition-all duration-200 hover:scale-110 z-10',
                    isLiked ? 'text-threadelle-accent-burgundy-500' : 'text-threadelle-text-muted hover:text-threadelle-accent-burgundy-500'
                  )}
                  aria-label={isLiked ? 'Remove from favorites' : 'Add to favorites'}
                  aria-pressed={isLiked}
                >
                  <Heart className={cn('w-5 h-5', isLiked ? 'fill-current' : '')} aria-hidden="true" />
                </button>

                {/* Sale Badge */}
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="absolute top-4 left-4 badge bg-threadelle-accent-burgundy-500 text-white px-3 py-1 text-caption font-medium">
                    -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </span>
                )}

                {/* Custom Order Badge */}
                {product.isCustomOrder && (
                  <span className="absolute top-4 left-4 badge bg-threadelle-accent-mustard-500 text-white px-3 py-1 text-caption font-medium">
                    Custom Order
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4" role="list" aria-label="Product images">
                  {product.images.map((image, index) => (
                    <button
                      key={image.id}
                      onClick={() => setSelectedImage(index)}
                      className={cn(
                        'relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-200',
                        selectedImage === index
                          ? 'border-threadelle-terracotta-400 shadow-threadelle'
                          : 'border-transparent hover:border-threadelle-terracotta-200'
                      )}
                      role="listitem"
                      aria-label={`View image ${index + 1}`}
                      aria-current={selectedImage === index}
                    >
                      <Image
                        src={image.url}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            >
              <div className="flex items-center gap-2 mb-4">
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

              <h1 className="font-heading text-display-sm font-medium text-threadelle-text-dark-brown mb-4 text-balance">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3 mb-6">
                <span className="font-heading text-display-sm font-medium text-threadelle-text-dark-brown">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="font-body text-body text-threadelle-text-muted line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>

              <p className="font-body text-body-lg text-threadelle-text-warm-brown mb-8 leading-relaxed text-pretty">
                {product.shortDescription}
              </p>

              {/* Quantity Selector */}
              <div className="flex items-center gap-6 mb-8">
                <label htmlFor="quantity" className="font-body text-body-sm font-medium text-threadelle-text-dark-brown">
                  Quantity
                </label>
                <div className="flex items-center border border-threadelle-terracotta-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-threadelle-terracotta-50 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-5 h-5 text-threadelle-text-muted" aria-hidden="true" />
                  </button>
                  <input
                    id="quantity"
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    min="1"
                    max={product.stockCount}
                    className="w-16 text-center border-x border-threadelle-terracotta-200 bg-transparent focus:outline-none font-body text-body font-medium text-threadelle-text-dark-brown"
                    aria-label="Quantity"
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                    className="p-3 hover:bg-threadelle-terracotta-50 transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-5 h-5 text-threadelle-text-muted" aria-hidden="true" />
                  </button>
                </div>
                <span className="font-body text-body-sm text-threadelle-text-muted">
                  {product.stockCount} in stock
                </span>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock || product.stockCount === 0}
                className={cn(
                  'btn-primary btn-pill btn-xl w-full sm:w-auto justify-center group',
                  !product.inStock && 'opacity-50 cursor-not-allowed'
                )}
                aria-label={addedToCart ? 'Added to cart!' : product.inStock ? `Add ${quantity} to cart` : 'Out of stock'}
              >
                {addedToCart ? (
                  <>
                    <Check className="w-6 h-6" aria-hidden="true" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-6 h-6 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                  </>
                )}
              </button>

              {/* WhatsApp Custom Order */}
              {product.isCustomOrder && (
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '1234567890'}?text=Hello%20Threadelle!%20I%27d%20love%20to%20order%20a%20custom%20version%20of%20${encodeURIComponent(product.name)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp btn-pill btn-lg w-full sm:w-auto justify-center mt-4"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378 9.86 9.86 0 01-1.481-4.94 9.872 9.872 0 015.16-5.155 9.873 9.873 0 014.832 1.342 9.874 9.874 0 011.384 4.997 9.865 9.865 0 01-5.048 5.133c-.376.007-.739.007-1.103.007h-.004zm0 0" />
                  </svg>
                  <span>Customize This Design</span>
                </a>
              )}

              {/* Trust Indicators */}
              <div className="mt-8 pt-8 border-t border-threadelle-terracotta-100">
                <div className="grid grid-cols-2 gap-4">
                  <TrustIndicator icon={Truck} title="Free Shipping" description="On orders over $150" />
                  <TrustIndicator icon={RotateCcw} title="Easy Returns" description="30-day return policy" />
                  <TrustIndicator icon={Shield} title="Secure Checkout" description="100% secure payment" />
                  <TrustIndicator icon={PenTool} title="Natural Fibers" description="Sustainably sourced" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Product Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
            className="mt-16"
          >
            <ProductTabs product={product} />
          </motion.div>
        </div>
      </section>

      {/* Related Products */}
      <RelatedProducts currentProductId={product.id} category={product.category} />
    </main>
  );
}

function TrustIndicator({ icon: Icon, title, description }: { icon: React.ComponentType<{ className?: string }>; title: string; description: string }) {
  return (
    <div className="flex items-start gap-3 p-4 bg-white rounded-xl border border-threadelle-terracotta-100">
      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-threadelle-terracotta-50 flex items-center justify-center">
        <Icon className="w-5 h-5 text-threadelle-terracotta-500" aria-hidden="true" />
      </div>
      <div>
        <p className="font-body text-body-sm font-medium text-threadelle-text-dark-brown">{title}</p>
        <p className="font-body text-caption text-threadelle-text-muted mt-0.5">{description}</p>
      </div>
    </div>
  );
}

function ProductTabs({ product }: { product: Product }) {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { id: 0, label: 'Description', icon: Scissors },
    { id: 1, label: 'Details & Care', icon: Ruler },
    { id: 2, label: 'Yarn Info', icon: Yarn },
    { id: 3, label: 'Shipping & Returns', icon: Truck },
  ];

  return (
    <div className="bg-white rounded-2xl border border-threadelle-terracotta-100 overflow-hidden">
      {/* Tab Navigation */}
      <div className="flex border-b border-threadelle-terracotta-100 overflow-x-auto" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex items-center gap-2 px-6 py-4 font-body text-body font-medium transition-all duration-200 border-b-2 -mb-px',
              activeTab === tab.id
                ? 'border-threadelle-terracotta-400 text-threadelle-terracotta-600'
                : 'border-transparent text-threadelle-text-muted hover:text-threadelle-text-dark-brown'
            )}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
          >
            <tab.icon className="w-5 h-5" aria-hidden="true" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div className="p-6 lg:p-8">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          role="tabpanel"
          id={`panel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
        >
          {activeTab === 0 && <DescriptionTab product={product} />}
          {activeTab === 1 && <DetailsCareTab product={product} />}
          {activeTab === 2 && <YarnInfoTab product={product} />}
          {activeTab === 3 && <ShippingReturnsTab />}
        </motion.div>
      </div>
    </div>
  );
}

function DescriptionTab({ product }: { product: Product }) {
  return (
    <div className="font-body text-body text-threadelle-text-warm-brown leading-relaxed">
      <p className="mb-6 text-pretty">{product.description}</p>

      <h3 className="font-heading text-heading-md font-medium text-threadelle-text-dark-brown mb-4">
        Why You'll Love It
      </h3>
      <ul className="space-y-3" role="list">
        {[
          'Handcrafted with attention to every stitch',
          'Made from premium, sustainably sourced fibers',
          'Designed for lasting comfort and style',
          'Each piece is unique — no two are exactly alike',
          'Comes beautifully packaged, ready for gifting',
        ].map((item, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-threadelle-accent-forest-green-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DetailsCareTab({ product }: { product: Product }) {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-heading text-heading-md font-medium text-threadelle-text-dark-brown mb-4">
          Dimensions
        </h3>
        <dl className="grid sm:grid-cols-2 gap-4">
          {Object.entries(product.dimensions).map(([key, value]) => (
            <div key={key} className="flex items-center gap-3 p-4 bg-threadelle-background-tertiary rounded-xl">
              <span className="font-body text-caption text-threadelle-text-muted uppercase tracking-wider min-w-[100px]">
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </span>
              <span className="font-body text-body text-threadelle-text-dark-brown">{value}</span>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <h3 className="font-heading text-heading-md font-medium text-threadelle-text-dark-brown mb-4">
          Care Instructions
        </h3>
        <ul className="space-y-3" role="list">
          {product.careInstructions.map((instruction, index) => (
            <li key={index} className="flex items-start gap-3 p-4 bg-threadelle-background-tertiary rounded-xl">
              <Check className="w-5 h-5 text-threadelle-accent-forest-green-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span className="font-body text-body text-threadelle-text-warm-brown">{instruction}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function YarnInfoTab({ product }: { product: Product }) {
  const yarn = product.yarnDetails;

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        {[
          { label: 'Fiber Content', value: yarn.fiberContent },
          { label: 'Weight Category', value: yarn.weightCategory },
          { label: 'Yardage', value: `${yarn.yardage} yards` },
          { label: 'Gauge', value: yarn.gauge },
          { label: 'Needle Size', value: yarn.needleSize },
          { label: 'Hook Size', value: yarn.hookSize },
          { label: 'Colorway', value: yarn.colorway },
          { label: 'Skeins Used', value: yarn.skeinsUsed.toString() },
          { label: 'Yarn Cost', value: formatPrice(yarn.totalCost) },
        ].map((item, index) => (
          <div key={index} className="p-4 bg-threadelle-background-tertiary rounded-xl">
            <p className="font-body text-caption text-threadelle-text-muted uppercase tracking-wider">{item.label}</p>
            <p className="font-body text-body font-medium text-threadelle-text-dark-brown mt-1">{item.value}</p>
          </div>
        ))}
      </div>

      {yarn.dyeLot && (
        <div className="p-4 bg-threadelle-accent-mustard-50 border border-threadelle-accent-mustard-200 rounded-xl">
          <p className="font-body text-body-sm text-threadelle-accent-mustard-800">
            <strong>Dye Lot:</strong> {yarn.dyeLot} — For color consistency in larger projects, we recommend ordering all skeins at once.
          </p>
        </div>
      )}
    </div>
  );
}

function ShippingReturnsTab() {
  return (
    <div className="space-y-6 font-body text-body text-threadelle-text-warm-brown leading-relaxed">
      <div>
        <h3 className="font-heading text-heading-md font-medium text-threadelle-text-dark-brown mb-4">
          Shipping
        </h3>
        <ul className="space-y-3" role="list">
          <li className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-threadelle-terracotta-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span><strong>Free Shipping</strong> on orders over $150 (US) / $200 (International)</span>
          </li>
          <li className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-threadelle-terracotta-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span><strong>Standard Shipping:</strong> 5-7 business days (US), 10-21 business days (International)</span>
          </li>
          <li className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-threadelle-terracotta-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span><strong>Express Shipping:</strong> 2-3 business days (US) — available at checkout</span>
          </li>
          <li className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-threadelle-terracotta-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>All orders ship in plastic-free, recyclable packaging with a handwritten note</span>
          </li>
          <li className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-threadelle-terracotta-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>Tracking provided via email once your order ships</span>
          </li>
        </ul>
      </div>

      <div>
        <h3 className="font-heading text-heading-md font-medium text-threadelle-text-dark-brown mb-4">
          Returns & Exchanges
        </h3>
        <ul className="space-y-3" role="list">
          <li className="flex items-start gap-3">
            <RotateCcw className="w-5 h-5 text-threadelle-terracotta-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span><strong>30-day return window</strong> from delivery date</span>
          </li>
          <li className="flex items-start gap-3">
            <RotateCcw className="w-5 h-5 text-threadelle-terracotta-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>Items must be unworn, unwashed, with original tags and packaging</span>
          </li>
          <li className="flex items-start gap-3">
            <RotateCcw className="w-5 h-5 text-threadelle-terracotta-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>Full refund to original payment method (shipping non-refundable unless our error)</span>
          </li>
          <li className="flex items-start gap-3">
            <RotateCcw className="w-5 h-5 text-threadelle-terracotta-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>Exchanges for different size/color subject to availability</span>
          </li>
          <li className="flex items-start gap-3">
            <RotateCcw className="w-5 h-5 text-threadelle-terracotta-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span><strong>Custom orders are final sale</strong> — cannot be returned or exchanged</span>
          </li>
        </ul>
      </div>

      <div className="p-4 bg-threadelle-terracotta-50 border border-threadelle-terracotta-200 rounded-xl">
        <p className="font-body text-body-sm text-threadelle-terracotta-800">
          <strong>Have questions?</strong> Contact us on WhatsApp or email hello@threadelle.com — we're happy to help!
        </p>
      </div>
    </div>
  );
}

function RelatedProducts({ currentProductId, category }: { currentProductId: string; category: string }) {
  const mockRelated: Product[] = Array.from({ length: 4 }, (_, i) => ({
    ...mockProduct,
    id: `related-${i}`,
    name: `${category.charAt(0).toUpperCase() + category.slice(1)} ${i + 1}`,
    slug: `${category}-${i + 1}`,
    price: 45 + i * 15,
  }));

  return (
    <section className="section bg-threadelle-background-tertiary" aria-labelledby="related-heading">
      <div className="container-threadelle">
        <div className="text-center mb-12">
          <h2 id="related-heading" className="font-heading text-display-sm font-medium text-threadelle-text-dark-brown mb-4">
            You May Also Like
          </h2>
          <p className="font-body text-body-lg text-threadelle-text-warm-brown max-w-2xl mx-auto">
            Handpicked selections that complement your style
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {mockRelated.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.1 }}
              className="group"
              role="listitem"
            >
              <ProductCard product={product} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0];

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="card-interactive block"
      aria-label={`View ${product.name} - ${formatPrice(product.price)}`}
    >
      <div className="relative aspect-square mb-4">
        <div
          className="absolute inset-0 bg-threadelle-card rounded-full scalloped-border shadow-threadelle transition-all duration-500 ease-threadelle group-hover:shadow-float"
          aria-hidden="true"
        />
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 002 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}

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
        </div>
      </div>

      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="badge-secondary text-caption uppercase tracking-wider">
            {product.category.charAt(0).toUpperCase() + product.category.slice(1).replace('-', ' ')}
          </span>
        </div>
        <h3 className="font-heading text-heading-sm font-medium text-threadelle-text-dark-brown group-hover:text-threadelle-terracotta-500 transition-colors duration-200 mb-1">
          {product.name}
        </h3>
        <div className="flex items-center justify-center gap-2">
          <span className="font-heading text-heading-sm font-medium text-threadelle-text-dark-brown">
            {formatPrice(product.price)}
          </span>
        </div>
      </div>
    </Link>
  );
}

function ProductDetailSkeleton() {
  return (
    <main className="min-h-screen pt-20">
      <section className="section bg-threadelle-background">
        <div className="container-threadelle">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            <div className="aspect-square rounded-3xl bg-threadelle-terracotta-100 animate-pulse" />
            <div className="space-y-6">
              <div className="h-5 w-32 bg-threadelle-terracotta-100 rounded animate-pulse" />
              <div className="h-8 w-3/4 bg-threadelle-terracotta-100 rounded animate-pulse" />
              <div className="h-10 w-1/2 bg-threadelle-terracotta-100 rounded animate-pulse" />
              <div className="h-6 w-24 bg-threadelle-terracotta-100 rounded animate-pulse" />
              <div className="h-16 w-full bg-threadelle-terracotta-100 rounded animate-pulse" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}