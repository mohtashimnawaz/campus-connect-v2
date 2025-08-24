import { NextResponse } from 'next/server';
import { savePendingUser, findUserByEmail } from '@/lib/database';
import { sendVerificationEmail } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const { email, phone, password } = await request.json();

    // Basic validation
    if (!email || !phone || !password) {
      return NextResponse.json(
        { message: 'Email, phone, and password are required' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: 'Please enter a valid email address' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return NextResponse.json(
        { message: 'An account with this email already exists' },
        { status: 400 }
      );
    }

    // Save pending user and generate verification token
    const token = await savePendingUser(email, phone, password);

    // Send verification email
    const emailResult = await sendVerificationEmail(email, token);
    
    if (!emailResult.success) {
      return NextResponse.json(
        { message: 'Failed to send verification email. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: 'Registration initiated! Please check your email and click the verification link to complete your account setup.',
      emailSent: true
    });

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { message: 'Registration failed. Please try again.' },
      { status: 500 }
    );
  }
}
