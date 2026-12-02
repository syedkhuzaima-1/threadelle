import { cn, formatPrice, formatDate, slugify, generateId, validateEmail, validatePhone, calculateYarnCost, truncate } from '@/lib/utils';

describe('Utility Functions', () => {
  describe('cn', () => {
    it('joins class names correctly', () => {
      expect(cn('a', 'b', 'c')).toBe('a b c');
    });

    it('handles conditional classes', () => {
      expect(cn('base', true && 'conditional', false && 'hidden')).toBe('base conditional');
    });

    it('handles tailwind merge', () => {
      expect(cn('p-2 p-4', 'text-red-500 text-blue-500')).toBe('p-4 text-blue-500');
    });
  });

  describe('formatPrice', () => {
    it('formats USD correctly', () => {
      expect(formatPrice(48)).toBe('$48');
      expect(formatPrice(48.99)).toBe('$49');
      expect(formatPrice(1250)).toBe('$1,250');
    });

    it('handles different currencies', () => {
      expect(formatPrice(48, 'EUR')).toBe('€48');
      expect(formatPrice(48, 'GBP')).toBe('£48');
    });

    it('handles zero', () => {
      expect(formatPrice(0)).toBe('$0');
    });
  });

  describe('formatDate', () => {
    it('formats date correctly', () => {
      const date = new Date('2024-12-02');
      expect(formatDate(date)).toContain('December');
      expect(formatDate(date)).toContain('2024');
      expect(formatDate(date)).toContain('2');
    });

    it('handles string dates', () => {
      expect(formatDate('2024-12-02')).toContain('December');
    });
  });

  describe('slugify', () => {
    it('creates valid slugs', () => {
      expect(slugify('Hello World')).toBe('hello-world');
      expect(slugify('Threadelle\'s Collection!')).toBe('threadelles-collection');
      expect(slugify('  Multiple   Spaces  ')).toBe('multiple-spaces');
    });

    it('removes special characters', () => {
      expect(slugify('Product @#$%^&*()')).toBe('product');
    });
  });

  describe('generateId', () => {
    it('generates unique IDs', () => {
      const id1 = generateId('prefix-');
      const id2 = generateId('prefix-');
      expect(id1).not.toBe(id2);
      expect(id1).toMatch(/^prefix-\d+-[a-z0-9]+$/);
    });
  });

  describe('validateEmail', () => {
    it('validates correct emails', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('user.name+tag@domain.co.uk')).toBe(true);
    });

    it('rejects invalid emails', () => {
      expect(validateEmail('invalid')).toBe(false);
      expect(validateEmail('missing@domain')).toBe(false);
      expect(validateEmail('@nodomain.com')).toBe(false);
      expect(validateEmail('')).toBe(false);
    });
  });

  describe('validatePhone', () => {
    it('validates correct phone numbers', () => {
      expect(validatePhone('+1 (234) 567-8901')).toBe(true);
      expect(validatePhone('234-567-8901')).toBe(true);
      expect(validatePhone('2345678901')).toBe(true);
    });

    it('rejects invalid phone numbers', () => {
      expect(validatePhone('123')).toBe(false);
      expect(validatePhone('abc-def-ghij')).toBe(false);
    });
  });

  describe('calculateYarnCost', () => {
    it('calculates total cost correctly', () => {
      const skeins = [
        { price: 12, quantity: 2 },
        { price: 15, quantity: 3 },
        { price: 8, quantity: 1 },
      ];
      expect(calculateYarnCost(skeins)).toBe(77); // 24 + 45 + 8
    });

    it('handles empty array', () => {
      expect(calculateYarnCost([])).toBe(0);
    });
  });

  describe('truncate', () => {
    it('truncates long strings', () => {
      expect(truncate('Hello World', 8)).toBe('Hello...');
      expect(truncate('Short', 10)).toBe('Short');
    });

    it('handles exact length', () => {
      expect(truncate('Exact', 5)).toBe('Exact');
    });
  });
});