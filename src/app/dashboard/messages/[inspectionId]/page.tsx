'use client';

import { useState, useRef, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  DEMO_MESSAGES,
  DEMO_INSPECTIONS,
  DEMO_CONTRACTOR_USER,
  getCustomer,
} from '@/lib/mock-data';
import type { Message } from '@/types/database';
import { formatDate } from '@/lib/utils';

export default function ChatPage() {
  const { inspectionId } = useParams<{ inspectionId: string }>();
  const inspection = DEMO_INSPECTIONS.find((i) => i.id === inspectionId);
  const customer = inspection ? getCustomer(inspection.customer_id) : null;

  // Local state for messages (seeded from mock data, persists in-session)
  const [messages, setMessages] = useState<Message[]>(() =>
    DEMO_MESSAGES.filter((m) => m.inspection_id === inspectionId)
  );
  const [newMessage, setNewMessage] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const body = newMessage.trim();
    if (!body) return;

    const msg: Message = {
      id: `msg-${Date.now()}`,
      inspection_id: inspectionId,
      sender_id: DEMO_CONTRACTOR_USER.id,
      body,
      is_read: true,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, msg]);
    setNewMessage('');

    // Simulate customer auto-reply after 2 seconds
    setTimeout(() => {
      const replies = [
        'Takk for rask respons! Det høres bra ut.',
        'Perfekt, vi snakkes!',
        'Fint, da er vi enige. Ser frem til å komme i gang!',
        'Ok, det passer fint for oss. Bare gi beskjed når du er klar.',
        'Super! Vi er fleksible på tid, bare si ifra.',
      ];
      const autoReply: Message = {
        id: `msg-${Date.now() + 1}`,
        inspection_id: inspectionId,
        sender_id: customer?.id || 'user-customer-1',
        body: replies[Math.floor(Math.random() * replies.length)],
        is_read: false,
        created_at: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, autoReply]);
    }, 2000);
  }

  if (!inspection || !customer) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500">Samtalen ble ikke funnet.</p>
        <Link href="/dashboard/messages" className="text-befar-600 hover:underline text-sm mt-2 inline-block">
          Tilbake til meldinger
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-2rem)] max-h-[calc(100vh-2rem)]">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-gray-200 shrink-0">
        <Link
          href="/dashboard/messages"
          className="text-gray-400 hover:text-gray-600 transition"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </Link>
        <div className="w-10 h-10 rounded-full bg-befar-100 text-befar-700 flex items-center justify-center text-sm font-medium">
          {customer.full_name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-sm font-semibold text-gray-900 truncate">{customer.full_name}</h2>
          <p className="text-xs text-gray-400 truncate">{inspection.title}</p>
        </div>
        <Link
          href={`/dashboard/inspections/${inspectionId}`}
          className="text-xs text-befar-600 hover:underline shrink-0"
        >
          Se befaring
        </Link>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto py-4 space-y-3">
        {messages.length === 0 && (
          <p className="text-center text-gray-400 text-sm py-8">
            Ingen meldinger ennå. Send den første!
          </p>
        )}
        {messages.map((msg) => {
          const isMe = msg.sender_id === DEMO_CONTRACTOR_USER.id;
          return (
            <div
              key={msg.id}
              className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                  isMe
                    ? 'bg-befar-600 text-white rounded-br-md'
                    : 'bg-gray-100 text-gray-900 rounded-bl-md'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{msg.body}</p>
                <p
                  className={`text-[10px] mt-1 ${
                    isMe ? 'text-befar-200' : 'text-gray-400'
                  }`}
                >
                  {formatDate(msg.created_at)}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <form onSubmit={handleSend} className="shrink-0 pt-3 border-t border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Skriv en melding..."
            className="flex-1 border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="bg-befar-600 text-white rounded-xl px-5 py-2.5 text-sm font-medium hover:bg-befar-700 transition disabled:opacity-40"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  );
}
