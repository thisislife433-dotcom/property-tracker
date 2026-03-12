import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Property Tracker',
  description: 'Track your real estate properties and outgoings',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex h-screen bg-slate-50 text-slate-800">
        <aside className="w-56 bg-slate-900 text-slate-100 flex flex-col shrink-0">
          <div className="px-6 py-5 border-b border-slate-700">
            <h1 className="text-lg font-semibold tracking-tight">Property Tracker</h1>
          </div>
          <nav className="flex-1 px-3 py-4 space-y-1">
            <Link
              href="/"
              className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/properties/new"
              className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
            >
              Add Property
            </Link>
          </nav>
        </aside>
        <main className="flex-1 overflow-auto p-8">{children}</main>
      </body>
    </html>
  );
}
