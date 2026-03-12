import { NextResponse } from 'next/server';
import { initDb } from '@/lib/db';
import { getOutgoing, updateOutgoing, deleteOutgoing } from '@/lib/outgoings';

export function GET(request, { params }) {
  initDb();
  const outgoing = getOutgoing(params.outgoingId);
  if (!outgoing) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(outgoing);
}

export async function PUT(request, { params }) {
  initDb();
  const data = await request.json();
  if (!data.category || !data.amount || !data.frequency) {
    return NextResponse.json({ error: 'Category, amount and frequency are required' }, { status: 400 });
  }
  const outgoing = updateOutgoing(params.outgoingId, data);
  return NextResponse.json(outgoing);
}

export function DELETE(request, { params }) {
  initDb();
  const outgoing = getOutgoing(params.outgoingId);
  if (!outgoing) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  deleteOutgoing(params.outgoingId);
  return NextResponse.json({ ok: true });
}
