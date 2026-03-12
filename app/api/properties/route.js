import { NextResponse } from 'next/server';
import { getProperties, createProperty } from '@/lib/properties';

export async function GET() {
  const properties = await getProperties();
  return NextResponse.json(properties);
}

export async function POST(request) {
  const data = await request.json();
  if (!data.address) {
    return NextResponse.json({ error: 'Address is required' }, { status: 400 });
  }
  const property = await createProperty(data);
  return NextResponse.json(property, { status: 201 });
}
