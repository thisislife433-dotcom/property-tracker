import { NextResponse } from 'next/server';
import { getOutgoings, createOutgoing } from '@/lib/outgoings';

export async function GET(request, { params }) {
  const outgoings = await getOutgoings(params.id);
  return NextResponse.json(outgoings);
}

export async function POST(request, { params }) {
  const data = await request.json();
  if (!data.category || !data.amount || !data.frequency) {
    return NextResponse.json({ error: 'Category, amount and frequency are required' }, { status: 400 });
  }
  data.property_id = params.id;
  const outgoing = await createOutgoing(data);
  return NextResponse.json(outgoing, { status: 201 });
}
