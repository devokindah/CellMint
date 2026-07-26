'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import {
  Activity,
  ArrowLeft,
  Check,
  Coins,
  Copy,
  Flame,
  Hash,
  PlusCircle,
  Send,
  Wallet,
} from 'lucide-react';

import { useTokenStore } from '@/lib/store/tokenStore';
import { useWalletStore } from '@/lib/store/walletStore';
import {
  cn,
  formatAddress,
  formatDate,
  formatDateTime,
  formatRawAmount,
  formatShannonsAsCkb,
  formatSupply,
  generateGradientFromSymbol,
} from '@/lib/utils';

const statusColors = {
  active: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
  pending: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
  failed: 'bg-red-500/10 text-red-400 border border-red-500/20',
};

export default function TokenDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') || 'overview';
  const { address: connectedAddress } = useWalletStore();
  const {
    getToken,
    getTokenBalance,
    getTokenBalances,
    getTokenTransactions,
    getExplorerHref,
    mintToken,
    transferToken,
    burnToken,
  } = useTokenStore();

  const token = getToken(params.id as string);
  const [copied, setCopied] = useState<string | null>(null);
  const [mintAmount, setMintAmount] = useState('');
  const [mintRecipient, setMintRecipient] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [transferRecipient, setTransferRecipient] = useState('');
  const [burnAmount, setBurnAmount] = useState('');
  const [actionMessage, setActionMessage] = useState<{ kind: 'error' | 'success'; text: string } | null>(null);

  const gradient = generateGradientFromSymbol(token?.symbol || 'C');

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

  const balances = getTokenBalances(token.id);
  const transactions = getTokenTransactions(token.id);

  const connectedBalance = connectedAddress ? getTokenBalance(token.id, connectedAddress) : '0';
  const ownerBalance = getTokenBalance(token.id, token.ownerAddress);
  const canMint = connectedAddress === token.ownerAddress;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const runAction = (callback: () => void, successMessage: string) => {
    try {
      callback();
      setActionMessage({ kind: 'success', text: successMessage });
    } catch (error) {
      setActionMessage({
        kind: 'error',
        text: error instanceof Error ? error.message : 'Transaction failed',
      });
    }
  };

  const holderCount = balances.length;

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/tokens"
        className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
      >
        <ArrowLeft size={16} />
        Back to tokens
      </Link>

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
            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-violet-400 font-mono font-semibold">{token.symbol}</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-white/50">
                {token.standard}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-white/50">
                {token.network} local ledger
              </span>
            </div>
            {token.description && (
              <p className="text-sm text-white/50 mt-2 max-w-xl">{token.description}</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex gap-1 border-b border-white/10">
        {(['overview', 'manage', 'activity'] as const).map((value) => (
          <Link
            key={value}
            href={`/dashboard/tokens/${token.id}?tab=${value}`}
            className={cn(
              'px-4 py-2.5 text-sm font-medium capitalize transition-colors border-b-2 -mb-px',
              tab === value
                ? 'text-white border-violet-500'
                : 'text-white/40 border-transparent hover:text-white/70'
            )}
          >
            {value}
          </Link>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            <MetricCard icon={Coins} label="Circulating Supply" value={formatSupply(token.totalSupply, token.decimals)} />
            <MetricCard icon={Hash} label="Raw Units" value={formatRawAmount(token.totalSupply)} />
            <MetricCard icon={Wallet} label="Holders" value={String(holderCount)} />
            <MetricCard icon={Activity} label="Transactions" value={String(transactions.length)} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-4">
              <h2 className="text-lg font-semibold text-white">xUDT Metadata</h2>
              <InfoRow label="Created" value={formatDate(token.createdAt)} />
              <InfoRow label="Decimals" value={String(token.decimals)} />
              <InfoRow label="Issuance Capacity" value={`${formatShannonsAsCkb(token.issuanceCellCapacity || '0')} CKB`} />
              <InfoRow label="Deploy Fee" value={`${formatShannonsAsCkb(token.txFee || '0')} CKB`} />
              <CopyRow label="Owner Address" value={token.ownerAddress} copied={copied} onCopy={handleCopy} id="owner-address" />
              <CopyRow label="Issuer Lock Args" value={token.issuerLockArgs || '—'} copied={copied} onCopy={handleCopy} id="issuer-lock-args" />
              <CopyRow label="Issuer Lock Hash" value={token.issuerLockHash || '—'} copied={copied} onCopy={handleCopy} id="issuer-lock-hash" />
              <CopyRow label="xUDT Args" value={token.udtArgs || '—'} copied={copied} onCopy={handleCopy} id="udt-args" />
              <CopyRow label="Type Hash" value={token.typeHash || '—'} copied={copied} onCopy={handleCopy} id="type-hash" />
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-4">
              <h2 className="text-lg font-semibold text-white">Balances</h2>
              <InfoRow label="Owner Balance" value={formatSupply(ownerBalance, token.decimals)} />
              <InfoRow label="Minted Total" value={formatSupply(token.totalMinted || token.totalSupply, token.decimals)} />
              <InfoRow label="Burned Total" value={formatSupply(token.totalBurned || '0', token.decimals)} />
              <InfoRow label="Connected Wallet" value={connectedAddress ? formatAddress(connectedAddress, 12) : 'Not connected'} />
              <InfoRow label="Connected Balance" value={formatSupply(connectedBalance, token.decimals)} />
              <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 px-4 py-3 text-sm text-blue-100">
                This token is running in a local simulator. The hashes and balances are deterministic and CKB-shaped, but nothing is broadcast to a live chain.
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="text-lg font-semibold text-white mb-4">Holder Distribution</h2>
            <div className="space-y-3">
              {balances.map((balance) => (
                <div key={`${balance.tokenId}:${balance.address}`} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <div>
                    <p className="font-mono text-xs text-white/70">{balance.address}</p>
                    <p className="text-xs text-white/30">Updated {formatDateTime(balance.updatedAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-white">{formatSupply(balance.amount, token.decimals)}</p>
                    <p className="text-xs text-white/30">{formatRawAmount(balance.amount)} raw</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'manage' && (
        <div className="space-y-4">
          {actionMessage && (
            <div
              className={cn(
                'rounded-xl px-4 py-3 text-sm',
                actionMessage.kind === 'success'
                  ? 'border border-emerald-500/20 bg-emerald-500/10 text-emerald-200'
                  : 'border border-red-500/20 bg-red-500/10 text-red-200'
              )}
            >
              {actionMessage.text}
            </div>
          )}

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            <ActionCard
              title="Mint"
              description={canMint ? 'Issue additional xUDT supply from the owner address.' : 'Only the owner address can mint additional xUDT supply.'}
              icon={PlusCircle}
            >
              <input
                value={mintRecipient}
                onChange={(event) => setMintRecipient(event.target.value)}
                placeholder={`${token.network === 'Mainnet' ? 'ckb' : 'ckt'}1...`}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30"
              />
              <input
                value={mintAmount}
                onChange={(event) => setMintAmount(event.target.value)}
                placeholder="Amount in display units"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30"
              />
              <button
                type="button"
                disabled={!canMint}
                onClick={() =>
                  runAction(() => {
                    if (!connectedAddress) {
                      throw new Error('Connect the local wallet first');
                    }
                    mintToken(token.id, connectedAddress, mintRecipient, mintAmount);
                    setMintAmount('');
                    setMintRecipient('');
                  }, 'Mint transaction recorded in the local ledger')
                }
                className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-3 text-sm font-semibold text-white disabled:opacity-40"
              >
                Mint Tokens
              </button>
            </ActionCard>

            <ActionCard
              title="Transfer"
              description="Move local xUDT balance from the connected wallet to another address."
              icon={Send}
            >
              <input
                value={transferRecipient}
                onChange={(event) => setTransferRecipient(event.target.value)}
                placeholder={`${token.network === 'Mainnet' ? 'ckb' : 'ckt'}1...`}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30"
              />
              <input
                value={transferAmount}
                onChange={(event) => setTransferAmount(event.target.value)}
                placeholder="Amount in display units"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30"
              />
              <button
                type="button"
                disabled={!connectedAddress}
                onClick={() =>
                  runAction(() => {
                    if (!connectedAddress) {
                      throw new Error('Connect the local wallet first');
                    }
                    transferToken(token.id, connectedAddress, transferRecipient, transferAmount);
                    setTransferAmount('');
                    setTransferRecipient('');
                  }, 'Transfer recorded in the local ledger')
                }
                className="rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white disabled:opacity-40"
              >
                Transfer Tokens
              </button>
            </ActionCard>

            <ActionCard
              title="Burn"
              description="Destroy xUDT balance from the connected wallet and reduce circulating supply."
              icon={Flame}
            >
              <input
                value={burnAmount}
                onChange={(event) => setBurnAmount(event.target.value)}
                placeholder="Amount in display units"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30"
              />
              <button
                type="button"
                disabled={!connectedAddress}
                onClick={() =>
                  runAction(() => {
                    if (!connectedAddress) {
                      throw new Error('Connect the local wallet first');
                    }
                    burnToken(token.id, connectedAddress, burnAmount);
                    setBurnAmount('');
                  }, 'Burn recorded in the local ledger')
                }
                className="rounded-xl bg-red-500/20 px-4 py-3 text-sm font-semibold text-red-100 disabled:opacity-40"
              >
                Burn Tokens
              </button>
            </ActionCard>
          </div>
        </div>
      )}

      {tab === 'activity' && (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-lg font-semibold text-white mb-4">Transaction Activity</h2>
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-white/60 uppercase">
                        {transaction.type}
                      </span>
                      <span className="text-sm font-medium text-white">{formatSupply(transaction.amount, token.decimals)}</span>
                    </div>
                    <p className="mt-1 text-sm text-white/50">{transaction.summary}</p>
                    <p className="mt-2 text-xs text-white/30">{formatDateTime(transaction.timestamp)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-white/40">Fee</p>
                    <p className="text-sm text-white">{formatShannonsAsCkb(transaction.feeShannons)} CKB</p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-white/50">
                  <div>
                    <p className="text-white/30 mb-1">From</p>
                    <p className="font-mono">{transaction.from}</p>
                  </div>
                  <div>
                    <p className="text-white/30 mb-1">To</p>
                    <p className="font-mono">{transaction.to}</p>
                  </div>
                  <div className="md:col-span-2 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopy(transaction.txHash, transaction.id)}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70 hover:bg-white/10"
                    >
                      {copied === transaction.id ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                      {copied === transaction.id ? 'Copied' : 'Copy Tx Hash'}
                    </button>
                    <Link
                      href={getExplorerHref(token.id, transaction.txHash)}
                      className="text-xs text-violet-400 hover:text-violet-300"
                    >
                      Open local receipt
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-white/50">{label}</span>
        <Icon size={18} className="text-violet-400" />
      </div>
      <p className="mt-3 text-2xl font-bold text-white">{value}</p>
    </div>
  );
}

function ActionCard({
  title,
  description,
  icon: Icon,
  children,
}: {
  title: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-white/10 p-2 text-violet-300">
          <Icon size={16} />
        </div>
        <div>
          <h3 className="font-semibold text-white">{title}</h3>
          <p className="text-sm text-white/50">{description}</p>
        </div>
      </div>
      <div className="mt-4 space-y-3">{children}</div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-white/40">{label}</span>
      <span className="text-sm font-medium text-white">{value}</span>
    </div>
  );
}

function CopyRow({
  label,
  value,
  copied,
  onCopy,
  id,
}: {
  label: string;
  value: string;
  copied: string | null;
  onCopy: (value: string, id: string) => void;
  id: string;
}) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2">
        <span className="text-sm text-white/40">{label}</span>
        <button type="button" onClick={() => onCopy(value, id)} className="text-white/40 hover:text-white">
          {copied === id ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
        </button>
      </div>
      <p className="font-mono text-xs text-white/70 break-all">{value}</p>
    </div>
  );
}
