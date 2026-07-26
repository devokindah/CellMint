'use client';

import { Settings } from 'lucide-react';
import { useWalletStore } from '@/lib/store/walletStore';
import { NetworkType } from '@/types';

const networks: NetworkType[] = ['Testnet', 'Mainnet', 'Devnet'];

export default function SettingsPage() {
  const { network, setNetwork } = useWalletStore();

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Settings size={24} className="text-violet-400" />
          <h2 className="text-2xl font-bold text-white">Settings</h2>
        </div>
        <p className="text-sm text-white/50">Configure your CellMint preferences.</p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-6">
        <h3 className="text-lg font-semibold text-white">Network</h3>
        <p className="text-sm text-white/50">
          Select the local CKB network profile used for address format, fees, and xUDT receipts.
        </p>
        <div className="flex gap-3">
          {networks.map((n) => (
            <button
              key={n}
              onClick={() => setNetwork(n)}
              className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                network === n
                  ? 'border-violet-500/50 bg-violet-500/10 text-violet-300'
                  : 'border-white/10 bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white">About</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-white/50">Version</span>
            <span className="text-white">0.1.0 (MVP)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/50">Network</span>
            <span className="text-white">{network}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/50">SDK</span>
            <span className="text-white/70">Local xUDT simulator</span>
          </div>
        </div>
      </div>
    </div>
  );
}
