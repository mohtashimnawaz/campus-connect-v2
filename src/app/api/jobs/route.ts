import { NextResponse } from 'next/server';

let jobs: any[] = [];

export async function POST(request: Request) {
  const { title, description, pay, vendor } = await request.json();
  jobs.push({ id: jobs.length + 1, title, description, pay, vendor });
  return NextResponse.json({ success: true, message: 'Job posted', job: { title, description, pay, vendor } });
}

export async function GET() {
  return NextResponse.json({ jobs });
}
