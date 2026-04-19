import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { DEMO_CONTRACTOR_USER, DEMO_CONTRACTOR_PROFILE } from '@/lib/mock-data';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
      profile={DEMO_CONTRACTOR_USER}
      contractorProfile={DEMO_CONTRACTOR_PROFILE}
    >
      {children}
    </DashboardShell>
  );
}
