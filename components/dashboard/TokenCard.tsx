'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ExternalLink, Eye, Settings2 } from 'lucide-react';
import { Token } from '@/types';
import { formatDate, formatAddress, generateGradientFromSymbol } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface TokenCardProps {
  token: Token;
  index?: number;
}

const statusColors = {
  active: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  failed: 'bg-red-500/10 text-red-400 border-red-500/20',
};

export default function TokenCard({ token, index = 0 }: TokenCardProps) {
  const gradient = generateGradientFromSymbol(token.symbol);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className="group rounded-2xl border border-white/10 bg-white/5 p-5 hover:border-white/20 hover:bg-white/8 transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {token.logoUrl ? (
            <img src={token.logoUrl} alt={token.name} className="h-12 w-12 rounded-xl object-cover" />
          ) : (
            <div
              className={cn(
                'flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white font-bold text-lg shadow-lg',
                gradient
              )}
            >
              {token.symbol.slice(0, 2)}
            </div>
          )}
          <div>
            <h3 className="font-semibold text-white">{token.name}</h3>
            <span className="text-sm text-white/50 font-mono">{token.symbol}</span>
          </div>
        </div>
        <span
          className={cn(
            'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize',
            statusColors[token.status]
          )}
        >
          <span className={cn('h-1.5 w-1.5 rounded-full', 
            token.status === 'active' ? 'bg-emerald-400' :
            token.status === 'pending' ? 'bg-amber-400' : 'bg-red-400'
          )} />
          {token.status}
        </span>
      </div>

      {/* Details */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <p className="text-xs text-white/30 mb-1">Total Supply</p>
          <p className="text-sm font-medium text-white">{Number(token.totalSupply).toLocaleString()}</p>
        </div>
        <div>
          <p className="text-xs text-white/30 mb-1">Decimals</p>
          <p className="text-sm font-medium text-white">{token.decimals}</p>
        </div>
        <div className="col-span-2">
          <p className="text-xs text-white/30 mb-1">Created</p>
          <p className="text-sm font-medium text-white">{formatDate(token.createdAt)}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-3 border-t border-white/10">
        <Link
          href={`/dashboard/tokens/${token.id}`}
          className="flex items-center gap-1.5 rounded-xl bg-white/5 border border-white/10 px-3 py-1.5 text-xs font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors flex-1 justify-center"
        >
          <Eye size={13} />
          View
        </Link>
        <Link
          href={`/dashboard/tokens/${token.id}?tab=manage`}
          className="flex items-center gap-1.5 rounded-xl bg-white/5 border border-white/10 px-3 py-1.5 text-xs font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors flex-1 justify-center"
        >
          <Settings2 size={13} />
          Manage
        </Link>
        {token.txHash && (
          <a
            href={`https://testnet.explorer.nervos.org/transaction/${token.txHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-xl bg-white/5 border border-white/10 px-3 py-1.5 text-xs font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors flex-1 justify-center"
          >
            <ExternalLink size={13} />
            Explorer
          </a>
        )}
      </div>
    </motion.div>
  );
}
