import { NextResponse } from 'next/server';
import { findUserByEmailOrPhone } from '@/lib/database';

export async function POST(request: Request) {
  try {
    const { emailOrPhone, password } = await request.json();

    if (!emailOrPhone || !password) {
      return NextResponse.json(
        { success: false, message: 'Email/phone and password are required' },
        { status: 400 }
      );
    }

    // Find user by email or phone
    const user = await findUserByEmailOrPhone(emailOrPhone);
    
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'No account found with this email or phone number' },
        { status: 404 }
      );
    }

    // Check password (in production, you should hash passwords)
    if (user.password !== password) {
      return NextResponse.json(
        { success: false, message: 'Invalid password' },
        { status: 401 }
      );
    }

    // Successful login
    return NextResponse.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
        verifiedAt: user.verifiedAt
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'Login failed. Please try again.' },
      { status: 500 }
    );
  }
}
