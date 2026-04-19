import Link from 'next/link';
import { DEMO_MESSAGES, DEMO_INSPECTIONS, getCustomer, DEMO_CONTRACTOR_USER } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';

export default function MessagesPage() {
  // Group messages by inspection
  const grouped = DEMO_MESSAGES.reduce<Record<string, typeof DEMO_MESSAGES>>((acc, msg) => {
    if (!acc[msg.inspection_id]) acc[msg.inspection_id] = [];
    acc[msg.inspection_id].push(msg);
    return acc;
  }, {});

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Meldinger</h1>
      <p className="text-gray-500 text-sm mb-6">
        Kommuniser med kunder direkte i Befar.
      </p>

      <div className="space-y-3">
        {Object.entries(grouped).map(([inspectionId, messages]) => {
          const inspection = DEMO_INSPECTIONS.find((i) => i.id === inspectionId);
          const customer = inspection ? getCustomer(inspection.customer_id) : null;
          const lastMessage = messages[messages.length - 1];
          const unread = messages.filter((m) => !m.is_read && m.sender_id !== DEMO_CONTRACTOR_USER.id).length;

          return (
            <Link
              key={inspectionId}
              href={`/dashboard/messages/${inspectionId}`}
              className="block bg-white rounded-xl border border-gray-200 p-5 hover:border-befar-200 hover:shadow-sm transition"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-sm font-medium">
                    {customer?.full_name.charAt(0) || '?'}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-medium text-gray-900">
                        {customer?.full_name || 'Ukjent'}
                      </h3>
                      {unread > 0 && (
                        <span className="bg-befar-600 text-white text-xs rounded-full px-1.5 py-0.5 font-medium">
                          {unread}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400">{inspection?.title}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400">{formatDate(lastMessage.created_at)}</span>
              </div>
              <p className="text-sm text-gray-600 mt-3 line-clamp-1">{lastMessage.body}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
