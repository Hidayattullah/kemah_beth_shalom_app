'use client';
import {
  Users,
  Home,
  DollarSign,
  TrendingUp,
  FileText,
  Building,
} from 'lucide-react';
import Link from 'next/link';

import { AppLayout } from '@/components/AppLayout';
import {
  Card,
  CardContent,
} from '@/components/ui/card';

const managementItems = [
  { href: '/guests', icon: Users, label: 'Guests' },
  { href: '/residents', icon: Home, label: 'Residents' },
  { href: '/sales', icon: TrendingUp, label: 'Sales' },
  { href: '/finance', icon: DollarSign, label: 'Finance' },
  { href: '/reports', icon: FileText, label: 'Reports' },
];

export default function DashboardPage() {
  return (
    <AppLayout>
        <Card className="rounded-3xl">
            <CardContent className="pt-6">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
                    {managementItems.map((item) => (
                        <Link href={item.href} key={item.href} className="block">
                            <Card className="h-full flex flex-col items-center justify-center p-4 hover:bg-card/80 transition-colors text-center">
                                <div className="bg-primary/10 p-3 rounded-lg mb-2">
                                    <item.icon className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-sm font-semibold font-headline">{item.label}</h3>
                            </Card>
                        </Link>
                    ))}
                </div>
            </CardContent>
        </Card>
    </AppLayout>
  );
}
