'use client';

import Link from 'next/link';
import type { Profile, Inspection } from '@/types/database';
import { StatusBadge } from '@/components/ui/status-badge';
import { formatDate, formatJobType } from '@/lib/utils';

interface Props {
  profile: Profile;
  inspections: Inspection[];
}

export function CustomerOverview({ profile, inspections }: Props) {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Mine prosjekter</h1>
          <p className="text-gray-500 text-sm">
            Dine digitale befaringer og tilbud fra håndverkere.
          </p>
        </div>
        <Link
          href="/inspection/new"
          className="bg-befar-600 text-white rounded-lg py-2.5 px-5 text-sm font-medium hover:bg-befar-700 transition"
        >
          Ny befaring
        </Link>
      </div>

      {inspections.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-befar-50 flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-befar-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
          </div>
          <p className="text-gray-900 font-medium mb-1">Ingen prosjekter ennå</p>
          <p className="text-sm text-gray-500 mb-6">
            Start en digital befaring for å få tilbud fra håndverkere – helt gratis.
          </p>
          <Link
            href="/inspection/new"
            className="inline-block bg-befar-600 text-white rounded-lg py-2.5 px-5 text-sm font-medium hover:bg-befar-700 transition"
          >
            Start befaring
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {inspections.map((inspection) => (
            <Link
              key={inspection.id}
              href={`/dashboard/inspections/${inspection.id}`}
              className="block bg-white rounded-xl border border-gray-200 p-5 hover:border-befar-200 hover:shadow-sm transition"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">{inspection.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {formatJobType(inspection.job_type)}
                    {inspection.address_city && ` · ${inspection.address_city}`}
                  </p>
                </div>
                <StatusBadge status={inspection.status} />
              </div>
              {inspection.ai_price_estimate_low && inspection.ai_price_estimate_high && (
                <p className="text-sm text-gray-400 mt-3">
                  Estimert: {inspection.ai_price_estimate_low.toLocaleString('nb-NO')}–
                  {inspection.ai_price_estimate_high.toLocaleString('nb-NO')} kr
                </p>
              )}
              <p className="text-xs text-gray-400 mt-2">{formatDate(inspection.created_at)}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
