import { Bell, Menu, Search } from 'lucide-react';

import { Input } from '@fmh/ui';

export function AdminHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border-light bg-white px-6">
      <div className="flex items-center gap-4">
        <button className="rounded-md p-2 text-neutral-600 hover:bg-neutral-100 lg:hidden" aria-label="Toggle menu">
          <Menu className="h-5 w-5" />
        </button>
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="search"
            placeholder="Search..."
            className="h-9 w-64 rounded-md border border-border-default bg-neutral-50 pl-9 pr-3 text-sm text-neutral-700 placeholder:text-neutral-400 focus:border-primary-300 focus:outline-none focus:ring-1 focus:ring-primary-300"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative rounded-full p-2 text-neutral-500 hover:bg-neutral-100" aria-label="Notifications">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800 text-xs font-medium text-white">
            AD
          </div>
          <div className="hidden text-sm sm:block">
            <p className="font-medium text-neutral-800">Admin</p>
            <p className="text-xs text-neutral-500">Super Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
