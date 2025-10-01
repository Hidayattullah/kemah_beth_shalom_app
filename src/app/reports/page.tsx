import { AppLayout } from '@/components/AppLayout';
import { ReportGenerator } from './components/ReportGenerator';

export default function ReportsPage() {
  return (
    <AppLayout title="Custom Report Generation">
      <ReportGenerator />
    </AppLayout>
  );
}
