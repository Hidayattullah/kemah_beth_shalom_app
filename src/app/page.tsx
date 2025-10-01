'use client';
import {
  LayoutDashboard,
  ClipboardCheck,
  BookText,
  User,
} from 'lucide-react';
import Link from 'next/link';

import { AppLayout } from '@/components/AppLayout';
import { Card, CardContent } from '@/components/ui/card';

const navItems = [
    { href: '/', icon: LayoutDashboard, label: 'Home' },
    { href: '/attendance', icon: ClipboardCheck, label: 'Absen' },
    { href: '/sop', icon: BookText, label: 'SOP' },
    { href: '/profile', icon: User, label: 'Profile' },
];

export default function DashboardPage() {
  return (
    <AppLayout title="Dashboard">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {navItems.map((item) => (
                <Link href={item.href} key={item.href}>
                    <Card className="hover:bg-card/80 transition-colors">
                        <CardContent className="flex flex-col items-center justify-center p-6 gap-2">
                             <item.icon className="w-10 h-10 text-primary" />
                            <span className="text-center font-semibold text-sm">{item.label}</span>
                        </CardContent>
                    </Card>
                </Link>
            ))}
        </div>
    </AppLayout>
  );
}
