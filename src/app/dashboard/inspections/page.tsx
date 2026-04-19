import { InspectionList } from '@/components/dashboard/inspection-list';
import { DEMO_INSPECTIONS } from '@/lib/mock-data';

export default function InspectionsPage() {
  return <InspectionList inspections={DEMO_INSPECTIONS} />;
}
