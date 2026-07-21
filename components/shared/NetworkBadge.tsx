'use client';

import { useWalletStore } from '@/lib/store/walletStore';
import { cn } from '@/lib/utils';

export default function NetworkBadge({ className }: { className?: string }) {
  const { network } = useWalletStore();

  const colors = {
    Mainnet: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    Testnet: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    Devnet: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  };

  const dots = {
    Mainnet: 'bg-emerald-400',
    Testnet: 'bg-amber-400',
    Devnet: 'bg-blue-400',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium',
        colors[network],
        className
      )}
    >
      <div className={cn('h-1.5 w-1.5 rounded-full', dots[network])} />
      {network}
    </span>
  );
}
