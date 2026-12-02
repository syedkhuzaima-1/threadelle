export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  images: ProductImage[];
  category: ProductCategory;
  tags: string[];
  yarnDetails: YarnDetails;
  dimensions: Dimensions;
  careInstructions: string[];
  inStock: boolean;
  stockCount: number;
  featured: boolean;
  isCustomOrder: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  width: number;
  height: number;
  isPrimary: boolean;
}

export interface YarnDetails {
  fiberContent: string;
  weightCategory: string;
  yardage: number;
  gauge: string;
  needleSize: string;
  hookSize: string;
  colorway: string;
  dyeLot?: string;
  skeinsUsed: number;
  totalCost: number;
}

export interface Dimensions {
  length: string;
  width: string;
  height?: string;
  circumference?: string;
}

export type ProductCategory =
  | 'hats'
  | 'scarves'
  | 'sweaters'
  | 'blankets'
  | 'accessories'
  | 'home-decor'
  | 'baby'
  | 'custom';

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  selectedOptions?: Record<string, string>;
  addedAt: Date;
}

export interface CustomOrderRequest {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  itemType: ProductCategory;
  description: string;
  inspirationImages: string[];
  preferredColors: string[];
  yarnPreferences?: string;
  sizeRequirements?: string;
  deadline?: Date;
  budgetRange: BudgetRange;
  status: CustomOrderStatus;
  estimatedPrice?: number;
  finalPrice?: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type BudgetRange =
  | 'under-50'
  | '50-100'
  | '100-200'
  | '200-350'
  | '350-500'
  | '500+';

export type CustomOrderStatus =
  | 'submitted'
  | 'reviewing'
  | 'quoted'
  | 'approved'
  | 'in-progress'
  | 'completed'
  | 'shipped'
  | 'cancelled';

export interface Order {
  id: string;
  customerId?: string;
  customerEmail: string;
  customerName: string;
  customerPhone?: string;
  shippingAddress: Address;
  billingAddress?: Address;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod?: string;
  paymentId?: string;
  trackingNumber?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productSlug: string;
  productImage: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  selectedOptions?: Record<string, string>;
}

export interface Address {
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export type PaymentStatus =
  | 'pending'
  | 'authorized'
  | 'captured'
  | 'refunded'
  | 'failed';

export interface Customer {
  id: string;
  email: string;
  name: string;
  phone?: string;
  addresses: Address[];
  orders: string[];
  customOrders: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  name?: string;
  source: string;
  verified: boolean;
  unsubscribed: boolean;
  createdAt: Date;
}

export interface Review {
  id: string;
  productId: string;
  customerId: string;
  customerName: string;
  rating: number;
  title: string;
  content: string;
  images: string[];
  verified: boolean;
  helpful: number;
  createdAt: Date;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
}

export interface SocialLink {
  platform: 'instagram' | 'whatsapp' | 'email' | 'pinterest' | 'facebook';
  url: string;
  label: string;
  icon: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  ogImage: string;
  socialLinks: SocialLink[];
  whatsappNumber: string;
  email: string;
  phone?: string;
  address?: Address;
}

export interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'product';
  twitterCard?: 'summary' | 'summary_large_image';
  noIndex?: boolean;
  noFollow?: boolean;
}

export interface AnimationVariants {
  initial: Record<string, unknown>;
  animate: Record<string, unknown>;
  exit?: Record<string, unknown>;
  transition?: Record<string, unknown>;
}