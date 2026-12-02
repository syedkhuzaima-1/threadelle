import {
  emailSchema,
  phoneSchema,
  nameSchema,
  addressSchema,
  customOrderSchema,
  newsletterSchema,
  contactSchema,
  productSchema,
  sanitizeString,
  sanitizeHtml,
} from '@/lib/validations';

describe('Validation Schemas', () => {
  describe('emailSchema', () => {
    it('accepts valid emails', () => {
      expect(emailSchema.safeParse('test@example.com').success).toBe(true);
      expect(emailSchema.safeParse('user.name@domain.co.uk').success).toBe(true);
      expect(emailSchema.safeParse('user+tag@example.org').success).toBe(true);
    });

    it('rejects invalid emails', () => {
      expect(emailSchema.safeParse('invalid').success).toBe(false);
      expect(emailSchema.safeParse('missing@domain').success).toBe(false);
      expect(emailSchema.safeParse('@nodomain.com').success).toBe(false);
      expect(emailSchema.safeParse('').success).toBe(false);
      expect(emailSchema.safeParse('a'.repeat(256) + '@example.com').success).toBe(false);
    });
  });

  describe('phoneSchema', () => {
    it('accepts valid phone numbers', () => {
      expect(phoneSchema.safeParse('+1 (234) 567-8901').success).toBe(true);
      expect(phoneSchema.safeParse('234-567-8901').success).toBe(true);
      expect(phoneSchema.safeParse('2345678901').success).toBe(true);
      expect(phoneSchema.safeParse('').success).toBe(true); // Optional
      expect(phoneSchema.safeParse(undefined).success).toBe(true); // Optional
    });

    it('rejects invalid phone numbers', () => {
      expect(phoneSchema.safeParse('123').success).toBe(false);
      expect(phoneSchema.safeParse('abc-def-ghij').success).toBe(false);
    });
  });

  describe('nameSchema', () => {
    it('accepts valid names', () => {
      expect(nameSchema.safeParse('John Doe').success).toBe(true);
      expect(nameSchema.safeParse('A'.repeat(100)).success).toBe(true);
    });

    it('rejects invalid names', () => {
      expect(nameSchema.safeParse('A').success).toBe(false); // Too short
      expect(nameSchema.safeParse('A'.repeat(101)).success).toBe(false); // Too long
      expect(nameSchema.safeParse('').success).toBe(false);
    });
  });

  describe('addressSchema', () => {
    const validAddress = {
      firstName: 'John',
      lastName: 'Doe',
      address1: '123 Main Street',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'USA',
    };

    it('accepts valid address', () => {
      expect(addressSchema.safeParse(validAddress).success).toBe(true);
    });

    it('rejects missing required fields', () => {
      expect(addressSchema.safeParse({ ...validAddress, firstName: '' }).success).toBe(false);
      expect(addressSchema.safeParse({ ...validAddress, address1: '' }).success).toBe(false);
      expect(addressSchema.safeParse({ ...validAddress, city: '' }).success).toBe(false);
    });
  });

  describe('customOrderSchema', () => {
    const validCustomOrder = {
      customerName: 'Jane Smith',
      customerEmail: 'jane@example.com',
      itemType: 'blankets',
      description: 'I would like a custom blanket in forest green and terracotta colors for my living room. It should be large enough for a king size bed.',
      budgetRange: '200-350',
    };

    it('accepts valid custom order', () => {
      expect(customOrderSchema.safeParse(validCustomOrder).success).toBe(true);
    });

    it('rejects short description', () => {
      expect(customOrderSchema.safeParse({ ...validCustomOrder, description: 'Short' }).success).toBe(false);
    });

    it('rejects invalid budget range', () => {
      expect(customOrderSchema.safeParse({ ...validCustomOrder, budgetRange: 'invalid' }).success).toBe(false);
    });

    it('rejects invalid item type', () => {
      expect(customOrderSchema.safeParse({ ...validCustomOrder, itemType: 'invalid' }).success).toBe(false);
    });

    it('accepts optional fields', () => {
      const withOptionals = {
        ...validCustomOrder,
        customerPhone: '+1234567890',
        yarnPreferences: 'Merino wool only',
        sizeRequirements: 'King size',
        deadline: '2025-01-15T00:00:00.000Z',
        notes: 'Gift for anniversary',
      };
      expect(customOrderSchema.safeParse(withOptionals).success).toBe(true);
    });
  });

  describe('newsletterSchema', () => {
    it('accepts valid subscription', () => {
      expect(newsletterSchema.safeParse({ email: 'test@example.com' }).success).toBe(true);
      expect(newsletterSchema.safeParse({ email: 'test@example.com', name: 'John' }).success).toBe(true);
    });

    it('rejects invalid email', () => {
      expect(newsletterSchema.safeParse({ email: 'invalid' }).success).toBe(false);
    });
  });

  describe('contactSchema', () => {
    const validContact = {
      name: 'John Doe',
      email: 'john@example.com',
      subject: 'Question about order',
      message: 'I have a question about my recent order #12345.',
    };

    it('accepts valid contact form', () => {
      expect(contactSchema.safeParse(validContact).success).toBe(true);
    });

    it('rejects short message', () => {
      expect(contactSchema.safeParse({ ...validContact, message: 'Short' }).success).toBe(false);
    });

    it('rejects missing required fields', () => {
      expect(contactSchema.safeParse({ ...validContact, name: '' }).success).toBe(false);
      expect(contactSchema.safeParse({ ...validContact, email: '' }).success).toBe(false);
    });
  });

  describe('productSchema', () => {
    const validProduct = {
      name: 'Terracotta Dreams Beanie',
      slug: 'terracotta-dreams-beanie',
      description: 'A cozy hand-crocheted beanie in warm terracotta tones, perfect for crisp autumn days. Each beanie is made with 100% merino wool.',
      shortDescription: 'Warm terracotta beanie with subtle texture',
      price: 48,
      category: 'hats',
      tags: ['bestseller', 'autumn'],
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
      careInstructions: ['Hand wash cold', 'Lay flat to dry'],
      inStock: true,
      stockCount: 12,
      featured: true,
      isCustomOrder: false,
    };

    it('accepts valid product', () => {
      expect(productSchema.safeParse(validProduct).success).toBe(true);
    });

    it('rejects invalid slug', () => {
      expect(productSchema.safeParse({ ...validProduct, slug: 'Invalid Slug!' }).success).toBe(false);
    });

    it('rejects negative price', () => {
      expect(productSchema.safeParse({ ...validProduct, price: -10 }).success).toBe(false);
    });

    it('rejects invalid category', () => {
      expect(productSchema.safeParse({ ...validProduct, category: 'invalid' }).success).toBe(false);
    });
  });

  describe('sanitizeString', () => {
    it('removes dangerous characters', () => {
      expect(sanitizeString('<script>alert(1)</script>')).toBe('scriptalert(1)/script');
      expect(sanitizeString('javascript:alert(1)')).toBe('alert(1)');
      expect(sanitizeString('onclick=alert(1)')).toBe('onclickalert(1)');
    });

    it('trims whitespace', () => {
      expect(sanitizeString('  hello  ')).toBe('hello');
    });
  });

  describe('sanitizeHtml', () => {
    it('escapes HTML entities', () => {
      expect(sanitizeHtml('<script>alert(1)</script>')).toBe('<script>alert(1)</script>');
      expect(sanitizeHtml('Hello & "World"')).toBe('Hello & "World"');
    });
  });
});