'use client';

import { Coins, Activity, TrendingUp, Zap } from 'lucide-react';
import StatsCard from '@/components/dashboard/StatsCard';
import TokenCard from '@/components/dashboard/TokenCard';
import { useTokenStore } from '@/lib/store/tokenStore';
import { useWalletStore } from '@/lib/store/walletStore';
import { formatSupply } from '@/lib/utils';

export default function DashboardPage() {
  const { tokens } = useTokenStore();
  const { network } = useWalletStore();

  const activeTokens = tokens.filter((t) => t.status === 'active').length;
  const totalRawSupply = tokens.reduce((sum, token) => sum + BigInt(token.totalSupply), 0n).toString();

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Tokens"
          value={String(tokens.length)}
          icon={Coins}
          gradient="from-violet-500 to-purple-700"
          index={0}
        />
        <StatsCard
          title="Active Tokens"
          value={String(activeTokens)}
          icon={Activity}
          trend={{ value: `${activeTokens} live`, positive: true }}
          gradient="from-emerald-500 to-teal-600"
          index={1}
        />
        <StatsCard
          title="Total Supply"
          value={formatSupply(totalRawSupply, 0)}
          subtitle="raw xUDT units"
          icon={TrendingUp}
          gradient="from-blue-500 to-cyan-600"
          index={2}
        />
        <StatsCard
          title="Network"
          value={network}
          subtitle="local ledger mode"
          icon={Zap}
          gradient="from-amber-500 to-orange-600"
          index={3}
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Your Tokens</h2>
          <span className="text-sm text-white/40">{tokens.length} total</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {tokens.map((token, i) => (
            <TokenCard key={token.id} token={token} index={i} />
          ))}
        </div>
        {tokens.length === 0 && (
          <div className="text-center py-16 text-white/30">
            <Coins size={48} className="mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">No tokens yet</p>
            <p className="text-sm mt-1">Create your first token to get started</p>
          </div>
        )}
      </div>
    </div>
  );
}
