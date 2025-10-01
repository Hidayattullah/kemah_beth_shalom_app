import { AppLayout } from '@/components/AppLayout';
import { GuestManagement } from './components/GuestManagement';

export default function GuestsPage() {
  return (
    <AppLayout title="Guest Management">
      <GuestManagement />
    </AppLayout>
  );
}
