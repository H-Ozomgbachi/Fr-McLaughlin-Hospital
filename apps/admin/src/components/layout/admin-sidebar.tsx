import Link from 'next/link';
import {
  LayoutDashboard,
  Users,
  Building2,
  UserCog,
  Calendar,
  BarChart3,
  Settings,
  LogOut,
  Shield,
} from 'lucide-react';

import { adminNavigation } from '@fmh/config';

const iconMap: Record<string, React.ElementType> = {
  '/dashboard': LayoutDashboard,
  '/users': Users,
  '/departments': Building2,
  '/staff': UserCog,
  '/appointments': Calendar,
  '/reports': BarChart3,
  '/settings': Settings,
};

export function AdminSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-border-light bg-neutral-900 lg:block">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 border-b border-neutral-800 px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500 text-sm font-bold text-white">
            F
          </div>
          <span className="text-sm font-bold text-white">FMH Admin</span>
          <Shield className="ml-auto h-4 w-4 text-neutral-500" />
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Admin navigation">
          {adminNavigation.map((item) => {
            const Icon = iconMap[item.href] || LayoutDashboard;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="border-t border-neutral-800 p-3">
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-400 transition-colors hover:bg-red-900/30 hover:text-red-400">
            <LogOut className="h-5 w-5" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
