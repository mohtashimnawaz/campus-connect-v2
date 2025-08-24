import { NextResponse } from 'next/server';

let students: any[] = [];

export async function POST(request: Request) {
  const { emailOrPhone, password } = await request.json();
  // Simple in-memory check (replace with DB in production)
  const student = students.find(
    s => (s.email === emailOrPhone || s.phone === emailOrPhone) && s.password === password
  );
  if (student) {
    return NextResponse.json({ success: true, message: 'Login successful', student: { email: student.email, phone: student.phone } });
  }
  return NextResponse.json({ success: false, message: 'Invalid credentials' });
}
