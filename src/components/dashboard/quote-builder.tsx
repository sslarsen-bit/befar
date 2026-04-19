'use client';

import { useState } from 'react';
import type { Inspection, Quote, QuoteLineItem } from '@/types/database';
import { formatCurrency } from '@/lib/utils';
import { quoteStore } from '@/lib/quote-store';

interface Props {
  inspection: Inspection;
  onClose: () => void;
}

export function QuoteBuilder({ inspection, onClose }: Props) {
  const [title, setTitle] = useState(`Tilbud – ${inspection.title}`);
  const [description, setDescription] = useState('');
  const [lineItems, setLineItems] = useState<QuoteLineItem[]>([
    { description: '', amount: 0 },
  ]);
  const [validDays, setValidDays] = useState(14);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const total = lineItems.reduce((sum, item) => sum + (item.amount || 0), 0);

  function addLineItem() {
    setLineItems([...lineItems, { description: '', amount: 0 }]);
  }

  function removeLineItem(index: number) {
    setLineItems(lineItems.filter((_, i) => i !== index));
  }

  function updateLineItem(index: number, field: keyof QuoteLineItem, value: string | number) {
    const updated = [...lineItems];
    if (field === 'amount') {
      updated[index] = { ...updated[index], amount: Number(value) || 0 };
    } else {
      updated[index] = { ...updated[index], description: String(value) };
    }
    setLineItems(updated);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    // Filter out empty line items
    const validItems = lineItems.filter((item) => item.description.trim() && item.amount > 0);

    if (validItems.length === 0) {
      setError('Legg til minst én post med beskrivelse og beløp.');
      setSubmitting(false);
      return;
    }

    const validUntil = new Date();
    validUntil.setDate(validUntil.getDate() + validDays);

    const newQuote: Quote = {
      id: `quote-${Date.now()}`,
      inspection_id: inspection.id,
      contractor_id: 'user-contractor-1',
      title,
      description: description || null,
      line_items: validItems,
      total_amount: validItems.reduce((s, i) => s + i.amount, 0),
      status: 'sent',
      valid_until: validUntil.toISOString(),
      public_url: null,
      sent_at: new Date().toISOString(),
      viewed_at: null,
      responded_at: null,
      customer_note: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    quoteStore.addQuote(newQuote);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-8">
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit}>
          {/* Header */}
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Nytt tilbud</h2>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          <div className="px-6 py-5 space-y-5">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tittel
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Beskrivelse (valgfritt)
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent resize-none"
                placeholder="Kort beskrivelse av hva tilbudet inkluderer..."
              />
            </div>

            {/* AI estimate hint */}
            {inspection.ai_price_estimate_low && inspection.ai_price_estimate_high && (
              <div className="bg-indigo-50 rounded-lg p-3">
                <p className="text-xs text-indigo-700">
                  AI-estimat: {formatCurrency(inspection.ai_price_estimate_low)} – {formatCurrency(inspection.ai_price_estimate_high)}.
                  Bruk dette som veiledning.
                </p>
              </div>
            )}

            {/* Line items */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Poster
              </label>
              <div className="space-y-2">
                {lineItems.map((item, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => updateLineItem(index, 'description', e.target.value)}
                      placeholder="F.eks. Riving av eksisterende bad"
                      className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
                    />
                    <input
                      type="number"
                      value={item.amount || ''}
                      onChange={(e) => updateLineItem(index, 'amount', e.target.value)}
                      placeholder="Beløp"
                      className="w-28 border border-gray-300 rounded-lg px-3 py-2 text-sm text-right focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
                    />
                    {lineItems.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeLineItem(index)}
                        className="text-gray-400 hover:text-red-500 px-2"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addLineItem}
                className="mt-2 text-sm text-befar-600 hover:text-befar-700"
              >
                + Legg til post
              </button>
            </div>

            {/* Total */}
            <div className="flex justify-between items-center pt-3 border-t border-gray-200">
              <span className="text-sm font-medium text-gray-700">Totalsum</span>
              <span className="text-lg font-bold text-gray-900">{formatCurrency(total)}</span>
            </div>

            {/* Valid days */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gyldig i (dager)
              </label>
              <select
                value={validDays}
                onChange={(e) => setValidDays(Number(e.target.value))}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
              >
                <option value={7}>7 dager</option>
                <option value={14}>14 dager</option>
                <option value={30}>30 dager</option>
                <option value={60}>60 dager</option>
              </select>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition"
            >
              Avbryt
            </button>
            <button
              type="submit"
              disabled={submitting || total === 0}
              className="bg-befar-600 text-white rounded-lg py-2 px-5 text-sm font-medium hover:bg-befar-700 transition disabled:opacity-50"
            >
              {submitting ? 'Sender...' : 'Send tilbud til kunde'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
