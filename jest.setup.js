import '@testing-library/jest-dom';

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
    };
  },
  usePathname() {
    return '/';
  },
  useSearchParams() {
    return new URLSearchParams();
  },
}));

// Mock next/image
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, ...props }) => {
    return <img src={src} alt={alt} {...props} />;
  },
}));

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
    span: ({ children, ...props }) => <span {...props}>{children}</span>,
    button: ({ children, ...props }) => <button {...props}>{children}</button>,
    form: ({ children, ...props }) => <form {...props}>{children}</form>,
    details: ({ children, ...props }) => <details {...props}>{children}</details>,
  },
  AnimatePresence: ({ children }) => <>{children}</>,
  useScroll: () => ({ scrollY: { current: 0 } }),
  useTransform: () => 0,
}));

// Mock lucide-react
jest.mock('lucide-react', () => {
  const icons = [
    'Menu', 'X', 'ShoppingBag', 'Heart', 'Search', 'Yarn', 'ChevronDown',
    'MessageCircle', 'Mail', 'Phone', 'MapPin', 'Clock', 'ArrowRight',
    'Sparkles', 'Check', 'Loader2', 'Trash2', 'Plus', 'Minus', 'RotateCcw',
    'Shield', 'Scissors', 'Ruler', 'Image', 'Calendar', 'Truck', 'Leaf',
    'Award', 'Home', 'User', 'Settings', 'LogOut', 'Bell', 'Star'
  ];
  const mockComponents = {};
  icons.forEach((name) => {
    mockComponents[name] = ({ className, ...props }) => (
      <svg className={className} {...props} data-testid={name.toLowerCase()}>
        <title>{name}</title>
      </svg>
    );
  });
  return mockComponents;
});

// Global test utilities
global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Mock IntersectionObserver
global.IntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Suppress console errors in tests (optional)
// const originalError = console.error;
// beforeAll(() => {
//   console.error = (...args) => {
//     if (args[0]?.includes?.('Warning: ReactDOM.render is no longer supported')) return;
//     originalError.call(console, ...args);
//   };
// });
// afterAll(() => {
//   console.error = originalError;
// });