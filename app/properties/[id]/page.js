import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProperty } from '@/lib/properties';
import { getOutgoings } from '@/lib/outgoings';
import DeleteButton from '@/components/DeleteButton';

function fmt(amount) {
  return new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 }).format(amount);
}

function fmtExact(amount) {
  return new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 2 }).format(amount);
}

export default async function PropertyPage({ params }) {
  const property = await getProperty(params.id);
  if (!property) notFound();

  const outgoings = await getOutgoings(params.id);

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <Link href="/" className="text-slate-400 text-sm hover:text-slate-600 mb-1 inline-block">← Dashboard</Link>
          <h2 className="text-2xl font-bold text-slate-900">{property.address}</h2>
          {property.suburb && (
            <p className="text-slate-500 text-sm mt-0.5">
              {property.suburb}{property.state ? `, ${property.state}` : ''} {property.postcode}
            </p>
          )}
        </div>
        <div className="flex items-center gap-4">
          <Link
            href={`/properties/${property.id}/edit`}
            className="text-sm text-slate-600 hover:text-slate-900 underline"
          >
            Edit
          </Link>
          <DeleteButton
            endpoint={`/api/properties/${property.id}`}
            redirectTo="/"
            label="Delete Property"
          />
        </div>
      </div>

      {/* Property details */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 mb-1">Type</p>
          <p className="font-medium text-slate-800">{property.property_type ?? '—'}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 mb-1">Purchase Price</p>
          <p className="font-medium text-slate-800">{property.purchase_price ? fmt(property.purchase_price) : '—'}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 mb-1">Purchase Date</p>
          <p className="font-medium text-slate-800">{property.purchase_date ?? '—'}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 mb-1">Annual Outgoings</p>
          <p className="font-medium text-slate-800">{fmt(property.annual_cost)}</p>
        </div>
      </div>

      {property.notes && (
        <div className="bg-white rounded-xl border border-slate-200 p-4 mb-8 text-sm text-slate-600">
          {property.notes}
        </div>
      )}

      {/* Outgoings */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900">Outgoings</h3>
        <Link
          href={`/properties/${property.id}/outgoings/new`}
          className="bg-slate-800 text-white px-3 py-1.5 rounded-md text-sm font-medium hover:bg-slate-700 transition-colors"
        >
          + Add Outgoing
        </Link>
      </div>

      {outgoings.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-400 text-sm">
          No outgoings recorded.
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-5 py-3 font-medium text-slate-600">Category</th>
                <th className="text-left px-5 py-3 font-medium text-slate-600">Description</th>
                <th className="text-right px-5 py-3 font-medium text-slate-600">Amount</th>
                <th className="text-left px-5 py-3 font-medium text-slate-600">Frequency</th>
                <th className="text-left px-5 py-3 font-medium text-slate-600">Due Date</th>
                <th className="text-left px-5 py-3 font-medium text-slate-600">Paid</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {outgoings.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3 font-medium text-slate-800">{o.category}</td>
                  <td className="px-5 py-3 text-slate-500">{o.description ?? '—'}</td>
                  <td className="px-5 py-3 text-right text-slate-800">{fmtExact(o.amount)}</td>
                  <td className="px-5 py-3 text-slate-500">{o.frequency}</td>
                  <td className="px-5 py-3 text-slate-500">{o.due_date ?? '—'}</td>
                  <td className="px-5 py-3">
                    {o.paid_date
                      ? <span className="text-emerald-600 text-xs font-medium">{o.paid_date}</span>
                      : <span className="text-slate-300 text-xs">—</span>
                    }
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={`/properties/${property.id}/outgoings/${o.id}/edit`}
                        className="text-slate-400 hover:text-slate-700 text-xs underline"
                      >
                        Edit
                      </Link>
                      <DeleteButton
                        endpoint={`/api/properties/${property.id}/outgoings/${o.id}`}
                        redirectTo={`/properties/${property.id}`}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
