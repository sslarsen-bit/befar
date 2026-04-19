interface StatusBadgeProps {
  status: string;
}

const statusConfig: Record<string, { label: string; className: string }> = {
  // Inspection statuses
  draft: { label: 'Utkast', className: 'bg-gray-100 text-gray-600' },
  submitted: { label: 'Sendt inn', className: 'bg-blue-50 text-blue-700' },
  analyzed: { label: 'Ny', className: 'bg-indigo-50 text-indigo-700' },
  quoted: { label: 'Tilbud sendt', className: 'bg-amber-50 text-amber-700' },
  accepted: { label: 'Akseptert', className: 'bg-green-50 text-green-700' },
  declined: { label: 'Avslått', className: 'bg-red-50 text-red-600' },
  expired: { label: 'Utløpt', className: 'bg-gray-100 text-gray-500' },
  // Quote statuses
  sent: { label: 'Sendt', className: 'bg-blue-50 text-blue-700' },
  viewed: { label: 'Sett', className: 'bg-amber-50 text-amber-700' },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status] || { label: status, className: 'bg-gray-100 text-gray-600' };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
      {config.label}
    </span>
  );
}
