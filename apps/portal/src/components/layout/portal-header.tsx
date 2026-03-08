import { Bell, Menu } from 'lucide-react';

export function PortalHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border-light bg-white px-6">
      <button className="rounded-md p-2 text-neutral-600 hover:bg-neutral-100 lg:hidden" aria-label="Toggle menu">
        <Menu className="h-5 w-5" />
      </button>

      <div className="hidden lg:block">
        <h2 className="text-sm font-medium text-neutral-500">Welcome back</h2>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative rounded-full p-2 text-neutral-500 hover:bg-neutral-100" aria-label="Notifications">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-sm font-medium text-primary-700">
          JD
        </div>
      </div>
    </header>
  );
}
