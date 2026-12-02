import { NextRequest, NextResponse } from 'next/server';
import { customOrderSchema } from '@/lib/validations';
import prisma from '@/lib/db/prisma';
import { rateLimit } from '@/lib/rate-limit';

// Rate limiting: 10 requests per minute per IP
const limiter = rateLimit({
  interval: 60 * 1000,
  uniqueTokenPerInterval: 500,
});

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    await limiter.check(request, 10, 'CUSTOM_ORDER_API');

    const body = await request.json();

    // Validate input
    const validation = customOrderSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = validation.data;

    // Create custom order in database
    const customOrder = await prisma.customOrder.create({
      data: {
        customerName: data.customerName,
        customerEmail: data.customerEmail.toLowerCase(),
        customerPhone: data.customerPhone,
        itemType: data.itemType.toUpperCase() as any,
        description: data.description,
        inspirationImages: data.inspirationImages || [],
        preferredColors: data.preferredColors || [],
        yarnPreferences: data.yarnPreferences,
        sizeRequirements: data.sizeRequirements,
        deadline: data.deadline ? new Date(data.deadline) : null,
        budgetRange: data.budgetRange.toUpperCase() as any,
        notes: data.notes,
        status: 'SUBMITTED',
      },
    });

    // TODO: Send confirmation email
    // TODO: Send WhatsApp notification to admin
    // TODO: Create Slack/Discord notification

    return NextResponse.json(
      {
        success: true,
        message: 'Custom order request submitted successfully',
        orderId: customOrder.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Custom order API error:', error);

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

export async function GET(request: NextRequest) {
  try {
    // Rate limiting
    await limiter.check(request, 20, 'CUSTOM_ORDER_API_GET');

    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');
    const status = searchParams.get('status');

    if (!email) {
      return NextResponse.json(
        { error: 'Email parameter is required' },
        { status: 400 }
      );
    }

    const orders = await prisma.customOrder.findMany({
      where: {
        customerEmail: email.toLowerCase(),
        ...(status && { status: status.toUpperCase() as any }),
      },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        itemType: true,
        description: true,
        status: true,
        estimatedPrice: true,
        finalPrice: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json({ orders });
  } catch (error) {
    console.error('Custom order GET error:', error);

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