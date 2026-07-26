import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { connectWallet, getLocalWalletAddress } from '@/lib/ckb/udtService';
import { NetworkType } from '@/types';

interface WalletStore {
  connected: boolean;
  address: string | null;
  network: NetworkType;
  connect: (address?: string) => void;
  disconnect: () => void;
  setNetwork: (network: NetworkType) => void;
}

export const useWalletStore = create<WalletStore>()(
  persist(
    (set) => ({
      connected: false,
      address: null,
      network: 'Testnet',
      connect: (address?: string) =>
        set((state) => ({
          connected: true,
          address: address || connectWallet(state.network),
        })),
      disconnect: () =>
        set({
          connected: false,
          address: null,
        }),
      setNetwork: (network: NetworkType) =>
        set((state) => ({
          network,
          address: state.connected ? getLocalWalletAddress(network, 'local-wallet') : state.address,
        })),
    }),
    {
      name: 'cellmint-wallet',
    }
  )
);
