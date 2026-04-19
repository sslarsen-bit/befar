/**
 * Simple in-memory quote store for demo persistence.
 * Quotes created in the QuoteBuilder are stored here and
 * visible across all pages during the session.
 */

import type { Quote } from '@/types/database';
import { DEMO_QUOTES } from '@/lib/mock-data';

// Module-level state — survives across client navigations
let quotes: Quote[] = [...DEMO_QUOTES];
let listeners: Array<() => void> = [];

export const quoteStore = {
  getQuotes() {
    return quotes;
  },

  getQuotesForInspection(inspectionId: string) {
    return quotes.filter((q) => q.inspection_id === inspectionId);
  },

  addQuote(quote: Quote) {
    quotes = [...quotes, quote];
    listeners.forEach((fn) => fn());
  },

  subscribe(listener: () => void) {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((fn) => fn !== listener);
    };
  },

  getSnapshot() {
    return quotes;
  },
};
