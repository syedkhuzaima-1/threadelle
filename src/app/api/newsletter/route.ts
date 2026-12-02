import { NextRequest, NextResponse } from 'next/server';
import { newsletterSchema } from '@/lib/validations';
import prisma from '@/lib/db/prisma';
import { rateLimit } from '@/lib/rate-limit';

// Rate limiting: 5 requests per minute per IP
const limiter = rateLimit({
  interval: 60 * 1000,
  uniqueTokenPerInterval: 500,
});

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    await limiter.check(request, 5, 'NEWSLETTER_API');

    const body = await request.json();

    // Validate input
    const validation = newsletterSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = validation.data;

    // Check if already subscribed
    const existing = await prisma.newsletterSubscriber.findUnique({
      where: { email: data.email.toLowerCase() },
    });

    if (existing) {
      if (existing.unsubscribed) {
        // Re-subscribe
        await prisma.newsletterSubscriber.update({
          where: { email: data.email.toLowerCase() },
          data: {
            unsubscribed: false,
            verified: false,
            name: data.name || existing.name,
            source: data.source,
          },
        });

        return NextResponse.json(
          { success: true, message: 'Welcome back! You\'ve been re-subscribed.' },
          { status: 200 }
        );
      }

      return NextResponse.json(
        { success: true, message: 'You\'re already subscribed!' },
        { status: 200 }
      );
    }

    // Create new subscriber
    await prisma.newsletterSubscriber.create({
      data: {
        email: data.email.toLowerCase(),
        name: data.name,
        source: data.source,
        verified: false, // In production, send verification email
      },
    });

    // TODO: Send welcome email with discount code
    // TODO: Add to email marketing service (Mailchimp, ConvertKit, etc.)

    return NextResponse.json(
      {
        success: true,
        message: 'Successfully subscribed! Check your inbox for a welcome gift.',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Newsletter API error:', error);

    if (error instanceof Error && error.message.includes('rate limit')) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json(
        { error: 'Email parameter is required' },
        { status: 400 }
      );
    }

    // Soft delete - mark as unsubscribed
    await prisma.newsletterSubscriber.update({
      where: { email: email.toLowerCase() },
      data: { unsubscribed: true },
    });

    return NextResponse.json(
      { success: true, message: 'Successfully unsubscribed' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Newsletter unsubscribe error:', error);

    if (error instanceof Error && error.message.includes('rate limit')) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}