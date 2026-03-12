import { NextResponse } from 'next/server';
import { getProperty, updateProperty, deleteProperty } from '@/lib/properties';

export async function GET(request, { params }) {
  const property = await getProperty(params.id);
  if (!property) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(property);
}

export async function PUT(request, { params }) {
  const data = await request.json();
  if (!data.address) {
    return NextResponse.json({ error: 'Address is required' }, { status: 400 });
  }
  const property = await updateProperty(params.id, data);
  return NextResponse.json(property);
}

export async function DELETE(request, { params }) {
  const property = await getProperty(params.id);
  if (!property) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  await deleteProperty(params.id);
  return NextResponse.json({ ok: true });
}
