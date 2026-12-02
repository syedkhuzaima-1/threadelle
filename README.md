# Threadelle — Handmade Crochet & Knit Boutique

> **Stitch by stitch, we tell our story**

A production-ready Next.js 14 e-commerce website for Threadelle, a handmade crochet & knit brand featuring artisan-quality pieces crafted with sustainable natural fibers.

## ✨ Features

### 🎨 Design System
- **Brand Colors**: Terracotta primary, warm neutrals, burgundy/mustard/forest green accents
- **Typography**: Playfair Display (headings) + DM Sans (body)
- **Components**: Circular product cards with scalloped borders, pill-shaped CTAs, tactile micro-interactions
- **Animations**: Framer Motion powered entrance animations, float effects, hover states

### 🛍️ E-Commerce
- Product catalog with filtering, search, and pagination
- Circular product cards with quick-add to cart/wishlist
- Product detail pages with image galleries, tabs, quantity selectors
- Shopping cart with promo codes, shipping calculator
- Custom order flow with multi-step form + WhatsApp integration

### 🔒 Security & Quality
- **Input Validation**: Zod schemas for all forms/APIs
- **Rate Limiting**: In-memory rate limiter (Redis-ready)
- **Security Headers**: CSP, HSTS, X-Frame-Options, etc. via middleware
- **TypeScript**: Strict mode with full type coverage
- **Testing**: Jest + React Testing Library setup

### ♿ Accessibility
- Semantic HTML5, ARIA labels, focus management
- Skip links, keyboard navigation, screen reader support
- Reduced motion support, color contrast compliance

### 🚀 Performance
- Next.js 14 App Router with Server Components
- Optimized images with next/image (AVIF/WebP)
- Font optimization with next/font (self-hosted)
- Code splitting, lazy loading, caching strategies

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 (Strict) |
| Styling | Tailwind CSS 3.4 |
| Animations | Framer Motion 11 |
| Database | Prisma ORM + PostgreSQL |
| Validation | Zod |
| Forms | React Hook Form + @hookform/resolvers |
| Icons | Lucide React |
| Testing | Jest + React Testing Library |
| Linting | ESLint + Prettier + Tailwind Plugin |

## 📦 Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL 15+ (or use Docker)
- npm 10+

### Installation

```bash
# Clone and install
cd threadelle
npm install

# Set up environment
cp .env.example .env
# Edit .env with your values

# Set up database
npm run db:push
npm run db:studio  # Optional: view database

# Start development server
npm run dev
```

Visit `http://localhost:3000`

### Environment Variables

See `.env.example` for all required variables:

```env
# Database
DATABASE_URL="postgresql://user:pass@localhost:5432/threadelle"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-min-32-chars"

# WhatsApp
NEXT_PUBLIC_WHATSAPP_NUMBER="1234567890"

# Email (Nodemailer)
SMTP_HOST="smtp.gmail.com"
SMTP_USER="your-email@gmail.com"
SMTP_PASSWORD="your-app-password"

# Stripe (payments)
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Cloudinary (images)
CLOUDINARY_CLOUD_NAME="..."
CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."
```

## 📁 Project Structure

```
threadelle/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   │   ├── custom-orders/ # Custom order submissions
│   │   │   ├── newsletter/    # Newsletter subscriptions
│   │   │   └── products/      # Product catalog
│   │   ├── shop/              # Product listing & detail pages
│   │   ├── custom-order/      # Custom order form
│   │   ├── cart/              # Shopping cart
│   │   ├── about/             # About page
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Homepage
│   ├── components/            # React components
│   │   ├── hero.tsx           # Homepage hero
│   │   ├── featured-products.tsx
│   │   ├── about-section.tsx
│   │   ├── custom-orders-cta.tsx
│   │   ├── newsletter-section.tsx
│   │   ├── footer.tsx
│   │   ├── header.tsx
│   │   └── about-page-content.tsx
│   ├── lib/
│   │   ├── utils.ts           # Utility functions
│   │   ├── validations/       # Zod schemas
│   │   ├── db/                # Prisma client
│   │   └── rate-limit.ts      # Rate limiting
│   ├── hooks/                 # Custom React hooks
│   ├── types/                 # TypeScript types
│   └── styles/                # Global styles
├── prisma/
│   └── schema.prisma          # Database schema
├── public/                    # Static assets
├── tests/                     # Test files
└── Configuration files
```

## 🧪 Testing

```bash
# Run tests
npm test

# Watch mode
npm run test:watch

# CI mode
npm run test:ci

# Type checking
npm run type-check

# Linting
npm run lint
```

## 🏗️ Building for Production

```bash
# Build
npm run build

# Start production server
npm run start
```

## 🔐 Security Checklist

- [x] All user inputs validated with Zod
- [x] Rate limiting on all API endpoints
- [x] Security headers via middleware
- [x] CSP configured for scripts, styles, images, fonts
- [x] HSTS enabled for HTTPS
- [x] No secrets in client bundle
- [x] Environment variables for all credentials
- [x] SQL injection prevention via Prisma ORM
- [x] XSS prevention via input sanitization

## ♿ Accessibility Checklist

- [x] Semantic HTML5 elements
- [x] ARIA labels and roles
- [x] Focus visible states
- [x] Skip to main content link
- [x] Keyboard navigable
- [x] Screen reader compatible
- [x] Reduced motion support
- [x] Color contrast ratios (WCAG AA)
- [x] Alt text for all images

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 License

MIT License — feel free to use for your own projects.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

---

**Built with 💜 for Threadelle** — *Stitch by stitch, we tell our story*