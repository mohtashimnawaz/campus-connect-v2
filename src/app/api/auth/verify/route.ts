import { NextResponse } from 'next/server';
import { verifyEmailToken, createVerifiedUser } from '@/lib/database';

export async function POST(request: Request) {
  try {
    const { token } = await request.json();

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Verification token is required' },
        { status: 400 }
      );
    }

    // Verify the token and get pending user data
    const verificationResult = await verifyEmailToken(token);
    
    if (!verificationResult.success || !verificationResult.user) {
      return NextResponse.json(
        { success: false, message: verificationResult.error || 'Invalid or expired token' },
        { status: 400 }
      );
    }

    // Create the verified user account
    const userCreationResult = await createVerifiedUser(verificationResult.user);
    
    if (!userCreationResult.success) {
      return NextResponse.json(
        { success: false, message: userCreationResult.error || 'Failed to create user account' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Email verified successfully! Your account has been created.',
      userId: userCreationResult.userId
    });

  } catch (error) {
    console.error('Email verification error:', error);
    return NextResponse.json(
      { success: false, message: 'Verification failed. Please try again.' },
      { status: 500 }
    );
  }
}
