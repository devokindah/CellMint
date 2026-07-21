'use client';

import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useTokenStore } from '@/lib/store/tokenStore';
import { formatAddress, formatDate, generateGradientFromSymbol, formatSupply } from '@/lib/utils';
import { cn } from '@/lib/utils';
import {
  ArrowLeft,
  ExternalLink,
  Copy,
  Check,
  Coins,
  Calendar,
  Hash,
  User,
  Settings2,
} from 'lucide-react';
import { useState } from 'react';

export default function TokenDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') || 'overview';
  const { getToken } = useTokenStore();
  const [copied, setCopied] = useState<string | null>(null);

  const token = getToken(params.id as string);

  if (!token) {
    return (
      <div className="text-center py-20 text-white/30">
        <Coins size={56} className="mx-auto mb-4 opacity-50" />
        <p className="text-lg font-medium">Token not found</p>
        <Link href="/dashboard/tokens" className="text-sm text-violet-400 hover:text-violet-300 mt-2 inline-block">
          Back to tokens
        </Link>
      </div>
    );
  }

  const gradient = generateGradientFromSymbol(token.symbol);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const statusColors = {
    active: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    pending: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    failed: 'bg-red-500/10 text-red-400 border border-red-500/20',
  };

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/tokens"
        className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
      >
        <ArrowLeft size={16} />
        Back to tokens
      </Link>

      {/* Token header */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="flex items-start gap-4">
          {token.logoUrl ? (
            <img src={token.logoUrl} alt={token.name} className="h-16 w-16 rounded-2xl object-cover shadow-lg" />
          ) : (
            <div className={cn('flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br text-white text-xl font-bold shadow-lg', gradient)}>
              {token.symbol.slice(0, 2)}
            </div>
          )}
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-white">{token.name}</h1>
              <span className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize', statusColors[token.status])}>
                <span className={cn('h-1.5 w-1.5 rounded-full', token.status === 'active' ? 'bg-emerald-400' : token.status === 'pending' ? 'bg-amber-400' : 'bg-red-400')} />
                {token.status}
              </span>
            </div>
            <span className="text-violet-400 font-mono font-semibold">{token.symbol}</span>
            {token.description && (
              <p className="text-sm text-white/50 mt-2 max-w-xl">{token.description}</p>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-white/10">
        {(['overview', 'manage'] as const).map((t) => (
          <Link
            key={t}
            href={`/dashboard/tokens/${token.id}?tab=${t}`}
            className={cn(
              'px-4 py-2.5 text-sm font-medium capitalize transition-colors border-b-2 -mb-px',
              tab === t
                ? 'text-white border-violet-500'
                : 'text-white/40 border-transparent hover:text-white/70'
            )}
          >
            {t === 'manage' ? 'Manage' : 'Overview'}
          </Link>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InfoCard label="Total Supply" value={formatSupply(token.totalSupply, token.decimals)} icon={Coins} />
          <InfoCard label="Decimals" value={String(token.decimals)} icon={Hash} />
          <InfoCard
            label="Owner"
            value={formatAddress(token.ownerAddress, 10)}
            icon={User}
            mono
            copyable
            copyValue={token.ownerAddress}
            copyId="owner"
            copied={copied}
            onCopy={handleCopy}
          />
          <InfoCard label="Created" value={formatDate(token.createdAt)} icon={Calendar} />
          {token.txHash && (
            <InfoCard
              label="Tx Hash"
              value={formatAddress(token.txHash, 12)}
              icon={Hash}
              mono
              copyable
              copyValue={token.txHash}
              copyId="txHash"
              copied={copied}
              onCopy={handleCopy}
            />
          )}
          {token.udtArgs && (
            <InfoCard
              label="UDT Args"
              value={formatAddress(token.udtArgs, 12)}
              icon={Hash}
              mono
              copyable
              copyValue={token.udtArgs}
              copyId="udtArgs"
              copied={copied}
              onCopy={handleCopy}
            />
          )}

          {token.txHash && (
            <div className="md:col-span-2">
              <a
                href={`https://testnet.explorer.nervos.org/transaction/${token.txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition-colors"
              >
                <ExternalLink size={14} />
                View on CKB Explorer
              </a>
            </div>
          )}
        </div>
      )}

      {tab === 'manage' && (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-6">
          <div className="flex items-center gap-3">
            <Settings2 size={20} className="text-violet-400" />
            <h2 className="text-lg font-semibold text-white">Token Management</h2>
          </div>
          <p className="text-sm text-white/50">
            Token management features (mint, transfer, burn) will be available once real CKB SDK integration is implemented.
            Currently using mock data.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {['Mint Tokens', 'Transfer Tokens', 'Airdrop'].map((action) => (
              <button
                key={action}
                disabled
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white/30 cursor-not-allowed"
              >
                {action}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function InfoCard({
  label,
  value,
  icon: Icon,
  mono,
  copyable,
  copyValue,
  copyId,
  copied,
  onCopy,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  mono?: boolean;
  copyable?: boolean;
  copyValue?: string;
  copyId?: string;
  copied?: string | null;
  onCopy?: (text: string, id: string) => void;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
      <div className="flex items-center gap-2 mb-2">
        <Icon size={14} className="text-white/30" />
        <span className="text-xs text-white/30 font-medium uppercase tracking-wider">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className={cn('text-sm font-medium text-white flex-1 truncate', mono && 'font-mono text-xs')}>
          {value}
        </span>
        {copyable && copyValue && copyId && onCopy && (
          <button onClick={() => onCopy(copyValue, copyId)} className="flex-shrink-0 text-white/40 hover:text-white transition-colors">
            {copied === copyId ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
          </button>
        )}
      </div>
    </div>
  );
}
