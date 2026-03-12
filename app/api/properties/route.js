import { NextResponse } from 'next/server';
import { initDb } from '@/lib/db';
import { getProperties, createProperty } from '@/lib/properties';

export function GET() {
  initDb();
  return NextResponse.json(getProperties());
}

export async function POST(request) {
  initDb();
  const data = await request.json();
  if (!data.address) {
    return NextResponse.json({ error: 'Address is required' }, { status: 400 });
  }
  const property = createProperty(data);
  return NextResponse.json(property, { status: 201 });
}
