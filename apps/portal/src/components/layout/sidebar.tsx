import Link from 'next/link';
import { Home, Calendar, FileText, MessageSquare, CreditCard, User, LogOut, Menu } from 'lucide-react';

import { portalNavigation } from '@fmh/config';

const iconMap: Record<string, React.ElementType> = {
  '/dashboard': Home,
  '/appointments': Calendar,
  '/records': FileText,
  '/messages': MessageSquare,
  '/billing': CreditCard,
  '/profile': User,
};

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-border-light bg-white lg:block">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 border-b border-border-light px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500 text-sm font-bold text-white">
            F
          </div>
          <span className="text-sm font-bold text-neutral-900">Patient Portal</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Portal navigation">
          {portalNavigation.map((item) => {
            const Icon = iconMap[item.href] || Home;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-700"
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="border-t border-border-light p-3">
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-600 transition-colors hover:bg-red-50 hover:text-red-600">
            <LogOut className="h-5 w-5" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
