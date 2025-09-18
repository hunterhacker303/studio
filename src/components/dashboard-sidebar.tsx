'use client';

import { usePathname } from 'next/navigation';
import { SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from './ui/sidebar';
import { Home, Trash2, BarChart2, Award, ClipboardList, Flag, Cog, Map } from 'lucide-react';
import Link from 'next/link';
import type { UserRole } from '@/lib/types';

const citizenNav = [
  { name: 'Dashboard', href: '/citizen', icon: Home },
  { name: 'Report Waste', href: '/citizen/report', icon: Flag },
  { name: 'Track Pickup', href: '/citizen/tracking', icon: Map },
  { name: 'My Rewards', href: '/citizen/rewards', icon: Award },
];

const workerNav = [
  { name: 'Dashboard', href: '/worker', icon: Home },
  { name: 'My Tasks', href: '/worker/tasks', icon: ClipboardList },
];

const adminNav = [
  { name: 'Dashboard', href: '/admin', icon: Home },
  { name: 'Complaints', href: '/admin/complaints', icon: Trash2 },
  { name: 'Analytics', href: '/admin/analytics', icon: BarChart2 },
  { name: 'Rewards', href: '/admin/rewards', icon: Award },
  { name: 'Settings', href: '/admin/settings', icon: Cog },
];

const getRoleFromPath = (path: string): UserRole | null => {
  if (path.startsWith('/citizen')) return 'citizen';
  if (path.startsWith('/worker')) return 'worker';
  if (path.startsWith('/admin')) return 'admin';
  return null;
};

export function DashboardSidebar() {
  const pathname = usePathname();
  const role = getRoleFromPath(pathname);

  let navItems: { name: string; href: string; icon: React.ElementType }[] = [];
  if (role === 'citizen') navItems = citizenNav;
  else if (role === 'worker') navItems = workerNav;
  else if (role === 'admin') navItems = adminNav;

  const isBaseDashboard = (href: string) => href === `/${role}`;

  return (
    <SidebarContent>
      <SidebarMenu>
        {navItems.map((item) => (
          <SidebarMenuItem key={item.name}>
            <SidebarMenuButton
              asChild
              isActive={isBaseDashboard(item.href) ? pathname === item.href : pathname.startsWith(item.href)}
              tooltip={{ children: item.name }}
            >
              <Link href={item.href}>
                <item.icon />
                <span>{item.name}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarContent>
  );
}
