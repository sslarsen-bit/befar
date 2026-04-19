import type { JobType } from '@/types/database';

const jobTypeLabels: Record<JobType, string> = {
  bad: 'Bad',
  kjokken: 'Kjøkken',
  elektrisk: 'Elektrisk',
  maling: 'Maling',
  gulv: 'Gulv',
  tak: 'Tak',
  fasade: 'Fasade',
  tilbygg: 'Tilbygg',
  annet: 'Annet',
};

export function formatJobType(jobType: JobType): string {
  return jobTypeLabels[jobType] || jobType;
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 1) return 'Akkurat nå';
  if (diffMins < 60) return `${diffMins} min siden`;
  if (diffHours < 24) return `${diffHours} t siden`;
  if (diffDays < 7) return `${diffDays} d siden`;

  return date.toLocaleDateString('nb-NO', {
    day: 'numeric',
    month: 'short',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
}

export function formatCurrency(amount: number): string {
  return amount.toLocaleString('nb-NO') + ' kr';
}

export function formatArea(sqm: number): string {
  return sqm.toFixed(1) + ' m²';
}
