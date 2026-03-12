import Link from 'next/link';
import { getProperties } from '@/lib/properties';

function fmt(amount) {
  return new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 }).format(amount);
}

export default async function DashboardPage() {
  const properties = await getProperties();
  const totalAnnualCost = properties.reduce((sum, p) => sum + (p.annual_cost ?? 0), 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
        <Link
          href="/properties/new"
          className="bg-slate-800 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-700 transition-colors"
        >
          + Add Property
        </Link>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-sm text-slate-500 mb-1">Total Properties</p>
          <p className="text-3xl font-bold text-slate-900">{properties.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-sm text-slate-500 mb-1">Total Annual Outgoings</p>
          <p className="text-3xl font-bold text-slate-900">{fmt(totalAnnualCost)}</p>
        </div>
      </div>

      {/* Properties table */}
      {properties.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <p className="text-slate-400 mb-4">No properties yet.</p>
          <Link href="/properties/new" className="text-slate-700 underline text-sm">Add your first property</Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-5 py-3 font-medium text-slate-600">Address</th>
                <th className="text-left px-5 py-3 font-medium text-slate-600">Type</th>
                <th className="text-right px-5 py-3 font-medium text-slate-600">Purchase Price</th>
                <th className="text-right px-5 py-3 font-medium text-slate-600">Annual Outgoings</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {properties.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3">
                    <p className="font-medium text-slate-900">{p.address}</p>
                    {p.suburb && <p className="text-slate-400 text-xs">{p.suburb}{p.state ? `, ${p.state}` : ''} {p.postcode}</p>}
                  </td>
                  <td className="px-5 py-3 text-slate-500">{p.property_type ?? '—'}</td>
                  <td className="px-5 py-3 text-right text-slate-700">
                    {p.purchase_price ? fmt(p.purchase_price) : '—'}
                  </td>
                  <td className="px-5 py-3 text-right font-medium text-slate-900">
                    {fmt(p.annual_cost)}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Link href={`/properties/${p.id}`} className="text-slate-500 hover:text-slate-900 text-xs underline">
                      View
                    </Link>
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
