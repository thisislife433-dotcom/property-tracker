import { NextResponse } from 'next/server';
import { initDb } from '@/lib/db';
import { getProperty, updateProperty, deleteProperty } from '@/lib/properties';

export function GET(request, { params }) {
  initDb();
  const property = getProperty(params.id);
  if (!property) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(property);
}

export async function PUT(request, { params }) {
  initDb();
  const data = await request.json();
  if (!data.address) {
    return NextResponse.json({ error: 'Address is required' }, { status: 400 });
  }
  const property = updateProperty(params.id, data);
  return NextResponse.json(property);
}

export function DELETE(request, { params }) {
  initDb();
  const property = getProperty(params.id);
  if (!property) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  deleteProperty(params.id);
  return NextResponse.json({ ok: true });
}
