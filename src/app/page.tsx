'use client';
import {
  BedDouble,
  FileText,
  Landmark,
  LayoutDashboard,
  ShoppingCart,
  Users,
} from 'lucide-react';
import Link from 'next/link';

import { AppLayout } from '@/components/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/guests', icon: Users, label: 'Guests' },
  { href: '/residents', icon: BedDouble, label: 'Residents' },
  { href: '/sales', icon: ShoppingCart, label: 'Sales' },
  { href: '/finance', icon: Landmark, label: 'Finance' },
  { href: '/reports', icon: FileText, label: 'Reports' },
];

export default function DashboardPage() {
  return (
    <AppLayout title="Dashboard">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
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
