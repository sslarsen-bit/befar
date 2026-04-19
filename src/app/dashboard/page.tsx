import { ContractorOverview } from '@/components/dashboard/contractor-overview';
import {
  DEMO_CONTRACTOR_USER,
  DEMO_INSPECTIONS,
  DEMO_QUOTES,
} from '@/lib/mock-data';

export default function DashboardPage() {
  return (
    <ContractorOverview
      profile={DEMO_CONTRACTOR_USER}
      inspections={DEMO_INSPECTIONS}
      quotes={DEMO_QUOTES}
    />
  );
}
