import { AppLayout } from '@/components/AppLayout';
import { GuestManagement } from './components/GuestManagement';

export default function GuestsPage() {
  return (
    <AppLayout title="Guest Management">
        <div className="p-4 sm:p-6">
            <GuestManagement />
        </div>
    </AppLayout>
  );
}
