import { NextResponse } from 'next/server';
import { initDb } from '@/lib/db';
import { getOutgoings, createOutgoing } from '@/lib/outgoings';

export function GET(request, { params }) {
  initDb();
  return NextResponse.json(getOutgoings(params.id));
}

export async function POST(request, { params }) {
  initDb();
  const data = await request.json();
  if (!data.category || !data.amount || !data.frequency) {
    return NextResponse.json({ error: 'Category, amount and frequency are required' }, { status: 400 });
  }
  data.property_id = params.id;
  const outgoing = createOutgoing(data);
  return NextResponse.json(outgoing, { status: 201 });
}
