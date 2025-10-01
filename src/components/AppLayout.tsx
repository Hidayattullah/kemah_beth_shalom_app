'use client';
import Link from 'next/link';
import Image from 'next/image';
import {
  BedDouble,
  FileText,
  Landmark,
  LayoutDashboard,
  ShoppingCart,
  Users,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

type AppLayoutProps = {
  children: ReactNode;
  title?: string;
};

const navItems = [
  { href: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/guests', icon: Users, label: 'Guests' },
  { href: '/residents', icon: BedDouble, label: 'Residents' },
  { href: '/sales', icon: ShoppingCart, label: 'Sales' },
  { href: '/finance', icon: Landmark, label: 'Finance' },
  { href: '/reports', icon: FileText, label: 'Reports' },
];

export function AppLayout({ children, title = 'Dashboard' }: AppLayoutProps) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen flex-col">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
        <div className="flex items-center gap-3">
            <Image src="https://picsum.photos/seed/user/40/40" alt="User profile" width={40} height={40} className="rounded-full" />
            <div>
                <p className="text-sm text-muted-foreground">Shalom,</p>
                <p className="font-semibold text-primary">User Name</p>
            </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 sm:p-6 mb-16">
          <div className="mb-4">
              <h1 className="text-3xl font-bold text-primary">{title}</h1>
              <p className="text-muted-foreground">Small changes make a big impact on people's lives.</p>
          </div>
          {children}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-10 border-t bg-background/95 backdrop-blur-sm md:hidden">
        <div className="grid h-16 grid-cols-6">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="flex flex-col items-center justify-center gap-1 text-xs">
              <item.icon className={cn(
                  "h-6 w-6",
                  pathname === item.href ? "text-primary" : "text-muted-foreground"
              )} />
              <span className={cn(
                  pathname === item.href ? "text-primary font-semibold" : "text-muted-foreground"
              )}>{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>

       <div className="hidden md:flex">
          {/* Re-add sidebar for desktop if needed */}
       </div>
    </div>
  );
}
