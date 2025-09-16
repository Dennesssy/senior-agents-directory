
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

export const dynamic = "force-dynamic";

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message, userType } = body;

    // Validation
    if (!name?.trim() || !email?.trim() || !message?.trim() || !userType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (!email?.includes('@')) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Save to database
    const contact = await prisma.contact.create({
      data: {
        name: name?.trim(),
        email: email?.trim()?.toLowerCase(),
        phone: phone?.trim() || null,
        subject: subject?.trim() || null,
        message: message?.trim(),
        userType: userType,
        status: 'new'
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Contact form submitted successfully',
      id: contact?.id
    });

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
