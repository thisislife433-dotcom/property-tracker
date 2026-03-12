'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function DeleteButton({ endpoint, redirectTo, label = 'Delete' }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);

  async function handleDelete() {
    const res = await fetch(endpoint, { method: 'DELETE' });
    if (res.ok) {
      router.push(redirectTo);
      router.refresh();
    }
  }

  if (confirming) {
    return (
      <span className="inline-flex items-center gap-2">
        <span className="text-sm text-slate-600">Sure?</span>
        <button
          onClick={handleDelete}
          className="text-red-600 text-sm font-medium hover:underline"
        >
          Yes, delete
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="text-slate-500 text-sm hover:underline"
        >
          Cancel
        </button>
      </span>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
    >
      {label}
    </button>
  );
}
