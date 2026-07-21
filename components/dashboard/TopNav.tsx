'use client';

import { Bell, Search } from 'lucide-react';
import { usePathname } from 'next/navigation';
import WalletButton from '@/components/shared/WalletButton';
import NetworkBadge from '@/components/shared/NetworkBadge';

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/dashboard/create': 'Create Token',
  '/dashboard/tokens': 'My Tokens',
  '/dashboard/docs': 'Documentation',
  '/dashboard/settings': 'Settings',
};

export default function TopNav() {
  const pathname = usePathname();
  const title = pageTitles[pathname] || (pathname.startsWith('/dashboard/tokens/') ? 'Token Details' : 'Dashboard');

  return (
    <header className="flex h-16 items-center justify-between border-b border-white/10 bg-[#0a0815]/80 backdrop-blur-xl px-6 flex-shrink-0">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-white">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        <NetworkBadge className="hidden sm:inline-flex" />
        
        <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/50 hover:bg-white/10 hover:text-white transition-colors relative">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-violet-500 ring-2 ring-[#0a0815]" />
        </button>

        <WalletButton />
      </div>
    </header>
  );
}
