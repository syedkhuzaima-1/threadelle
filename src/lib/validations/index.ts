import { z } from 'zod';

// Common validation schemas
export const emailSchema = z.string().email('Please enter a valid email address').max(255);

export const phoneSchema = z.string().regex(
  /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
  'Please enter a valid phone number'
).optional();

export const nameSchema = z.string().min(2, 'Name must be at least 2 characters').max(100).trim();

export const addressSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
  company: z.string().max(100).optional(),
  address1: z.string().min(5, 'Address is required').max(200),
  address2: z.string().max(200).optional(),
  city: z.string().min(2, 'City is required').max(100),
  state: z.string().min(2, 'State/Province is required').max(100),
  postalCode: z.string().min(3, 'Postal code is required').max(20),
  country: z.string().min(2, 'Country is required').max(100),
  phone: phoneSchema,
});

// Product validation
export const productSchema = z.object({
  name: z.string().min(3).max(100),
  slug: z.string().min(3).max(100).regex(/^[a-z0-9-]+$/),
  description: z.string().min(20).max(5000),
  shortDescription: z.string().min(10).max(300),
  price: z.number().positive().max(10000),
  originalPrice: z.number().positive().max(10000).optional(),
  category: z.enum(['hats', 'scarves', 'sweaters', 'blankets', 'accessories', 'home-decor', 'baby', 'custom']),
  tags: z.array(z.string()).max(10),
  yarnDetails: z.object({
    fiberContent: z.string().min(3).max(200),
    weightCategory: z.string().min(2).max(50),
    yardage: z.number().positive().max(10000),
    gauge: z.string().max(100),
    needleSize: z.string().max(50),
    hookSize: z.string().max(50),
    colorway: z.string().min(2).max(100),
    dyeLot: z.string().max(50).optional(),
    skeinsUsed: z.number().positive().max(100),
    totalCost: z.number().positive().max(10000),
  }),
  dimensions: z.object({
    length: z.string().max(50).optional(),
    width: z.string().max(50).optional(),
    height: z.string().max(50).optional(),
    circumference: z.string().max(50).optional(),
  }),
  careInstructions: z.array(z.string().max(200)).max(10),
  inStock: z.boolean(),
  stockCount: z.number().int().min(0).max(10000),
  featured: z.boolean(),
  isCustomOrder: z.boolean(),
});

export const productImageSchema = z.object({
  url: z.string().url(),
  alt: z.string().min(5).max(200),
  width: z.number().positive().max(5000),
  height: z.number().positive().max(5000),
  isPrimary: z.boolean(),
});

// Cart validation
export const cartItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive().max(99),
  selectedOptions: z.record(z.string()).optional(),
});

// Custom Order validation
export const customOrderSchema = z.object({
  customerName: nameSchema,
  customerEmail: emailSchema,
  customerPhone: phoneSchema,
  itemType: z.enum(['hats', 'scarves', 'sweaters', 'blankets', 'accessories', 'home-decor', 'baby', 'custom']),
  description: z.string().min(20, 'Please describe your vision in at least 20 characters').max(3000),
  inspirationImages: z.array(z.string().url()).max(5).optional(),
  preferredColors: z.array(z.string().max(50)).max(10).optional(),
  yarnPreferences: z.string().max(500).optional(),
  sizeRequirements: z.string().max(500).optional(),
  deadline: z.string().datetime().optional(),
  budgetRange: z.enum(['under-50', '50-100', '100-200', '200-350', '350-500', '500+']),
  notes: z.string().max(1000).optional(),
});

// Order validation
export const orderSchema = z.object({
  customerEmail: emailSchema,
  customerName: nameSchema,
  customerPhone: phoneSchema,
  shippingAddress: addressSchema,
  billingAddress: addressSchema.optional(),
  items: z.array(z.object({
    productId: z.string().min(1),
    productName: z.string().min(1),
    productSlug: z.string().min(1),
    productImage: z.string().url(),
    quantity: z.number().int().positive().max(99),
    unitPrice: z.number().positive(),
    totalPrice: z.number().positive(),
    selectedOptions: z.record(z.string()).optional(),
  })).min(1, 'Order must have at least one item'),
  subtotal: z.number().positive(),
  tax: z.number().min(0),
  shipping: z.number().min(0),
  discount: z.number().min(0).default(0),
  total: z.number().positive(),
  paymentMethod: z.string().optional(),
  notes: z.string().max(1000).optional(),
});

// Newsletter validation
export const newsletterSchema = z.object({
  email: emailSchema,
  name: z.string().max(100).optional(),
  source: z.string().max(50).default('website-footer'),
});

// Review validation
export const reviewSchema = z.object({
  productId: z.string().min(1),
  customerId: z.string().min(1),
  customerName: nameSchema,
  rating: z.number().int().min(1).max(5),
  title: z.string().min(3).max(100),
  content: z.string().min(10).max(2000),
  images: z.array(z.string().url()).max(5).optional(),
});

// Contact form validation
export const contactSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  subject: z.string().min(3).max(100),
  message: z.string().min(10).max(3000),
});

// Search validation
export const searchSchema = z.object({
  q: z.string().min(1).max(100).optional(),
  category: z.enum(['hats', 'scarves', 'sweaters', 'blankets', 'accessories', 'home-decor', 'baby', 'custom', 'all']).optional(),
  minPrice: z.number().min(0).optional(),
  maxPrice: z.number().min(0).optional(),
  sortBy: z.enum(['newest', 'price-asc', 'price-desc', 'popular', 'rating']).optional(),
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(50).default(12),
});

// Type exports
export type EmailInput = z.infer<typeof emailSchema>;
export type PhoneInput = z.infer<typeof phoneSchema>;
export type NameInput = z.infer<typeof nameSchema>;
export type AddressInput = z.infer<typeof addressSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type ProductImageInput = z.infer<typeof productImageSchema>;
export type CartItemInput = z.infer<typeof cartItemSchema>;
export type CustomOrderInput = z.infer<typeof customOrderSchema>;
export type OrderInput = z.infer<typeof orderSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type SearchInput = z.infer<typeof searchSchema>;

// Sanitization helpers
export function sanitizeString(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '');
}

export function sanitizeHtml(input: string): string {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
}