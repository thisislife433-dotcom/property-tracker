import { NextResponse } from 'next/server';
import { getOutgoing, updateOutgoing, deleteOutgoing } from '@/lib/outgoings';

export async function GET(request, { params }) {
  const outgoing = await getOutgoing(params.outgoingId);
  if (!outgoing) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(outgoing);
}

export async function PUT(request, { params }) {
  const data = await request.json();
  if (!data.category || !data.amount || !data.frequency) {
    return NextResponse.json({ error: 'Category, amount and frequency are required' }, { status: 400 });
  }
  const outgoing = await updateOutgoing(params.outgoingId, data);
  return NextResponse.json(outgoing);
}

export async function DELETE(request, { params }) {
  const outgoing = await getOutgoing(params.outgoingId);
  if (!outgoing) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  await deleteOutgoing(params.outgoingId);
  return NextResponse.json({ ok: true });
}
