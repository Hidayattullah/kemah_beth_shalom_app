'use client';
import Link from 'next/link';
import Image from 'next/image';
import {
  LayoutDashboard,
  ClipboardCheck,
  BookText,
  User,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

type AppLayoutProps = {
  children: ReactNode;
  title?: string;
};

const navItems = [
  { href: '/', icon: LayoutDashboard, label: 'Home' },
  { href: '/attendance', icon: ClipboardCheck, label: 'Absen' },
  { href: '/sop', icon: BookText, label: 'SOP' },
  { href: '/profile', icon: User, label: 'Profile' },
];

export function AppLayout({ children, title = 'Dashboard' }: AppLayoutProps) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col bg-primary">
      <div className="flex flex-1 flex-col">
        {pathname === '/' && (
           <header className="relative flex h-16 shrink-0 items-center justify-between overflow-hidden bg-primary px-4 text-primary-foreground sm:px-6">
             <div className="absolute inset-0 z-0 opacity-10">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="p" width="80" height="80" patternUnits="userSpaceOnUse"><path fill="white" d="M20 20h2v2h-2zM0 40h2v2H0zM40 40h2v2h-2zM20 60h2v2h-2zM0 80h2v2H0zM40 80h2v2h-2zM60 20h2v2h-2zM80 40h2v2h-2zM60 60h2v2h-2z"></path></pattern></defs><rect fill="url(#p)" width="100%" height="100%"></rect></svg>
             </div>
              <div className="relative z-10 flex items-center gap-3">
                  <Image src="https://picsum.photos/seed/user/40/40" alt="User profile" width={40} height={40} className="rounded-full border-2 border-white/50" />
                  <div>
                      <p className="text-sm text-primary-foreground/80">Shalom,</p>
                      <p className="font-semibold">User Name</p>
                  </div>
              </div>
          </header>
        )}


        <main className="flex-1 p-4 sm:p-6">
            {pathname !== '/' && (
              <div className="mb-4">
                  <h1 className="text-3xl font-bold text-primary-foreground">{title}</h1>
                  <p className="text-muted-foreground">Small changes make a big impact on people's lives.</p>
              </div>
            )}
            {children}
        </main>
      </div>


      <nav className="fixed bottom-0 left-0 right-0 z-10 border-t bg-background/95 backdrop-blur-sm">
        <div className="grid h-16 grid-cols-4">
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
