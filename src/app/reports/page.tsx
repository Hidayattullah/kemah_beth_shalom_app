import { AppLayout } from '@/components/AppLayout';
import { ReportGenerator } from './components/ReportGenerator';

export default function ReportsPage() {
  return (
    <AppLayout title="Custom Report Generation">
        <div className="p-4 sm:p-6">
            <ReportGenerator />
        </div>
    </AppLayout>
  );
}
