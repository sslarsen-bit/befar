'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import type {
  Inspection,
  Room,
  InspectionPhoto,
  InspectionAnswer,
  QuestionTemplate,
  Quote,
} from '@/types/database';
import { StatusBadge } from '@/components/ui/status-badge';
import { QuoteBuilder } from '@/components/dashboard/quote-builder';
import { formatJobType, formatCurrency, formatArea, formatDate } from '@/lib/utils';
import { quoteStore } from '@/lib/quote-store';

interface Props {
  inspection: Inspection;
  customer: { full_name: string; phone: string | null; email: string | null } | null;
  rooms: Room[];
  photos: InspectionPhoto[];
  answers: InspectionAnswer[];
  questions: QuestionTemplate[];
  quotes: Quote[];
}

type Tab = 'summary' | 'photos' | 'rooms' | 'answers' | 'quotes';

export function InspectionDetail({
  inspection,
  customer,
  rooms,
  photos,
  answers,
  questions,
  quotes,
}: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('summary');
  const [showQuoteBuilder, setShowQuoteBuilder] = useState(false);

  // Use the live quote store so newly created quotes appear immediately
  const allQuotes = useSyncExternalStore(
    quoteStore.subscribe,
    quoteStore.getSnapshot,
    quoteStore.getSnapshot
  );
  const liveQuotes = allQuotes.filter((q) => q.inspection_id === inspection.id);

  const tabs: { id: Tab; label: string; count?: number }[] = [
    { id: 'summary', label: 'AI-sammendrag' },
    { id: 'photos', label: 'Bilder', count: photos.length },
    { id: 'rooms', label: 'Rom', count: rooms.length },
    { id: 'answers', label: 'Svar', count: answers.length },
    { id: 'quotes', label: 'Tilbud', count: liveQuotes.length },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <Link
          href="/dashboard/inspections"
          className="text-sm text-gray-500 hover:text-gray-700 mb-3 inline-block"
        >
          &larr; Tilbake til befaringer
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">{inspection.title}</h1>
              <StatusBadge status={inspection.status} />
            </div>
            <p className="text-gray-500 mt-1">
              {formatJobType(inspection.job_type)}
              {inspection.address_street && ` · ${inspection.address_street}`}
              {inspection.address_zip && `, ${inspection.address_zip}`}
              {inspection.address_city && ` ${inspection.address_city}`}
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href={`/dashboard/messages/${inspection.id}`}
              className="border border-gray-300 text-gray-700 rounded-lg py-2.5 px-5 text-sm font-medium hover:border-gray-400 transition"
            >
              Send melding
            </Link>
            {(inspection.status === 'analyzed' || inspection.status === 'submitted') && (
              <button
                onClick={() => setShowQuoteBuilder(true)}
                className="bg-befar-600 text-white rounded-lg py-2.5 px-5 text-sm font-medium hover:bg-befar-700 transition"
              >
                Lag tilbud
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quick info cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <InfoCard label="Kunde" value={customer?.full_name ?? 'Ukjent'} />
        <InfoCard
          label="AI-estimat"
          value={
            inspection.ai_price_estimate_low && inspection.ai_price_estimate_high
              ? `${formatCurrency(inspection.ai_price_estimate_low)} – ${formatCurrency(inspection.ai_price_estimate_high)}`
              : 'Ikke tilgjengelig'
          }
        />
        <InfoCard
          label="Fysisk befaring?"
          value={
            inspection.ai_needs_physical_inspection === null
              ? '–'
              : inspection.ai_needs_physical_inspection
              ? 'Anbefales'
              : 'Ikke nødvendig'
          }
        />
        <InfoCard label="Mottatt" value={formatDate(inspection.created_at)} />
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <div className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 text-sm font-medium border-b-2 transition ${
                activeTab === tab.id
                  ? 'border-befar-600 text-befar-700'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
              {tab.count !== undefined && tab.count > 0 && (
                <span className="ml-1.5 text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      {activeTab === 'summary' && (
        <SummaryTab inspection={inspection} customer={customer} />
      )}
      {activeTab === 'photos' && <PhotosTab photos={photos} />}
      {activeTab === 'rooms' && <RoomsTab rooms={rooms} />}
      {activeTab === 'answers' && <AnswersTab answers={answers} questions={questions} />}
      {activeTab === 'quotes' && <QuotesTab quotes={liveQuotes} />}

      {/* Quote builder modal */}
      {showQuoteBuilder && (
        <QuoteBuilder
          inspection={inspection}
          onClose={() => setShowQuoteBuilder(false)}
        />
      )}
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className="text-sm font-medium text-gray-900">{value}</p>
    </div>
  );
}

function SummaryTab({
  inspection,
  customer,
}: {
  inspection: Inspection;
  customer: { full_name: string; phone: string | null; email: string | null } | null;
}) {
  return (
    <div className="space-y-6">
      {/* AI Summary */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-3">AI-analyse</h3>
        {inspection.ai_summary ? (
          <div className="prose prose-sm text-gray-700 whitespace-pre-wrap">
            {inspection.ai_summary}
          </div>
        ) : (
          <p className="text-sm text-gray-400">
            AI-analysen er ikke klar ennå. Den genereres automatisk når kunden har sendt inn befaringen.
          </p>
        )}
      </div>

      {/* Customer description */}
      {inspection.description && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-3">Kundens beskrivelse</h3>
          <p className="text-sm text-gray-700 whitespace-pre-wrap">{inspection.description}</p>
        </div>
      )}

      {/* Customer contact */}
      {customer && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-3">Kontaktinfo</h3>
          <div className="space-y-2 text-sm">
            <p className="text-gray-700">{customer.full_name}</p>
            {customer.email && (
              <p className="text-gray-500">
                <a href={`mailto:${customer.email}`} className="text-befar-600 hover:underline">
                  {customer.email}
                </a>
              </p>
            )}
            {customer.phone && (
              <p className="text-gray-500">
                <a href={`tel:${customer.phone}`} className="text-befar-600 hover:underline">
                  {customer.phone}
                </a>
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function PhotosTab({ photos }: { photos: InspectionPhoto[] }) {
  const [selectedPhoto, setSelectedPhoto] = useState<InspectionPhoto | null>(null);

  if (photos.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
        <p className="text-gray-500">Ingen bilder lastet opp ennå</p>
      </div>
    );
  }

  // Group by category
  const grouped = photos.reduce<Record<string, InspectionPhoto[]>>((acc, photo) => {
    const key = photo.category;
    if (!acc[key]) acc[key] = [];
    acc[key].push(photo);
    return acc;
  }, {});

  const categoryLabels: Record<string, string> = {
    ror_under_vask: 'Rør under vask',
    sikringsskap: 'Sikringsskap',
    sluk: 'Sluk',
    gulv: 'Gulv',
    fliser: 'Fliser',
    vegg: 'Vegg',
    tak: 'Tak',
    vindu: 'Vindu',
    oversikt: 'Oversikt',
    annet: 'Annet',
  };

  return (
    <div className="space-y-6">
      {Object.entries(grouped).map(([category, categoryPhotos]) => (
        <div key={category}>
          <h3 className="font-medium text-gray-900 mb-3">
            {categoryLabels[category] || category}
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {categoryPhotos.map((photo) => (
              <button
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 border border-gray-200 hover:border-befar-300 transition group"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.url}
                  alt={photo.caption || categoryLabels[photo.category]}
                  className="w-full h-full object-cover"
                />
                {photo.ai_findings && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-3 py-2">
                    <p className="text-xs text-white font-medium">AI-funn tilgjengelig</p>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* Photo detail modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-8"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">
                  {categoryLabels[selectedPhoto.category] || selectedPhoto.category}
                </h3>
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.caption || ''}
                className="w-full rounded-lg"
              />
              {selectedPhoto.caption && (
                <p className="text-sm text-gray-600 mt-3">{selectedPhoto.caption}</p>
              )}
              {selectedPhoto.ai_description && (
                <div className="mt-4 bg-indigo-50 rounded-lg p-4">
                  <p className="text-xs font-medium text-indigo-700 mb-1">AI-beskrivelse</p>
                  <p className="text-sm text-indigo-900">{selectedPhoto.ai_description}</p>
                </div>
              )}
              {selectedPhoto.ai_findings && (
                <div className="mt-3 bg-amber-50 rounded-lg p-4">
                  <p className="text-xs font-medium text-amber-700 mb-2">AI-funn</p>
                  <pre className="text-sm text-amber-900 whitespace-pre-wrap">
                    {JSON.stringify(selectedPhoto.ai_findings, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function RoomsTab({ rooms }: { rooms: Room[] }) {
  if (rooms.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
        <p className="text-gray-500">Ingen rom scannet ennå</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      {rooms.map((room) => (
        <div key={room.id} className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-medium text-gray-900 mb-3">{room.name}</h3>
          <div className="space-y-2 text-sm">
            {room.area_sqm && (
              <div className="flex justify-between">
                <span className="text-gray-500">Areal</span>
                <span className="text-gray-900 font-medium">{formatArea(room.area_sqm)}</span>
              </div>
            )}
            {room.width_cm && room.length_cm && (
              <div className="flex justify-between">
                <span className="text-gray-500">Mål</span>
                <span className="text-gray-900">
                  {(room.width_cm / 100).toFixed(1)} × {(room.length_cm / 100).toFixed(1)} m
                </span>
              </div>
            )}
            {room.height_cm && (
              <div className="flex justify-between">
                <span className="text-gray-500">Takhøyde</span>
                <span className="text-gray-900">{(room.height_cm / 100).toFixed(1)} m</span>
              </div>
            )}
          </div>
          {room.floor_plan_url && (
            <a
              href={room.floor_plan_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-sm text-befar-600 hover:underline"
            >
              Se plantegning &rarr;
            </a>
          )}
          {room.notes && (
            <p className="text-sm text-gray-500 mt-3 pt-3 border-t border-gray-100">
              {room.notes}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

function AnswersTab({
  answers,
  questions,
}: {
  answers: InspectionAnswer[];
  questions: QuestionTemplate[];
}) {
  if (answers.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
        <p className="text-gray-500">Ingen svar registrert ennå</p>
      </div>
    );
  }

  // Map answers to questions
  const answerMap = new Map(answers.map((a) => [a.question_id, a]));

  return (
    <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
      {questions.map((question) => {
        const answer = answerMap.get(question.id);
        return (
          <div key={question.id} className="px-5 py-4">
            <p className="text-sm font-medium text-gray-900">{question.question_text}</p>
            <p className="text-sm text-gray-600 mt-1">
              {answer?.answer_value || (
                <span className="text-gray-400 italic">Ikke besvart</span>
              )}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function QuotesTab({ quotes }: { quotes: Quote[] }) {
  if (quotes.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
        <p className="text-gray-500">Ingen tilbud sendt ennå</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {quotes.map((quote) => (
        <div key={quote.id} className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-medium text-gray-900">{quote.title}</h3>
                <StatusBadge status={quote.status} />
              </div>
              {quote.description && (
                <p className="text-sm text-gray-500 mt-1">{quote.description}</p>
              )}
            </div>
            <p className="text-lg font-bold text-gray-900">
              {formatCurrency(quote.total_amount)}
            </p>
          </div>
          {quote.line_items && quote.line_items.length > 0 && (
            <div className="mt-4 border-t border-gray-100 pt-3 space-y-2">
              {quote.line_items.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-gray-600">{item.description}</span>
                  <span className="text-gray-900">{formatCurrency(item.amount)}</span>
                </div>
              ))}
            </div>
          )}
          <div className="mt-3 flex items-center gap-4 text-xs text-gray-400">
            {quote.sent_at && <span>Sendt: {formatDate(quote.sent_at)}</span>}
            {quote.viewed_at && <span>Sett: {formatDate(quote.viewed_at)}</span>}
            {quote.valid_until && <span>Gyldig til: {quote.valid_until}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}
