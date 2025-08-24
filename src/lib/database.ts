import { getDatabase } from './mongodb';
import { ObjectId } from 'mongodb';
import crypto from 'crypto';

interface PendingUser {
  _id?: ObjectId;
  email: string;
  phone: string;
  password: string;
  token: string;
  expiresAt: Date;
  createdAt: Date;
}

interface VerifiedUser {
  _id?: ObjectId;
  id: string;
  email: string;
  phone: string;
  password: string;
  verifiedAt: Date;
  createdAt: Date;
}

export function generateVerificationToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

export async function savePendingUser(email: string, phone: string, password: string): Promise<string> {
  try {
    const db = await getDatabase();
    const token = generateVerificationToken();
    const now = new Date();
    const expiresAt = new Date(now.getTime() + (24 * 60 * 60 * 1000)); // 24 hours

    const pendingUser: PendingUser = {
      email,
      phone,
      password,
      token,
      expiresAt,
      createdAt: now,
    };

    // Remove any existing pending registration for this email
    await db.collection('pending_users').deleteMany({ email });
    
    // Insert new pending user
    await db.collection('pending_users').insertOne(pendingUser);
    
    console.log(`✅ Pending user saved for email: ${email}`);
    return token;
  } catch (error) {
    console.error('❌ Error saving pending user:', error);
    throw new Error('Failed to save pending user');
  }
}

export async function verifyEmailToken(token: string): Promise<{ success: boolean; user?: PendingUser; error?: string }> {
  try {
    const db = await getDatabase();
    
    const pendingUser = await db.collection('pending_users').findOne({ token }) as PendingUser | null;
    
    if (!pendingUser) {
      return { success: false, error: 'Invalid verification token' };
    }

    // Check if token has expired
    if (new Date() > pendingUser.expiresAt) {
      // Remove expired token
      await db.collection('pending_users').deleteOne({ token });
      return { success: false, error: 'Verification token has expired' };
    }

    return { success: true, user: pendingUser };
  } catch (error) {
    console.error('❌ Error verifying email token:', error);
    return { success: false, error: 'Error verifying token' };
  }
}

export async function createVerifiedUser(pendingUser: PendingUser): Promise<{ success: boolean; userId?: string; error?: string }> {
  try {
    const db = await getDatabase();
    
    // Check if user already exists
    const existingUser = await db.collection('verified_users').findOne({ email: pendingUser.email });
    if (existingUser) {
      return { success: false, error: 'User already exists' };
    }

    const userId = crypto.randomUUID();
    const verifiedUser: VerifiedUser = {
      id: userId,
      email: pendingUser.email,
      phone: pendingUser.phone,
      password: pendingUser.password,
      verifiedAt: new Date(),
      createdAt: pendingUser.createdAt,
    };

    // Create verified user
    await db.collection('verified_users').insertOne(verifiedUser);
    
    // Remove from pending users
    await db.collection('pending_users').deleteOne({ token: pendingUser.token });
    
    console.log(`✅ Verified user created: ${pendingUser.email}`);
    return { success: true, userId };
  } catch (error) {
    console.error('❌ Error creating verified user:', error);
    return { success: false, error: 'Failed to create user account' };
  }
}

export async function findUserByEmail(email: string): Promise<VerifiedUser | null> {
  try {
    const db = await getDatabase();
    const user = await db.collection('verified_users').findOne({ email }) as VerifiedUser | null;
    return user;
  } catch (error) {
    console.error('❌ Error finding user by email:', error);
    return null;
  }
}

export async function findUserByEmailOrPhone(emailOrPhone: string): Promise<VerifiedUser | null> {
  try {
    const db = await getDatabase();
    const user = await db.collection('verified_users').findOne({
      $or: [
        { email: emailOrPhone },
        { phone: emailOrPhone }
      ]
    }) as VerifiedUser | null;
    return user;
  } catch (error) {
    console.error('❌ Error finding user by email or phone:', error);
    return null;
  }
}

// Utility function to clean up expired pending users
export async function cleanupExpiredPendingUsers(): Promise<void> {
  try {
    const db = await getDatabase();
    const now = new Date();
    
    const result = await db.collection('pending_users').deleteMany({
      expiresAt: { $lt: now }
    });
    
    if (result.deletedCount > 0) {
      console.log(`🧹 Cleaned up ${result.deletedCount} expired pending users`);
    }
  } catch (error) {
    console.error('❌ Error cleaning up expired pending users:', error);
  }
}
