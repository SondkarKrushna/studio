'use client';

import { usePathname } from 'next/navigation';
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from '@/components/ui/sidebar';
import { Home, LayoutDashboard } from 'lucide-react';
import { UserNav } from './user-nav';
import { Logo } from './icons/logo';
import Link from 'next/link';

export default function SidebarNav() {
  const pathname = usePathname();

  const menuItems = [
    { href: '/home', label: 'Home', icon: Home },
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ];

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
            <Logo className="h-8 w-8 shrink-0 text-primary" />
            <span className="truncate font-headline text-xl font-bold">
                EmotiLearn
            </span>
        </div>
      </SidebarHeader>
      <SidebarGroup className="flex-1">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroup>
      <div className="p-2 md:hidden">
          <UserNav />
      </div>
    </>
  );
}
