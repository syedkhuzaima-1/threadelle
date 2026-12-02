import { NextRequest } from 'next/server';

// Simple in-memory rate limiter (use Redis in production)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

export interface RateLimitOptions {
  interval: number; // Time window in milliseconds
  uniqueTokenPerInterval: number; // Max unique tokens to track
}

export function rateLimit(options: RateLimitOptions) {
  const { interval, uniqueTokenPerInterval } = options;

  // Clean up old entries periodically
  setInterval(() => {
    const now = Date.now();
    for (const [key, value] of rateLimitMap.entries()) {
      if (value.resetTime < now) {
        rateLimitMap.delete(key);
      }
    }
  }, interval);

  return {
    async check(request: NextRequest, limit: number, prefix: string) {
      const ip = request.ip || request.headers.get('x-forwarded-for') || 'anonymous';
      const token = `${prefix}:${ip}`;
      const now = Date.now();

      const record = rateLimitMap.get(token);

      if (!record || record.resetTime < now) {
        // First request or window expired
        rateLimitMap.set(token, {
          count: 1,
          resetTime: now + interval,
        });
        return;
      }

      if (record.count >= limit) {
        // Rate limit exceeded
        const retryAfter = Math.ceil((record.resetTime - now) / 1000);
        const error = new Error('Rate limit exceeded') as Error & { retryAfter?: number };
        error.retryAfter = retryAfter;
        throw error;
      }

      // Increment count
      record.count++;
      rateLimitMap.set(token, record);

      // Prevent memory leak
      if (rateLimitMap.size > uniqueTokenPerInterval) {
        const firstKey = rateLimitMap.keys().next().value;
        if (firstKey) rateLimitMap.delete(firstKey);
      }
    },
  };
}

// Higher-order function for API routes
export function withRateLimit(
  handler: (request: NextRequest) => Promise<Response>,
  limit: number,
  interval: number = 60 * 1000,
  prefix: string = 'API'
) {
  const limiter = rateLimit({ interval, uniqueTokenPerInterval: 500 });

  return async (request: NextRequest) => {
    try {
      await limiter.check(request, limit, prefix);
      return handler(request);
    } catch (error) {
      if (error instanceof Error && 'retryAfter' in error) {
        return new Response(
          JSON.stringify({ error: 'Too many requests. Please try again later.' }),
          {
            status: 429,
            headers: {
              'Content-Type': 'application/json',
              'Retry-After': String((error as any).retryAfter),
            },
          }
        );
      }
      throw error;
    }
  };
}