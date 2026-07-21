'use client';

import { Coins } from 'lucide-react';
import TokenCard from '@/components/dashboard/TokenCard';
import { useTokenStore } from '@/lib/store/tokenStore';

export default function TokensPage() {
  const { tokens } = useTokenStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">My Tokens</h2>
          <p className="text-sm text-white/40">Manage your deployed tokens</p>
        </div>
        <span className="text-sm text-white/30">{tokens.length} tokens</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {tokens.map((token, i) => (
          <TokenCard key={token.id} token={token} index={i} />
        ))}
      </div>

      {tokens.length === 0 && (
        <div className="text-center py-20 text-white/30">
          <Coins size={56} className="mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium">No tokens created yet</p>
          <p className="text-sm mt-1">Deploy your first token to see it here</p>
        </div>
      )}
    </div>
  );
}
