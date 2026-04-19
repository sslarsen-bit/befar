'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Inspection, InspectionStatus } from '@/types/database';
import { StatusBadge } from '@/components/ui/status-badge';
import { formatDate, formatJobType } from '@/lib/utils';

interface Props {
  inspections: Inspection[];
}

const filterOptions: { label: string; value: InspectionStatus | 'all' }[] = [
  { label: 'Alle', value: 'all' },
  { label: 'Nye', value: 'analyzed' },
  { label: 'Tilbud sendt', value: 'quoted' },
  { label: 'Akseptert', value: 'accepted' },
  { label: 'Avslått', value: 'declined' },
];

export function InspectionList({ inspections }: Props) {
  const [filter, setFilter] = useState<InspectionStatus | 'all'>('all');

  const filtered = filter === 'all'
    ? inspections
    : inspections.filter((i) => i.status === filter);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Befaringer</h1>
      <p className="text-gray-500 text-sm mb-6">
        Digitale befaringer fra kunder. Trykk for å se detaljer og sende tilbud.
      </p>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {filterOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setFilter(opt.value)}
            className={`px-3 py-1.5 rounded-lg text-sm transition ${
              filter === opt.value
                ? 'bg-befar-600 text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300'
            }`}
          >
            {opt.label}
            {opt.value !== 'all' && (
              <span className="ml-1.5 opacity-70">
                {inspections.filter((i) => i.status === opt.value).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
          <p className="text-gray-500">Ingen befaringer å vise</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((inspection) => (
            <Link
              key={inspection.id}
              href={`/dashboard/inspections/${inspection.id}`}
              className="block bg-white rounded-xl border border-gray-200 p-5 hover:border-befar-200 hover:shadow-sm transition"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-medium text-gray-900">{inspection.title}</h3>
                    <StatusBadge status={inspection.status} />
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {formatJobType(inspection.job_type)}
                    {inspection.address_street && ` · ${inspection.address_street}`}
                    {inspection.address_city && `, ${inspection.address_city}`}
                  </p>
                  {inspection.ai_summary && (
                    <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                      {inspection.ai_summary}
                    </p>
                  )}
                </div>
                <div className="text-right ml-4 shrink-0">
                  {inspection.ai_price_estimate_low && inspection.ai_price_estimate_high ? (
                    <p className="text-sm font-medium text-gray-900">
                      {(inspection.ai_price_estimate_low / 1000).toFixed(0)}k–
                      {(inspection.ai_price_estimate_high / 1000).toFixed(0)}k kr
                    </p>
                  ) : null}
                  <p className="text-xs text-gray-400 mt-1">{formatDate(inspection.created_at)}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
