'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle2, Copy, Check, ArrowRight, Activity } from 'lucide-react';
import { Token } from '@/types';
import { useState } from 'react';
import { formatRawAmount, formatShannonsAsCkb, formatSupply, generateGradientFromSymbol } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface SuccessScreenProps {
  token: Token;
  onCreateAnother: () => void;
}

export default function SuccessScreen({ token, onCreateAnother }: SuccessScreenProps) {
  const [copied, setCopied] = useState<'txHash' | 'udtArgs' | null>(null);
  const gradient = generateGradientFromSymbol(token.symbol);

  const handleCopy = (text: string, type: 'txHash' | 'udtArgs') => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="flex flex-col items-center text-center py-6 space-y-6">
      {/* Success animation */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="relative"
      >
        <div className="h-24 w-24 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-2xl shadow-emerald-500/30">
          <CheckCircle2 size={48} className="text-white" />
        </div>
        {/* Confetti dots */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className={cn('absolute h-3 w-3 rounded-full', ['bg-violet-400', 'bg-blue-400', 'bg-pink-400', 'bg-yellow-400', 'bg-emerald-400', 'bg-purple-400', 'bg-cyan-400', 'bg-orange-400'][i])}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{
              x: Math.cos((i * Math.PI * 2) / 8) * 60,
              y: Math.sin((i * Math.PI * 2) / 8) * 60,
              opacity: 0,
              scale: 0,
            }}
            transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
          />
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-2xl font-bold text-white mb-1">Token Deployed!</h2>
        <p className="text-white/50 text-sm">Your xUDT is live in the local {token.network} ledger</p>
      </motion.div>

      {/* Token card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-sm rounded-2xl border border-white/10 bg-white/5 p-5 text-left"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className={cn('flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white font-bold text-lg', gradient)}>
            {token.symbol.slice(0, 2)}
          </div>
          <div>
            <h3 className="font-bold text-white">{token.name}</h3>
            <span className="text-sm text-violet-400 font-mono">{token.symbol}</span>
          </div>
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 text-xs font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Active
          </span>
        </div>

        <div className="space-y-3 text-sm">
          <InfoRow label="Supply" value={formatSupply(token.totalSupply, token.decimals)} />
          <InfoRow label="Raw Supply" value={formatRawAmount(token.totalSupply)} />
          <InfoRow label="Decimals" value={String(token.decimals)} />
          <InfoRow label="Fee" value={`${formatShannonsAsCkb(token.txFee || '0')} CKB`} />
          <div>
            <p className="text-xs text-white/30 mb-1">Tx Hash</p>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-white/60 truncate flex-1">{token.txHash}</span>
              <button onClick={() => handleCopy(token.txHash!, 'txHash')} className="flex-shrink-0 text-white/40 hover:text-white">
                {copied === 'txHash' ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
              </button>
            </div>
          </div>
          {token.udtArgs && (
            <div>
              <p className="text-xs text-white/30 mb-1">UDT Args</p>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-white/60 truncate flex-1">{token.udtArgs}</span>
                <button onClick={() => handleCopy(token.udtArgs!, 'udtArgs')} className="flex-shrink-0 text-white/40 hover:text-white">
                  {copied === 'udtArgs' ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col sm:flex-row gap-3 w-full max-w-sm"
      >
        <Link
          href={`/dashboard/tokens/${token.id}`}
          className="flex items-center justify-center gap-2 flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25"
        >
          View Token
          <ArrowRight size={15} />
        </Link>
        <Link
          href={`/dashboard/tokens/${token.id}?tab=activity`}
          className="flex items-center justify-center gap-2 flex-1 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-colors"
        >
          Activity
          <Activity size={15} />
        </Link>
        <button
          onClick={onCreateAnother}
          className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-colors sm:w-auto"
        >
          Create Another
        </button>
      </motion.div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-white/40">{label}</span>
      <span className="font-medium text-white">{value}</span>
    </div>
  );
}
