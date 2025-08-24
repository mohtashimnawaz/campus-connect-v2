import { NextResponse } from 'next/server';

let vendors: any[] = [];

export async function POST(request: Request) {
  const { vendorName, email, phone, password } = await request.json();
  vendors.push({ vendorName, email, phone, password });
  return NextResponse.json({ success: true, message: 'Vendor registered', vendor: { vendorName, email, phone } });
}
