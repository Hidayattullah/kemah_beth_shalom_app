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
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const managementItems = [
  { href: '/guests', icon: Users, label: 'Guests', description: 'Manage visitor information' },
  { href: '/residents', icon: Home, label: 'Residents', description: 'Resident profiles and records' },
  { href: '/sales', icon: TrendingUp, label: 'Sales', description: 'Track sales of goods' },
  { href: '/finance', icon: DollarSign, label: 'Finance', description: 'Income and expense tracking' },
  { href: '/reports', icon: FileText, label: 'Reports', description: 'Generate custom reports' },
];

export default function DashboardPage() {
  return (
    <AppLayout>
        <Card className="rounded-3xl">
            <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {managementItems.map((item) => (
                        <Link href={item.href} key={item.href} className="block hover:shadow-lg transition-shadow rounded-lg">
                            <Card className="h-full flex flex-col hover:bg-card/80 transition-colors">
                                <CardHeader className="flex flex-row items-center gap-4">
                                    <div className="bg-primary/10 p-3 rounded-lg">
                                        <item.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <CardTitle className="text-xl font-headline">{item.label}</CardTitle>
                                        <CardDescription>{item.description}</CardDescription>
                                    </div>
                                </CardHeader>
                            </Card>
                        </Link>
                    ))}
                </div>
            </CardContent>
        </Card>
    </AppLayout>
  );
}
