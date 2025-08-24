import { NextResponse } from 'next/server';

let students: any[] = [];

export async function POST(request: Request) {
  const { email, phone, password } = await request.json();
  // Simple in-memory store (replace with DB in production)
  students.push({ email, phone, password });
  return NextResponse.json({ success: true, message: 'Student registered', student: { email, phone } });
}
