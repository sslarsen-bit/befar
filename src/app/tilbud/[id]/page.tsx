'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { DEMO_INSPECTIONS, DEMO_CONTRACTOR_PROFILE } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';
import { quoteStore } from '@/lib/quote-store';

interface Props {
  params: { id: string };
}

export default function PublicQuotePage({ params }: Props) {
  const [accepted, setAccepted] = useState(false);
  const allQuotes = useSyncExternalStore(
    quoteStore.subscribe,
    quoteStore.getSnapshot,
    quoteStore.getSnapshot
  );
  const quote = allQuotes.find((q) => q.id === params.id);
  const inspection = quote ? DEMO_INSPECTIONS.find((i) => i.id === quote.inspection_id) : null;

  if (!quote || !inspection) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Tilbudet ble ikke funnet</h1>
          <p className="text-gray-500">Sjekk at lenken er riktig, eller kontakt håndverkeren.</p>
        </div>
      </div>
    );
  }

  if (accepted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Tilbudet er akseptert!</h1>
          <p className="text-gray-500 mb-6">
            {DEMO_CONTRACTOR_PROFILE.company_name} har fått beskjed og tar kontakt for å avtale oppstart.
          </p>
          <Link
            href="/"
            className="inline-block bg-befar-600 text-white rounded-lg py-2.5 px-6 text-sm font-medium hover:bg-befar-700 transition"
          >
            Gå til Befar
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-xl font-bold text-befar-700">Befar</span>
          <span className="text-xs text-gray-400">Tilbud #{quote.id.slice(-4)}</span>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Contractor info */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-full bg-befar-100 text-befar-700 flex items-center justify-center text-lg font-bold">
            T
          </div>
          <div>
            <h2 className="font-semibold text-gray-900">{DEMO_CONTRACTOR_PROFILE.company_name}</h2>
            <p className="text-sm text-gray-500">Rørlegger · Oslo, Bærum, Asker</p>
          </div>
        </div>

        {/* Quote card */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100">
            <h1 className="text-xl font-bold text-gray-900">{quote.title}</h1>
            {quote.description && (
              <p className="text-sm text-gray-500 mt-2">{quote.description}</p>
            )}
          </div>

          {/* Project reference */}
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
            <p className="text-xs text-gray-500">Gjelder prosjekt</p>
            <p className="text-sm font-medium text-gray-900">{inspection.title}</p>
            <p className="text-xs text-gray-400 mt-0.5">
              {inspection.address_street}, {inspection.address_zip} {inspection.address_city}
            </p>
          </div>

          {/* Line items */}
          <div className="px-6 py-4">
            <div className="space-y-3">
              {quote.line_items.map((item, i) => (
                <div key={i} className="flex justify-between items-start">
                  <span className="text-sm text-gray-700 flex-1">{item.description}</span>
                  <span className="text-sm text-gray-900 font-medium ml-4">
                    {formatCurrency(item.amount)}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
              <span className="text-base font-semibold text-gray-900">Totalsum</span>
              <span className="text-xl font-bold text-gray-900">
                {formatCurrency(quote.total_amount)}
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              Alle priser er inkl. materialer. MVA kommer i tillegg.
            </p>
          </div>

          {/* Validity */}
          <div className="px-6 py-3 bg-gray-50 border-t border-gray-100">
            <p className="text-xs text-gray-500">
              Tilbudet er gyldig til {quote.valid_until}
            </p>
          </div>

          {/* Action */}
          <div className="px-6 py-5 border-t border-gray-200">
            <button
              onClick={() => setAccepted(true)}
              className="w-full bg-green-600 text-white rounded-lg py-3 text-base font-semibold hover:bg-green-700 transition"
            >
              Aksepter tilbudet
            </button>
            <p className="text-xs text-gray-400 text-center mt-3">
              Ved å akseptere bekrefter du at du ønsker å benytte deg av tilbudet. Håndverkeren tar kontakt for å avtale tidspunkt.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
