'use client';

import Link from 'next/link';
import type { Profile, Inspection, Quote } from '@/types/database';
import { StatusBadge } from '@/components/ui/status-badge';
import { formatDate, formatJobType } from '@/lib/utils';

interface Props {
  profile: Profile;
  inspections: Inspection[];
  quotes: Quote[];
}

export function ContractorOverview({ profile, inspections, quotes }: Props) {
  const newCount = inspections.filter((i) => i.status === 'analyzed').length;
  const quotedCount = quotes.filter((q) => q.status === 'sent' || q.status === 'viewed').length;
  const acceptedCount = quotes.filter((q) => q.status === 'accepted').length;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">
        Hei, {profile.full_name.split(' ')[0]}
      </h1>
      <p className="text-gray-500 text-sm mb-8">
        Her er oversikten din for i dag.
      </p>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <StatCard label="Nye befaringer" value={newCount} color="blue" />
        <StatCard label="Ventende tilbud" value={quotedCount} color="amber" />
        <StatCard label="Aksepterte jobber" value={acceptedCount} color="green" />
      </div>

      {/* Recent inspections */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Siste befaringer</h2>
          <Link
            href="/dashboard/inspections"
            className="text-sm text-befar-600 hover:text-befar-700"
          >
            Se alle
          </Link>
        </div>

        {inspections.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
            <p className="text-gray-500 mb-1">Ingen befaringer ennå</p>
            <p className="text-sm text-gray-400">
              Når en kunde sender inn en digital befaring, dukker den opp her.
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">Prosjekt</th>
                  <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">Type</th>
                  <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">Estimat</th>
                  <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">Status</th>
                  <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">Dato</th>
                </tr>
              </thead>
              <tbody>
                {inspections.map((inspection) => (
                  <tr key={inspection.id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                    <td className="px-4 py-3">
                      <Link
                        href={`/dashboard/inspections/${inspection.id}`}
                        className="text-sm font-medium text-gray-900 hover:text-befar-600"
                      >
                        {inspection.title}
                      </Link>
                      {inspection.address_city && (
                        <p className="text-xs text-gray-400">{inspection.address_city}</p>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {formatJobType(inspection.job_type)}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {inspection.ai_price_estimate_low && inspection.ai_price_estimate_high
                        ? `${(inspection.ai_price_estimate_low / 1000).toFixed(0)}k–${(inspection.ai_price_estimate_high / 1000).toFixed(0)}k`
                        : '–'}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={inspection.status} />
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-400">
                      {formatDate(inspection.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recent quotes */}
      {quotes.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Siste tilbud</h2>
            <Link
              href="/dashboard/quotes"
              className="text-sm text-befar-600 hover:text-befar-700"
            >
              Se alle
            </Link>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">Tilbud</th>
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
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {quote.total_amount.toLocaleString('nb-NO')} kr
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
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-700',
    amber: 'bg-amber-50 text-amber-700',
    green: 'bg-green-50 text-green-700',
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className={`text-2xl font-bold ${colorMap[color] || 'text-gray-900'} bg-transparent`}>
        {value}
      </p>
    </div>
  );
}
