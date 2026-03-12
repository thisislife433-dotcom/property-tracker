import { notFound } from 'next/navigation';
import { getProperty } from '@/lib/properties';
import PropertyForm from '@/components/PropertyForm';

export default async function EditPropertyPage({ params }) {
  const property = await getProperty(params.id);
  if (!property) notFound();

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Edit Property</h2>
      <PropertyForm property={property} />
    </div>
  );
}
