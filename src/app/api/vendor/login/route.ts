import { NextResponse } from 'next/server';

let vendors: any[] = [];

export async function POST(request: Request) {
  const { emailOrPhone, password } = await request.json();
  const vendor = vendors.find(
    v => (v.email === emailOrPhone || v.phone === emailOrPhone) && v.password === password
  );
  if (vendor) {
    return NextResponse.json({ success: true, message: 'Login successful', vendor: { vendorName: vendor.vendorName, email: vendor.email, phone: vendor.phone } });
  }
  return NextResponse.json({ success: false, message: 'Invalid credentials' });
}
