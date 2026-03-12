import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProperty } from '@/lib/properties';
import { getOutgoing } from '@/lib/outgoings';
import OutgoingForm from '@/components/OutgoingForm';

export default async function EditOutgoingPage({ params }) {
  const [property, outgoing] = await Promise.all([getProperty(params.id), getOutgoing(params.outgoingId)]);
  if (!property || !outgoing) notFound();

  return (
    <div>
      <Link href={`/properties/${property.id}`} className="text-slate-400 text-sm hover:text-slate-600 mb-1 inline-block">
        ← {property.address}
      </Link>
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Edit Outgoing</h2>
      <OutgoingForm propertyId={property.id} outgoing={outgoing} />
    </div>
  );
}
