import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { SettingsContent } from '@/components/pages/settings-content';

export default function SettingsPage() {
  return (
    <DashboardShell>
      <SettingsContent />
    </DashboardShell>
  );
}
