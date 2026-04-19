'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { StatusBadge } from '@/components/ui/status-badge';
import { formatCurrency, formatDate } from '@/lib/utils';
import { DEMO_INSPECTIONS } from '@/lib/mock-data';
import { quoteStore } from '@/lib/quote-store';

export default function QuotesPage() {
  const allQuotes = useSyncExternalStore(
    quoteStore.subscribe,
    quoteStore.getSnapshot,
    quoteStore.getSnapshot
  );

  const quotes = allQuotes.map((q) => ({
    ...q,
    inspection: DEMO_INSPECTIONS.find((i) => i.id === q.inspection_id),
  }));

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Tilbud</h1>
      <p className="text-gray-500 text-sm mb-6">
        Alle tilbud du har sendt. Følg med på status og oppfølging.
      </p>

      {quotes.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
          <p className="text-gray-400 text-sm">Ingen tilbud ennå. Gå til en befaring for å lage et tilbud.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">Tilbud</th>
                <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">Prosjekt</th>
                <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">Beløp</th>
                <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">Status</th>
                <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">Sendt</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map((quote) => (
                <tr key={quote.id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                  <td className="px-4 py-3">
                    <span className="text-sm font-medium text-gray-900">{quote.title}</span>
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/dashboard/inspections/${quote.inspection_id}`}
                      className="text-sm text-befar-600 hover:underline"
                    >
                      {quote.inspection?.title || '–'}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                    {formatCurrency(quote.total_amount)}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={quote.status} />
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-400">
                    {quote.sent_at ? formatDate(quote.sent_at) : '–'}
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
